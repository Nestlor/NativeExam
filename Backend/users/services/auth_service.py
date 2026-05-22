from users.models import User
from users.JWT import JWTService
from rest_framework.exceptions import ValidationError
from django.contrib.auth.hashers import make_password, check_password

class UserService:
    forbidden_usernames = ["admin", "root", "superuser", "moderator"]

    @staticmethod
    def register(username: str, password: str, email: str) -> dict:
        if username.lower() in UserService.forbidden_usernames:
            raise ValidationError("This username is not allowed.")

        if User.objects.filter(email=email).exists():
            raise ValidationError("User already exists.")

        user = User.objects.create(
            username=username,
            email=email,
            password=make_password(password)
        )

        token = JWTService.generate(user_id=user.id)
        return {
            "access": token,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email
            }
        }

    @staticmethod
    def login(email: str, password: str) -> dict:
        user = User.objects.filter(email=email).first()
        if not user or not check_password(password, user.password):
            raise ValidationError("Email or password is incorrect.")

        token = JWTService.generate(user_id=user.id)
        return {
            "access": token,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email
            }
        }

    @staticmethod
    def delete_user(user) -> dict:
        if not user:
            raise ValidationError("User not found")

        user.delete()
        return {"detail": "User deleted"}
