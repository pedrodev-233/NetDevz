from django.urls import path
from .views import login_view, register_view, EditProfile, Profile

urlpatterns = [
    path('register/', register_view, name='register'),
    path('auth/', login_view, name='login'),
    path('EditProfile/', EditProfile, name='EditProfile'),
    path('Profile/', Profile, name='profile')
]

    