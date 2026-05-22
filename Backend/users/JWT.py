from django.utils import timezone
from datetime import timedelta

from finals.settings import SECRET_KEY

import jwt

class JWTService:
    @staticmethod
    def generate(user_id : str, hours : int = 24) -> str:
        now = timezone.now()
        expires_at = now + timedelta(hours=hours)

        payload : dict = {
            "user_id" : str(user_id),
            "iat" : now,
            "exp" : expires_at
        }

        return jwt.encode(
            payload=payload,
            key=SECRET_KEY,
            algorithm="HS256"
        )
    
    @staticmethod
    def validate(token : str) -> dict | None:
        try:
            payload : dict = jwt.decode(
                jwt=token,
                key=SECRET_KEY,
                algorithms=["HS256"]
            )
            return payload
        except:
            return None