from django.urls import path
from .views import login_view, register_view

urlpatterns = [
    path('register/', register_view, name='register'),
    path('auth/', login_view, name='login')
]

    