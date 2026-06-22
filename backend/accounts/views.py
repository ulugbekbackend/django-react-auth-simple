from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError


from .serializers import SignUpSerializer, UserMeSerializer, LoginSerializer, LoginRefreshTokenSerializer, LogOutSerializer


from django.contrib.auth import authenticate

class SignUpAPIView(APIView):
    def post(self, request):
        serializer=SignUpSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        print(request.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LoginAPIView(APIView):
    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(request, username=username, password=password)

        if user is None:
            return Response({"error": "Invalid credentials"}, status=400)

        # 🔥 token yaratamiz
        refresh = RefreshToken.for_user(user)

        response = Response({
            "access": str(refresh.access_token)  # faqat access qaytaramiz
        })

        response.set_cookie(
            key="refresh",
            value=str(refresh),
            httponly=True,   # JS ko‘ra olmaydi (xavfsiz)
            secure=False,    # DEV uchun False (prod da True)
            samesite="Lax",  # dev uchun Lax yaxshi
            path="/"         # hamma endpointda ishlashi uchun
        )

        return response

# class LoginAPIView(TokenObtainPairView):
#     serializer_class=LoginSerializer


# class LoginRefreshTokenAPIView(TokenRefreshView):
#     serializer_class=LoginRefreshTokenSerializer


class LoginRefreshTokenAPIView(APIView):
    def post(self, request):
        refresh_token = request.COOKIES.get("refresh")

        if not refresh_token:
            return Response({"error": "No refresh token"}, status=400)

        try:
            token = RefreshToken(refresh_token)

            return Response({
                "access": str(token.access_token)
            })

        except Exception as e:
            return Response({"error": "Invalid token"}, status=400)


class LogOutAPIView(APIView):
    permission_classes=[IsAuthenticated,]
    
    def post(self, request):
        try:
            refresh_token=request.COOKIES.get('refresh')
            if refresh_token:
                token=RefreshToken(refresh_token)
                token.blacklist()
        except Exception as e:
            print("Blacklist error:", e)
        
        response = Response({"message": "Logged out"}, status=status.HTTP_200_OK)
        response.delete_cookie('refresh')
        return response



# class LogOutAPIView(APIView):
#     permission_classes=[IsAuthenticated,]
    
#     def post(self, request):
#         serializer=LogOutSerializer(data=request.data)
#         serializer.is_valid(raise_exception=True)
#         try:
#             refresh_token=self.request.data['refresh']
#             token=RefreshToken(refresh_token)
#             token.blacklist()
#             data={
#                 'message':"Siz tizimdan chiqdingiz"
#             }
#             return Response(data, status=status.HTTP_205_RESET_CONTENT)
#         except TokenError:
#             return Response(status=status.HTTP_400_BAD_REQUEST)


# # Create your views here.
# from django.http import JsonResponse

# def home(request):
#     data = [
#         {"id": 1, "name": "Ali"},
#         {"id": 2, "name": "Vali"},
#     ]
#     return JsonResponse(data, safe=False)


class UserMeAPIView(APIView):
    permission_classes=[IsAuthenticated,]
    
    def get(self, request):
        serializer=UserMeSerializer(request.user)
        return Response(serializer.data)