from django.contrib.auth.hashers import check_password, make_password
from django.core.signing import BadSignature, Signer
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .constants import ALL_HABITS_CATALOG, HEALTH_TIPS
from .models import Habit, User
from .serializers import HabitSerializer

signer = Signer()


def create_user_token(user_id: int) -> str:
    return signer.sign(str(user_id))


def get_authenticated_user(request):
    auth_header = request.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        token = auth_header.split(" ", 1)[1].strip()
        try:
            user_id = int(signer.unsign(token))
            return User.objects.filter(id=user_id).first()
        except (BadSignature, ValueError):
            return None
    return None


def serialize_user_profile(user: User) -> dict:
    first_name = user.name.split(" ")[0] if user.name else "Utilizator"
    return {
        "id": user.id,
        "name": first_name,
        "fullName": user.name,
        "email": user.email,
        "streak": user.current_streak,
        "coins": user.virtual_coins,
        "primaryMotivation": user.primary_motivation,
        "dailyTarget": user.daily_target,
        "remindersEnabled": user.reminders_enabled,
    }


@api_view(["GET"])
def health_check(request):
    return Response({"status": "ok"})


@api_view(["POST"])
def register_user(request):
    first_name = request.data.get("firstName", "").strip()
    last_name = request.data.get("lastName", "").strip()
    email = request.data.get("email", "").strip().lower()
    password = request.data.get("password", "")

    if not first_name or not email or len(password) < 6:
        return Response(
            {"detail": "Completează toate câmpurile. Parola trebuie să aibă minim 6 caractere."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if User.objects.filter(email=email).exists():
        return Response(
            {"detail": "Există deja un cont înregistrat cu această adresă de email."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    full_name = f"{first_name} {last_name}".strip()
    user = User.objects.create(
        name=full_name,
        email=email,
        password=make_password(password),
        virtual_coins=50,
        current_streak=0,
    )

    return Response(
        {
            "token": create_user_token(user.id),
            "profile": serialize_user_profile(user),
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(["POST"])
def login_user(request):
    email = request.data.get("email", "").strip().lower()
    password = request.data.get("password", "")

    user = User.objects.filter(email=email).first()
    if not user or not check_password(password, user.password):
        return Response(
            {"detail": "Nu am găsit niciun cont cu acest email și această parolă."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    return Response(
        {
            "token": create_user_token(user.id),
            "profile": serialize_user_profile(user),
        }
    )


@api_view(["POST"])
def complete_onboarding(request):
    user = get_authenticated_user(request)
    if not user:
        return Response({"detail": "Neautorizat."}, status=status.HTTP_401_UNAUTHORIZED)

    selected_motivation = request.data.get("selectedMotivation", "energy")
    selected_titles = request.data.get("selectedTitles", [])
    daily_target = int(request.data.get("dailyTarget", 3))
    reminders_enabled = bool(request.data.get("remindersEnabled", True))

    user.primary_motivation = selected_motivation
    user.daily_target = daily_target
    user.reminders_enabled = reminders_enabled
    user.save()

    created_habits = []
    for title in selected_titles:
        catalog_item = next((item for item in ALL_HABITS_CATALOG if item["title"] == title), None)
        if not catalog_item:
            continue

        habit, _ = Habit.objects.get_or_create(
            user=user,
            title=catalog_item["title"],
            defaults={
                "motivation_id": catalog_item["motivationId"],
                "category": catalog_item["category"],
                "benefit": catalog_item["benefit"],
                "icon": catalog_item["icon"],
                "coins": catalog_item["coins"],
                "is_active": True,
            },
        )
        habit.is_active = True
        habit.save()
        created_habits.append(habit)

    return Response(
        {
            "profile": serialize_user_profile(user),
            "habits": HabitSerializer(created_habits, many=True).data,
        }
    )


@api_view(["GET"])
def dashboard_data(request):
    user = get_authenticated_user(request)
    if not user:
        return Response({"detail": "Neautorizat."}, status=status.HTTP_401_UNAUTHORIZED)

    active_habits = Habit.objects.filter(user=user, is_active=True)

    return Response(
        {
            "profile": serialize_user_profile(user),
            "habits": HabitSerializer(active_habits, many=True).data,
            "catalog": ALL_HABITS_CATALOG,
            "health_tips": HEALTH_TIPS,
        }
    )


@api_view(["POST"])
def add_user_habit(request):
    user = get_authenticated_user(request)
    if not user:
        return Response({"detail": "Neautorizat."}, status=status.HTTP_401_UNAUTHORIZED)

    title = request.data.get("title")
    catalog_item = next((item for item in ALL_HABITS_CATALOG if item["title"] == title), None)

    if not catalog_item:
        return Response({"detail": "Obicei invalid."}, status=status.HTTP_400_BAD_REQUEST)

    habit, created = Habit.objects.get_or_create(
        user=user,
        title=catalog_item["title"],
        defaults={
            "motivation_id": catalog_item["motivationId"],
            "category": catalog_item["category"],
            "benefit": catalog_item["benefit"],
            "icon": catalog_item["icon"],
            "coins": catalog_item["coins"],
            "is_active": True,
        },
    )

    if not created:
        if habit.is_active:
            return Response({"detail": "Obiceiul este deja activ."}, status=status.HTTP_400_BAD_REQUEST)
        habit.is_active = True
        habit.completed_at = None
        habit.save()

    return Response(HabitSerializer(habit).data, status=status.HTTP_201_CREATED)


@api_view(["PATCH"])
def toggle_user_habit(request, pk):
    user = get_authenticated_user(request)
    if not user:
        return Response({"detail": "Neautorizat."}, status=status.HTTP_401_UNAUTHORIZED)

    active_habits = list(Habit.objects.filter(user=user, is_active=True))
    target_habit = get_object_or_404(Habit, pk=pk, user=user, is_active=True)

    were_all_completed = len(active_habits) > 0 and all(h.completed for h in active_habits)

    if target_habit.completed:
        target_habit.completed_at = None
        user.virtual_coins = max(0, user.virtual_coins - target_habit.coins)
    else:
        target_habit.completed_at = timezone.now()
        user.virtual_coins += target_habit.coins

    target_habit.save()

    updated_habits = list(Habit.objects.filter(user=user, is_active=True))
    all_completed_now = len(updated_habits) > 0 and all(h.completed for h in updated_habits)

    if all_completed_now and not were_all_completed:
        user.current_streak += 1
    elif not all_completed_now and were_all_completed:
        user.current_streak = max(0, user.current_streak - 1)

    user.save()

    return Response(
        {
            "habit": HabitSerializer(target_habit).data,
            "coins": user.virtual_coins,
            "streak": user.current_streak,
        }
    )


@api_view(["DELETE"])
def remove_user_habit(request, pk):
    user = get_authenticated_user(request)
    if not user:
        return Response({"detail": "Neautorizat."}, status=status.HTTP_401_UNAUTHORIZED)

    habit = get_object_or_404(Habit, pk=pk, user=user)
    habit.is_active = False
    habit.save()
    return Response(status=status.HTTP_204_NO_CONTENT)