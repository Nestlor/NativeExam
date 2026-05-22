from rest_framework import serializers

from .models import FavoriteMovie
from movies.serializers import MovieSerializer


class FavoriteMovieSerializer(serializers.ModelSerializer):
    movie = MovieSerializer(read_only=True)

    class Meta:
        model = FavoriteMovie
        fields = ("id", "user", "movie", "added_at")