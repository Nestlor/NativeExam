from rest_framework.views import APIView
from rest_framework.response import Response
from movies.services.movie_service import MovieService
from movies.services.movie_analytics import MovieAnalyticsService

from watchlist.services.wl_service import WatchListService

class AllMoviesView(APIView):
    def get(self, request):
        return Response(MovieService.all_movies())


class MovieSearchView(APIView):
    def get(self, request):
        query = request.query_params.get("q")
        type_ = request.query_params.get("type")
        year = request.query_params.get("year")
        page = int(request.query_params.get("page", 1))

        if not query:
            return Response({"error": "Query parameter 'q' is required"}, status=400)

        movies = MovieService.search_movies(query=query, type_=type_, year=year, page=page)
        return Response(movies)


class MovieDetailView(APIView):

    def get(self, request, imdb_id: str):
        movie = MovieService.get_movie_detail(imdb_id)
        if not movie:
            return Response({"error": "Movie not found"}, status=404)

        ip = request.META.get("REMOTE_ADDR")
        user = request.user if hasattr(request.user, "is_authenticated") and request.user.is_authenticated else None

        WatchListService.add_watch(user, ip, movie)

        return Response({
            "imdb_id": movie.imdb_id,
            "title": movie.title,
            "year": movie.year,
            "type": movie.type,
            "poster": movie.poster,
            "plot": movie.plot,
            "imdb_rating": movie.imdb_rating,
            "view_count": movie.view_count
        })


    def delete(self, request, imdb_id: str):
        result = MovieService.delete_movie(imdb_id)
        if result.get("error"):
            return Response(result, status=404)
        return Response(result)


class AnalyticsView(APIView):
    def get(self, request):
        top_limit = int(request.query_params.get("top", 10))
        top_movies = MovieAnalyticsService.top_movies(limit=top_limit)
        avg_views = MovieAnalyticsService.average_views()

        data = {
            "top_movies": top_movies,
            "average_views": avg_views,
        }

        return Response(data)