from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.exceptions import ValidationError
from users.auth import JWTAuth
from favorites.services.favorites_service import FavoriteService


class FavoriteMovieListView(APIView):
    authentication_classes = [JWTAuth]

    def get(self, request):
        favorites = FavoriteService.list_favorites(request.user)
        return Response(favorites)


class FavoriteMovieAddView(APIView):
    authentication_classes = [JWTAuth]

    def post(self, request, imdb_id: str = None):
        if not imdb_id:
            imdb_id = request.data.get("imdb_id")
        if not imdb_id:
            return Response({"error": "imdb_id is required"}, status=400)

        try:
            result = FavoriteService.add_favorite(request.user, imdb_id)
            return Response(result, status=201)
        except ValidationError as e:
            return Response({"error": str(e.detail)}, status=400)
        except Exception as e:
            return Response({"error": str(e)}, status=400)


class FavoriteMovieDeleteView(APIView):
    authentication_classes = [JWTAuth]

    def delete(self, request, imdb_id: str):
        try:
            result = FavoriteService.remove_favorite(request.user, imdb_id)
            return Response(result, status=200)
        except ValidationError as e:
            return Response({"error": str(e.detail)}, status=404)
        except Exception as e:
            return Response({"error": str(e)}, status=400)
