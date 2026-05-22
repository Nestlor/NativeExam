from rest_framework.views import APIView
from rest_framework.response import Response
from users.services.auth_service import UserService
from users.services.profile_service import ProfileService
from users.auth import JWTAuth
from users.models import User

class RegisterView(APIView):

    def post(self, request):
        data = request.data
        email = data.get("email")
        username = data.get("username")
        password = data.get("password")

        if not email or not username or not password:
            return Response({"error": "email, username and password are required"}, status=400)

        try:
            result = UserService.register(username=username, password=password, email=email)
        except Exception as e:
            error_msg = str(e) if hasattr(e, 'message') is False else e.message
            if isinstance(e, dict):
                error_msg = e.get('error', str(e))
            return Response({"error": error_msg}, status=400)

        return Response(result, status=201)


class LoginView(APIView):

    def post(self, request):
        data = request.data
        email = data.get("email")
        password = data.get("password")

        if not email or not password:
            return Response({"error": "email and password are required"}, status=400)

        try:
            result = UserService.login(email=email, password=password)
        except Exception as e:
            error_msg = str(e) if hasattr(e, 'message') is False else e.message
            if isinstance(e, dict):
                error_msg = e.get('error', str(e))
            return Response({"error": error_msg}, status=400)

        return Response(result, status=200)


class ProfileView(APIView):
    authentication_classes = [JWTAuth]

    def get(self, request):
        return Response(ProfileService.get_profile(request.user), status=200)

    def put(self, request):
        updated_profile = ProfileService.update_profile(request.user, request.data)
        return Response(updated_profile, status=200)

    def delete(self, request):
        UserService.delete_user(request.user)
        return Response({"detail": "User deleted"}, status=204)


class UsersListView(APIView):
    authentication_classes = [JWTAuth]

    def get(self, request):
        users = User.objects.all().values("id", "username", "email")
        return Response(list(users), status=200)
