from rest_framework import serializers

from .models import User, UserProfile

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "nickname", "email"]

class UserProfileSerializer(serializers.ModelSerializer):
    # Создаём поле для любимых фильмов пользователя
    # Оно не хранится в UserProfile, а формируется динамически через FavoriteMovie
    favorite_movies = serializers.SerializerMethodField()

    class Meta:
        model = UserProfile
        fields = (
            "city",
            "birth_year",
            "favorite_genres",
            "age_rating_preference",
            "favorite_movies",  # добавляем в JSON-ответ
        )

    def get_favorite_movies(self, obj):
        from favorites.models import FavoriteMovie  # импортируем из отдельного приложения
        favorites = FavoriteMovie.objects.filter(user=obj.user)
        # Возвращаем список сериализованных фильмов
        return [{"id": fav.movie.id, "title": fav.movie.title} for fav in favorites]