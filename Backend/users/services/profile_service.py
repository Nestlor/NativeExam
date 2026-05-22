from users.models import UserProfile
from favorites.models import FavoriteMovie
from movies.serializers import MovieSerializer

class ProfileService:
    @staticmethod
    def get_profile(user) -> dict:
        profile = user.profile  # профиль гарантирован сигналом
        data = {
            "id": str(user.id),
            "username": user.username,
            "email": user.email,
            "city": profile.city,
            "birth_year": profile.birth_year,
            "favorite_genres": profile.favorite_genres,
            "favorite_movies": [
                MovieSerializer(fav.movie).data
                for fav in FavoriteMovie.objects.filter(user=user)
            ]
        }
        return data

    @staticmethod
    def update_profile(user, data: dict) -> dict:
        profile = user.profile
        for field in ["city", "birth_year", "favorite_genres", "age_rating_preference"]:
            if field in data:
                setattr(profile, field, data[field])
        profile.save()
        return ProfileService.get_profile(user)
