from django.test import TestCase
from django.utils import timezone
from rest_framework.test import APIRequestFactory

from apps.core.models import User, Habit
from apps.core.serializers import HabitSerializer


class HabitSerializerTests(TestCase):
  def setUp(self):
    self.user = User.objects.create(
      name="John Doe",
      email="john@example.com",
    )

    self.habit = Habit.objects.create(
      user=self.user,
      title="Îmi notez cele mai importante 3 lucruri de făcut azi",
      motivation_id="focus",
      category="Focus și ordine",
      benefit="Îți clarifică direcția și evită sentimentul că ai prea multe pe cap",
      icon="📝",
      coins=15,
    )

  # SER-01
  def test_serialization(self):
    serializer = HabitSerializer(self.habit)

    self.assertEqual(serializer.data["title"], "Îmi notez cele mai importante 3 lucruri de făcut azi")
    self.assertEqual(serializer.data["motivationId"], "focus")
    self.assertEqual(serializer.data["category"], "Focus și ordine")
    self.assertEqual(serializer.data["benefit"], "Îți clarifică direcția și evită sentimentul că ai prea multe pe cap")
    self.assertEqual(serializer.data["icon"], "📝")
    self.assertEqual(serializer.data["coins"], 15)

  # SER-03
  def test_completed_field(self):
    self.habit.completed_at = timezone.now()

    serializer = HabitSerializer(self.habit)

    self.assertTrue(serializer.data["completed"])

  # SER-04
  def test_read_only_fields(self):
    serializer = HabitSerializer(
      data={
        "motivationId": "fitness",
        "completed": True,
        "title": "Evening run",
      }
    )

    self.assertTrue(serializer.is_valid(), serializer.errors)

    self.assertEqual(serializer.validated_data["title"], "Evening run")
    self.assertNotIn("motivation_id", serializer.validated_data)
    self.assertNotIn("completed", serializer.validated_data)
