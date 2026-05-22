from watchlist.models import Watchlist
from movies.models import Movie
from django.utils import timezone

class WatchListService:

    @staticmethod
    def add_watch(user, ip, movie):
        qs = Watchlist.objects.filter(movie=movie)
        if user:
            qs = qs.filter(user=user)
        else:
            qs = qs.filter(ip=ip)

        watch = qs.first()
        if watch:
            watch.last_viewed = timezone.now()
            watch.save()
            return watch

        return Watchlist.objects.create(
            user=user,
            ip=ip,
            movie=movie,
            last_viewed=timezone.now()
        )

    @staticmethod
    def get_watchlist(user, ip):
        qs = Watchlist.objects.filter(user=user) if user else Watchlist.objects.filter(ip=ip)
        return qs.order_by("-last_viewed")

    @staticmethod
    def add_to_watchlist(user, imdb_id):
        """Add or update a movie in the watchlist"""
        try:
            movie = Movie.objects.get(imdb_id=imdb_id)
        except Movie.DoesNotExist:
            raise Exception(f"Movie with imdb_id {imdb_id} not found")

        watchlist_item, created = Watchlist.objects.get_or_create(
            user=user,
            movie=movie,
            defaults={"last_viewed": timezone.now()}
        )

        if not created:
            watchlist_item.last_viewed = timezone.now()
            watchlist_item.save()

        return {
            "imdb_id": watchlist_item.movie.imdb_id,
            "title": watchlist_item.movie.title,
            "year": watchlist_item.movie.year,
            "type": watchlist_item.movie.type,
            "poster": watchlist_item.movie.poster,
            "last_viewed": watchlist_item.last_viewed
        }

    @staticmethod
    def remove_from_watchlist(user, imdb_id):
        """Remove a movie from the watchlist"""
        try:
            movie = Movie.objects.get(imdb_id=imdb_id)
            Watchlist.objects.filter(user=user, movie=movie).delete()
            return {"detail": "Movie removed from watchlist"}
        except Movie.DoesNotExist:
            raise Exception(f"Movie with imdb_id {imdb_id} not found")

    @staticmethod
    def update_last_viewed(user, imdb_id):
        """Update the last_viewed timestamp for a watchlist item"""
        try:
            movie = Movie.objects.get(imdb_id=imdb_id)
            watchlist_item = Watchlist.objects.get(user=user, movie=movie)
            watchlist_item.last_viewed = timezone.now()
            watchlist_item.save()

            return {
                "imdb_id": watchlist_item.movie.imdb_id,
                "title": watchlist_item.movie.title,
                "year": watchlist_item.movie.year,
                "type": watchlist_item.movie.type,
                "poster": watchlist_item.movie.poster,
                "last_viewed": watchlist_item.last_viewed
            }
        except Movie.DoesNotExist:
            raise Exception(f"Movie with imdb_id {imdb_id} not found")
        except Watchlist.DoesNotExist:
            raise Exception("Movie not in watchlist")
