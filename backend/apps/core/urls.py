from django.urls import path
from . import views

urlpatterns = [
    path("health/", views.health_check, name="health_check"),
    path("auth/register/", views.register_user, name="register_user"),
    path("auth/login/", views.login_user, name="login_user"),
    path("auth/onboarding/", views.complete_onboarding, name="complete_onboarding"),
    path("dashboard/", views.dashboard_data, name="dashboard_data"),
    path("habits/add/", views.add_user_habit, name="add_user_habit"),
    path("habits/<int:pk>/toggle/", views.toggle_user_habit, name="toggle_user_habit"),
    path("habits/<int:pk>/remove/", views.remove_user_habit, name="remove_user_habit"),
]