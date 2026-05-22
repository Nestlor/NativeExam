from movies.models import Movie

class MovieAnalyticsService:
    @staticmethod
    def top_movies(limit : int = 10) -> list[dict]:
        movies_qs = Movie.objects.all().order_by('-view_count')[:limit]
        result = []
        for movie in movies_qs:
            result.append({
                "imdb_id": movie.imdb_id,
                "title": movie.title,
                "year": movie.year,
                "type": movie.type,
                "poster": movie.poster,
                "view_count": movie.view_count,
            })
        return result
    
    @staticmethod
    def average_views() -> float:
        movies_qs = Movie.objects.all()
        total_views = sum(m.view_count for m in movies_qs)
        count = movies_qs.count()
        return round(total_views / count, 2) if count else 0