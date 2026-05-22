from django.urls import path
from .views import FavoriteMovieListView, FavoriteMovieAddView, FavoriteMovieDeleteView

urlpatterns = [
    path("", FavoriteMovieListView.as_view()),
    path("add/<str:imdb_id>/", FavoriteMovieAddView.as_view()),
    path("delete/<str:imdb_id>/", FavoriteMovieDeleteView.as_view())
]
