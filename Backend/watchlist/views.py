from rest_framework.views import APIView
from rest_framework.response import Response
from users.auth import JWTAuth
from watchlist.services.wl_service import WatchListService
from movies.models import Movie


class WatchlistView(APIView):
    def get(self, request):
        ip = request.META.get("REMOTE_ADDR")
        user = request.user if hasattr(request.user, "is_authenticated") and request.user.is_authenticated else None

        qs = WatchListService.get_watchlist(user, ip)
        data = [
            {
                "imdb_id": w.movie.imdb_id,
                "title": w.movie.title,
                "year": w.movie.year,
                "type": w.movie.type,
                "poster": w.movie.poster,
                "last_viewed": w.last_viewed
            }
            for w in qs
        ]
        return Response(data)


class WatchlistAddView(APIView):
    authentication_classes = [JWTAuth]

    def post(self, request, imdb_id: str = None):
        if not imdb_id:
            imdb_id = request.data.get("imdb_id")
        if not imdb_id:
            return Response({"error": "imdb_id is required"}, status=400)

        try:
            result = WatchListService.add_to_watchlist(request.user, imdb_id)
            return Response(result, status=201)
        except Exception as e:
            return Response({"error": str(e)}, status=400)


class WatchlistDeleteView(APIView):
    authentication_classes = [JWTAuth]

    def delete(self, request, imdb_id: str):
        try:
            result = WatchListService.remove_from_watchlist(request.user, imdb_id)
            return Response(result, status=200)
        except Exception as e:
            return Response({"error": str(e)}, status=404)


class WatchlistViewUpdateView(APIView):
    authentication_classes = [JWTAuth]

    def put(self, request, imdb_id: str):
        try:
            result = WatchListService.update_last_viewed(request.user, imdb_id)
            return Response(result, status=200)
        except Exception as e:
            return Response({"error": str(e)}, status=400)