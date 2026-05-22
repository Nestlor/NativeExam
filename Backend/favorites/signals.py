from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from datetime import datetime
from .models import FavoriteMovie

@receiver(post_save, sender=FavoriteMovie)
def log_favorite_added(sender, instance: FavoriteMovie, created: bool, **kwargs):
    if created:
        user = instance.user
        print(f"[LOG {datetime.now()}] Пользователь {user.username} (UUID: {user.id}) "
              f"добавил фильм '{instance.movie.title}' в избранное")

@receiver(post_delete, sender=FavoriteMovie)
def log_favorite_removed(sender, instance: FavoriteMovie, **kwargs):
    user = instance.user
    print(f"[LOG {datetime.now()}] Пользователь {user.username} (UUID: {user.id}) "
          f"удалил фильм '{instance.movie.title}' из избранного")
