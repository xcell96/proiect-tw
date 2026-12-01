from django.db import models
from django.utils import timezone


class User(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    virtual_coins = models.IntegerField(default=0)
    current_streak = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.name} ({self.virtual_coins} coins)"


class Habit(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="habits")
    title = models.CharField(max_length=150)
    is_active = models.BooleanField(default=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    # Câmpuri suplimentare necesare pentru UI-ul și recompensele din React
    category = models.CharField(max_length=50, default="General")
    benefit = models.CharField(max_length=255, default="")
    icon = models.CharField(max_length=10, default="🌿")
    coins = models.IntegerField(default=10)

    @property
    def completed(self) -> bool:
        if not self.completed_at:
            return False
        return self.completed_at.date() == timezone.now().date()

    def __str__(self):
        return f"{self.title} ({self.user.name})"


class Friendship(models.Model):
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name="sent_friendships")
    receiver = models.ForeignKey(User, on_delete=models.CASCADE, related_name="received_friendships")
    status = models.CharField(max_length=30, default="pending")
    last_nudge_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.sender.name} -> {self.receiver.name} ({self.status})"


class Item(models.Model):
    name = models.CharField(max_length=100)
    price = models.IntegerField(default=0)
    type = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.name} ({self.price} coins)"


class UserInventory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="inventory")
    item = models.ForeignKey(Item, on_delete=models.CASCADE, related_name="owners")
    quantity = models.IntegerField(default=1)

    def __str__(self):
        return f"{self.user.name} - {self.item.name} x{self.quantity}"
