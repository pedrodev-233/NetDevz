from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.contrib.auth.models import User
from .models import ProfileDeveloper
from django.contrib.auth import authenticate, login
from django.views.decorators.csrf import csrf_exempt

# Create your views here.
@csrf_exempt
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

    user = User.objects.create_user(username=username, email=email, password=password)
    ProfileDeveloper.objects.create(
        owner=user,
        description='',
        level='es',
        country='br',
    )

    return Response({'message': 'Conta criada com sucesso!'})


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


@csrf_exempt
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def EditProfile(request):
    profile = ProfileDeveloper.objects.filter(owner=request.user).first()
    if profile is None:
        profile = ProfileDeveloper.objects.create(
            owner=request.user,
            description='',
            level='es',
            country='br',
        )

    if request.method == 'POST':
        profile.description = request.data.get('description', profile.description)
        profile.level = request.data.get('level', profile.level)
        profile.country = request.data.get('country', profile.country)
        profile.save()

        return Response({
            'message': 'Perfil atualizado com sucesso!',
            'owner': request.user.username,
            'description': profile.description,
            'level': profile.level,
            'country': profile.country,
        })

    return Response({
        'owner': request.user.username,
        'description': profile.description,
        'level': profile.level,
        'country': profile.country,
    })



@csrf_exempt
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def Profile(request):
    profile = ProfileDeveloper.objects.filter(owner=request.user).first()

    return Response({
        'owner': request.user.username,
        'description': profile.description,
        'level': profile.level,
        'country': profile.country,
    })