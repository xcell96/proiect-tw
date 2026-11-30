from rest_framework import serializers
from .models import Habit


class HabitSerializer(serializers.ModelSerializer):
    completed = serializers.BooleanField(read_only=True)

    class Meta:
        model = Habit
        fields = ["id", "title", "category", "benefit", "icon", "coins", "completed"]