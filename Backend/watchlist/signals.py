from django.db.models.signals import post_save
from django.dispatch import receiver
from watchlist.models import Watchlist

@receiver(post_save, sender=Watchlist)
def update_watchlist_timestamp(sender, instance, created, **kwargs):
    if created:
        print(f"[LOG] Новый просмотр добавлен: {instance.movie.title}")
    else:
        print(f"[LOG] Фильм '{instance.movie.title}' обновлён")
