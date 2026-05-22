from django.db import models
from movies.models import Movie
from users.models import User

class Watchlist(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    ip = models.CharField(max_length=45, blank=True, null=True)  # для анонимных
    movie = models.ForeignKey(Movie, on_delete=models.CASCADE)
    last_viewed = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.movie.title} ({self.user or self.ip})"