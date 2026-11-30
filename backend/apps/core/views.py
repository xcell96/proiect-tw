from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .constants import ALL_HABITS_CATALOG, HEALTH_TIPS
from .models import Habit, User
from .serializers import HabitSerializer


def get_default_user():
    user, _ = User.objects.get_or_create(
        id=1,
        defaults={
            "name": "Lidia",
            "email": "lidia@pascupas.ro",
            "virtual_coins": 120,
            "current_streak": 5,
        },
    )
    return user


@api_view(["GET"])
def health_check(request):
    return Response({"status": "ok"})


@api_view(["GET"])
def dashboard_data(request):
    user = get_default_user()
    active_habits = Habit.objects.filter(user=user, is_active=True)

    return Response({
        "profile": {
            "name": user.name,
            "streak": user.current_streak,
            "coins": user.virtual_coins,
        },
        "habits": HabitSerializer(active_habits, many=True).data,
        "catalog": ALL_HABITS_CATALOG,
        "health_tips": HEALTH_TIPS,
    })


@api_view(["POST"])
def add_user_habit(request):
    user = get_default_user()
    title = request.data.get("title")
    catalog_item = next((item for item in ALL_HABITS_CATALOG if item["title"] == title), None)

    if not catalog_item:
        return Response({"detail": "Obicei invalid."}, status=status.HTTP_400_BAD_REQUEST)

    habit, created = Habit.objects.get_or_create(
        user=user,
        title=catalog_item["title"],
        defaults={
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
    user = get_default_user()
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

    return Response({
        "habit": HabitSerializer(target_habit).data,
        "coins": user.virtual_coins,
        "streak": user.current_streak,
    })


@api_view(["DELETE"])
def remove_user_habit(request, pk):
    user = get_default_user()
    habit = get_object_or_404(Habit, pk=pk, user=user)
    habit.is_active = False
    habit.save()
    return Response(status=status.HTTP_204_NO_CONTENT)