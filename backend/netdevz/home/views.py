from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login
from django.views.decorators.csrf import csrf_exempt

# Create your views here.
@api_view(['GET', 'POST'])
def register_view(request):
    email = ''
    username = ''
    password = ''

    if request.method == 'POST':
        email = request.data.get('email')
        username = request.data.get('username')
        password = request.data.get('password')

    
    if not username or not email or not password:
        return Response(
            {'error': 'Preencha todos os campos'},
            status=400
        )

    if User.objects.filter(username=username).exists():
        return Response(
            {'error': 'Username já existe'},
            status=400
        )

    User.objects.create_user(username=username, email=email, password=password)

    return Response()


@csrf_exempt
@api_view(['GET', 'POST'])
def login_view(request):
    if request.method == 'POST':
        username = request.data.get('username')
        password = request.data.get('password')

        if not username or not password:
                return Response(
                    {'error': 'Preencha todos os campos'},
                    status=401
                )

        user = authenticate(request, username=username, password=password)
        if user is not None:    
            login(request, user)
            return Response({'message': 'Login bem-sucedido'})
        else:
            return Response(
                {'error': 'Credenciais inválidas'},
                status=401
            )

    return Response()