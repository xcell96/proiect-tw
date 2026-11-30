from django.urls import path
from . import views

urlpatterns = [
    path("health/", views.health_check, name="health_check"),
    path("dashboard/", views.dashboard_data, name="dashboard_data"),
    path("habits/add/", views.add_user_habit, name="add_user_habit"),
    path("habits/<int:pk>/toggle/", views.toggle_user_habit, name="toggle_user_habit"),
    path("habits/<int:pk>/remove/", views.remove_user_habit, name="remove_user_habit"),
]
