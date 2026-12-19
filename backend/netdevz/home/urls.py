from django.urls import path
from .views import login_view, register_view, EditProfile

urlpatterns = [
    path('register/', register_view, name='register'),
    path('auth/', login_view, name='login'),
    path('DashboardProfile/', EditProfile, name='dashboard'),
]

    