from django.urls import path
from .views import SignUpAPIView, LoginAPIView, LoginRefreshTokenAPIView, LogOutAPIView, UserMeAPIView

urlpatterns = [
    path('signup/', SignUpAPIView.as_view(), name='signup'),
    path('login/', LoginAPIView.as_view(), name='login'),
    path('token/refresh/', LoginRefreshTokenAPIView.as_view(), name='refresh_token'),
    path('logout/', LogOutAPIView.as_view(), name='logout'),
    path('me/', UserMeAPIView.as_view(), name='me'),

]