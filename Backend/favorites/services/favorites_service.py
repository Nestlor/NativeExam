from movies.models import Movie
from movies.services.movie_service import MovieService
from favorites.models import FavoriteMovie
from rest_framework.exceptions import ValidationError

class FavoriteService:

    @staticmethod
    def list_favorites(user):
        favorites = FavoriteMovie.objects.filter(user=user)
        return [
            {
                "id": f.id,
                "movie": {
                    "imdb_id": f.movie.imdb_id,
                    "title": f.movie.title,
                    "year": f.movie.year,
                    "type": f.movie.type,
                    "poster": f.movie.poster,
                    "plot": f.movie.plot,
                    "imdb_rating": f.movie.imdb_rating,
                }
            }
            for f in favorites
        ]

    @staticmethod
    def add_favorite(user, imdb_id: str):
        # Проверка, есть ли фильм в БД
        movie = Movie.objects.filter(imdb_id=imdb_id).first()
        if not movie:
            # Получаем детальный фильм через сервис MovieService (сохраняется в БД)
            movie = MovieService.get_movie_detail(imdb_id)
            if "error" in movie:
                raise ValidationError({"imdb_id": "Movie not found in OMDb API."})
            movie = Movie.objects.get(imdb_id=imdb_id)

        # Проверка на уникальность избранного
        if FavoriteMovie.objects.filter(user=user, movie=movie).exists():
            raise ValidationError({"detail": "Movie already in favorites."})

        fav = FavoriteMovie.objects.create(user=user, movie=movie)
        return {
            "id": fav.id,
            "movie": {
                "imdb_id": fav.movie.imdb_id,
                "title": fav.movie.title,
                "year": fav.movie.year,
                "type": fav.movie.type,
                "poster": fav.movie.poster,
                "plot": fav.movie.plot,
                "imdb_rating": fav.movie.imdb_rating,
            }
        }

    @staticmethod
    def remove_favorite(user, imdb_id: str):
        fav = FavoriteMovie.objects.filter(user=user, movie__imdb_id=imdb_id)
        if not fav.exists():
            raise ValidationError({"detail": "Favorite movie not found."})
        fav.delete()
        return {"success": f"Movie {imdb_id} removed from favorites"}
