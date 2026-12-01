import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from django.utils import timezone
from apps.core.constants import ALL_HABITS_CATALOG
from apps.core.models import Habit, User

user, _ = User.objects.get_or_create(
    id=1,
    defaults={
        "name": "Lidia",
        "email": "lidia@pascupas.ro",
        "virtual_coins": 120,
        "current_streak": 5,
    },
)

if Habit.objects.filter(user=user).count() == 0:
    for idx, item in enumerate(ALL_HABITS_CATALOG[:5]):
        Habit.objects.create(
            user=user,
            title=item["title"],
            category=item["category"],
            benefit=item["benefit"],
            icon=item["icon"],
            coins=item["coins"],
            is_active=True,
            completed_at=timezone.now() if idx < 2 else None,
        )

print("Datele initiale au fost salvate in MariaDB!")