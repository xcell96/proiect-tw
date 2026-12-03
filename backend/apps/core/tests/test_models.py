from datetime import timedelta

from django.test import TestCase
from django.db import IntegrityError, transaction
from django.utils import timezone

from apps.core.models import User, Habit

class UserModelTests(TestCase):
  def setUp(self):
    self.user_data = {
      "name": "John Doe",
      "email": "john@example.com",
      "password": "hashed_password",
      "virtual_coins": 100,
      "current_streak": 5,
      "primary_motivation": "energy",
      "daily_target": 3,
      "reminders_enabled": True,
    }

  def test_create_user(self):
    user = User.objects.create(**self.user_data)

    self.assertEqual(user.name, "John Doe")
    self.assertEqual(user.email, "john@example.com")
    self.assertEqual(user.password, "hashed_password")
    self.assertEqual(user.virtual_coins, 100)
    self.assertEqual(user.current_streak, 5)

  def test_default_values(self):
    user = User.objects.create(
        name="Jane Doe",
        email="jane@example.com",
    )

    self.assertEqual(user.password, "")
    self.assertEqual(user.virtual_coins, 0)
    self.assertEqual(user.current_streak, 0)
    self.assertEqual(user.primary_motivation, "energy")
    self.assertEqual(user.daily_target, 3)
    self.assertTrue(user.reminders_enabled)

  def test_email_uniqueness(self):
    User.objects.create(**self.user_data)

    with self.assertRaises(IntegrityError):
      with transaction.atomic():
        User.objects.create(
          name="Another User",
          email="john@example.com",
        )

  def test_string_representation(self):
    user = User.objects.create(**self.user_data)

    self.assertEqual(
      str(user),
      "John Doe (john@example.com)"
    )

  def test_name_max_length(self):
    user = User(name="A" * 100, email="valid@example.com")

    self.assertEqual(user._meta.get_field("name").max_length, 100)

  def test_email_max_length(self):
    field = User._meta.get_field("email")

    self.assertEqual(field.max_length, 254)


class HabitModelTests(TestCase):
  def setUp(self):
    self.user = User.objects.create(
      name="John Doe",
      email="john@example.com",
    )

    self.habit = Habit.objects.create(
      user=self.user,
      title="Beau un pahar mare cu apă imediat după ce mă trezesc",
      benefit="Rehidratează corpul după somn și îți pornește vitalitatea",
      icon="💧",
      coins=10,
    )

  def test_habit_creation(self):
    self.assertEqual(self.habit.title, "Beau un pahar mare cu apă imediat după ce mă trezesc")
    self.assertEqual(self.habit.user, self.user)

  def test_default_values(self):
    self.assertTrue(self.habit.is_active)
    self.assertIsNone(self.habit.completed_at)
    self.assertEqual(self.habit.motivation_id, "energy")
    self.assertEqual(self.habit.category, "Energie zilnică")
    self.assertEqual(self.habit.benefit, "Rehidratează corpul după somn și îți pornește vitalitatea")
    self.assertEqual(self.habit.icon, "💧")
    self.assertEqual(self.habit.coins, 10)

  def test_completed_false_when_never_completed(self):
    self.assertFalse(self.habit.completed)

  def test_completed_true_when_completed_today(self):
    self.habit.completed_at = timezone.now()
    self.assertTrue(self.habit.completed)

  def test_completed_false_when_completed_yesterday(self):
    self.habit.completed_at = timezone.now() - timedelta(days=1)
    self.assertFalse(self.habit.completed)

  def test_string_representation(self):
    self.assertEqual(
      str(self.habit),
      "Beau un pahar mare cu apă imediat după ce mă trezesc (John Doe)",
    )

  def test_cascade_delete(self):
    habit_id = self.habit.id

    self.user.delete()

    self.assertFalse(Habit.objects.filter(id=habit_id).exists())