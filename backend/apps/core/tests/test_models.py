from django.test import TestCase
from django.db import IntegrityError, transaction

from apps.core.models import User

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