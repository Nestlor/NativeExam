from movies.models import Movie
from .omdb_client import OMDbClient


class MovieService:
    @staticmethod
    def all_movies() -> list[dict]:
        # Возвращает все фильмы из БД, отсортированные по просмотрам
        movies_qs = Movie.objects.all().order_by("-view_count")
        return [
            {
                "imdb_id": m.imdb_id,
                "title": m.title,
                "year": m.year,
                "type": m.type,
                "poster": m.poster,
                "plot": m.plot,
                "imdb_rating": m.imdb_rating,
                "view_count": m.view_count
            }
            for m in movies_qs
        ]

    @staticmethod
    def search_movies(query: str, type_: str = None, year: str = None, page: int = 1) -> list[dict]:
        results = OMDbClient.search_movies_by_etc(query=query, type=type_, year=year, page=page)
        return [
            {
                "imdb_id": movie.get("imdbID"),
                "title": movie.get("Title"),
                "year": movie.get("Year"),
                "type": movie.get("Type"),
                "poster": movie.get("Poster"),
                "plot": None,
                "imdb_rating": movie.get("imdbRating"),
            }
            for movie in results
        ]

    @staticmethod
    def get_movie_detail(imdb_id: str):

        # Детальный просмотр фильма, сохранение в БД только при заходе на detail view,
        # увеличение счетчика просмотров.

        movie = Movie.objects.filter(imdb_id=imdb_id).first()
        if movie:
            movie.view_count += 1
            movie.save()
            return movie

        data = OMDbClient.get_movie(imdb_id)
        if not data:
            return None

        view_count = int(float(data.get("imdbRating", 0)) * 10)

        movie = Movie.objects.create(
            imdb_id=imdb_id,
            title=data.get("Title"),
            year=data.get("Year"),
            type=data.get("Type"),
            poster=data.get("Poster"),
            plot=data.get("Plot"),
            imdb_rating=data.get("imdbRating"),
            view_count=view_count
        )
        return movie


    @staticmethod
    def delete_movie(imdb_id: str) -> dict:
        movie = Movie.objects.filter(imdb_id=imdb_id).first()
        if not movie:
            return {"error": "Movie not found"}
        movie.delete()
        return {"success": f"Movie {imdb_id} deleted"}