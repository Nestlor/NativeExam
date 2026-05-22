from django.urls import path
from .views import WatchlistView, WatchlistAddView, WatchlistDeleteView, WatchlistViewUpdateView

urlpatterns = [
    path("", WatchlistView.as_view()),
    path("add/<str:imdb_id>/", WatchlistAddView.as_view()),
    path("delete/<str:imdb_id>/", WatchlistDeleteView.as_view()),
    path("view/<str:imdb_id>/", WatchlistViewUpdateView.as_view()),
]
