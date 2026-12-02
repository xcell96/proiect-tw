import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from django.contrib.auth.hashers import make_password
from django.utils import timezone
from apps.core.constants import ALL_HABITS_CATALOG
from apps.core.models import Habit, User

user, created = User.objects.get_or_create(
    email="lidia@gmail.com",
    defaults={
        "name": "Lidia Varan",
        "password": make_password("123456"),
        "virtual_coins": 120,
        "current_streak": 5,
        "primary_motivation": "energy",
        "daily_target": 3,
    },
)

if not created:
    user.password = make_password("123456")
    user.save()

if Habit.objects.filter(user=user).count() == 0:
    for idx, item in enumerate(ALL_HABITS_CATALOG[:3]):
        Habit.objects.create(
            user=user,
            title=item["title"],
            motivation_id=item["motivationId"],
            category=item["category"],
            benefit=item["benefit"],
            icon=item["icon"],
            coins=item["coins"],
            is_active=True,
            completed_at=timezone.now() if idx == 0 else None,
        )

print("Contul demo Lidia (lidia@gmail.com / 123456) a fost configurat in MariaDB!")