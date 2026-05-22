from django.urls import path

from users.views import RegisterView, LoginView, ProfileView, UsersListView

urlpatterns = [
    path("register/", RegisterView.as_view()),
    path("login/", LoginView.as_view()),
    path("profile/", ProfileView.as_view()),
    path("users/", UsersListView.as_view()),
]