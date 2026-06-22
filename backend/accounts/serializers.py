from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer, TokenRefreshSerializer

from .models import User

class SignUpSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=['id', 'username', 'email', 'first_name', 'last_name', 'password']
        extra_kwargs={
            'password':{'write_only':True}
        }
    
    def create(self, validated_data):
        username=validated_data['username']
        email=validated_data['email']
        first_name=validated_data['first_name']
        last_name=validated_data['last_name']
        password=validated_data['password']

        new_user=User.objects.create(
            username=username,
            email=email,
            first_name=first_name,
            last_name=last_name
        )
        new_user.set_password(password)
        new_user.save()
        return new_user


class LoginSerializer(TokenObtainPairSerializer):
    pass


class LoginRefreshTokenSerializer(TokenRefreshSerializer):
    pass


class LogOutSerializer(serializers.Serializer):
    refresh=serializers.CharField()


class UserMeSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=['id', 'username', 'email', 'first_name', 'last_name']
        read_only_fields=('id', 'username',)