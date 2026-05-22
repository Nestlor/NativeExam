from django.urls import path
from movies.views import AllMoviesView, MovieSearchView, MovieDetailView, AnalyticsView

urlpatterns = [
    path("all/", AllMoviesView.as_view()),
    path("search/", MovieSearchView.as_view()),
    path("analytics/", AnalyticsView.as_view()),
    path("<str:imdb_id>/", MovieDetailView.as_view()),
]
