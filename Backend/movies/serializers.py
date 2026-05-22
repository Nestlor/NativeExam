from rest_framework import serializers

from .models import Movie

class MovieSerializer(serializers.ModelSerializer):
    class Meta:
        model = Movie
        fields = ("imdb_id", "title", "year", "type", "poster", "plot", "imdb_rating", "view_count")