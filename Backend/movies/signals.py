from django.db.models.signals import post_save, pre_delete, post_delete
from django.dispatch import receiver
from datetime import datetime

from .models import Movie

@receiver(post_save, sender=Movie)
def log_movie_saved(sender, instance: Movie, created: bool, **kwargs):
    if created:
        print(f"[LOG {datetime.now()}] Фильм '{instance.title}' добавлен")
    else:
        print(f"[LOG {datetime.now()}] Фильм '{instance.title}' обновлён")

@receiver(pre_delete, sender=Movie)
def log_movie_pre_delete(sender, instance: Movie, **kwargs):
    print(f"[LOG {datetime.now()}] Собирается удалить фильм: '{instance.title}'")

@receiver(post_delete, sender=Movie)
def log_movie_post_delete(sender, instance: Movie, **kwargs):
    print(f"[LOG {datetime.now()}] Фильм '{instance.title}' удалён")
