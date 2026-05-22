from django.db import models

from users.models import User
from movies.models import Movie

class FavoriteMovie(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="favorite_movies")
    movie = models.ForeignKey(Movie, on_delete=models.CASCADE, related_name="favorites_by")
    added_at = models.DateTimeField(auto_now_add=True)