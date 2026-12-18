from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class ProfileDeveloper(models.Model):
    countries = [('br', 'Brasil'), ('pt', 'Portugal'), ('es', 'Espanha'), ('eu', 'EUA'), ('in', 'Inglaterra'), ('al', 'Alemanha')]
    levels = [('es', 'Estagiário'), ('jr', 'Junior'), ('pl', 'Pleno'), ('se', 'Senior')]

    owner = models.ForeignKey(User, related_name='profile_developer', on_delete=models.CASCADE)
    description = models.CharField(max_length=500)
    level = models.CharField(max_length=120, choices=levels)
    country = models.CharField(max_length=120, choices=countries)

    def __str__(self):
       return self.description

    class meta:
        ordering = ('description')