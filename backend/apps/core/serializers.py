from rest_framework import serializers
from .models import Habit


class HabitSerializer(serializers.ModelSerializer):
    motivationId = serializers.CharField(source="motivation_id", read_only=True)
    completed = serializers.BooleanField(read_only=True)

    class Meta:
        model = Habit
        fields = [
            "id",
            "motivationId",
            "title",
            "category",
            "benefit",
            "icon",
            "coins",
            "completed",
        ]