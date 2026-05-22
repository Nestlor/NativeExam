from django.db import models


class Movie(models.Model):
    imdb_id = models.CharField(max_length=20, unique=True, verbose_name="id")
    title = models.CharField(max_length=255, verbose_name="Название")
    year = models.CharField(max_length=20, verbose_name="Год выхода")
    type = models.CharField(max_length=60, blank=True, verbose_name="Тип")
    poster = models.URLField(blank=True)
    plot = models.TextField(blank=True, null=True, verbose_name="Описание")
    imdb_rating = models.CharField(max_length=10, blank=True, null=True, verbose_name="Рейтинг")

    view_count = models.PositiveIntegerField(default=0)
