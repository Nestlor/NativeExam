from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed

from .JWT import JWTService
from .models import User


class JWTAuth(BaseAuthentication):
    def authenticate(self, request) -> tuple:
        token : str = request.headers.get("Authorization")

        if not token:
            raise AuthenticationFailed("token is required")
        
        # Remove "Bearer " prefix if present
        if token.startswith("Bearer "):
            token = token[7:]
        
        payload : dict = JWTService.validate(token=token)
        if payload is None:
            raise AuthenticationFailed("Not valid JWT")
        
        user_id : str = payload.get("user_id")
        try:
            user : User = User.objects.get(id=user_id)
        except:
            raise AuthenticationFailed("User not found")
        
        return (user, token)