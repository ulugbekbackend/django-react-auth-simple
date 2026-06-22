from django.db import models
from django.contrib.auth.models import AbstractUser
from django.db.models import Q, UniqueConstraint
from django.core.exceptions import ValidationError


class User(AbstractUser):
    email=models.EmailField(blank=True, null=True)

    class Meta:
        constraints = [
            UniqueConstraint(
                fields=['email'],
                condition=Q(email__isnull=False) & ~Q(email=''),
                name='unique_email_not_empty'
            )
        ]
    
    def clean(self):
        super().clean()
        if self.email:
            qs=User.objects.filter(email=self.email)
            if self.pk:
                qs=qs.exclude(pk=self.pk)
            if qs.exists():
                raise ValidationError({'email': "Bu email boshqa foydalanuvchi tomonidan ishlatilgan."})