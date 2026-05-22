from django.db.models.signals import post_save, pre_delete, post_delete
from django.dispatch import receiver
from datetime import datetime

from .models import User, UserProfile


@receiver(post_save, sender=User)
def log_user_created(sender, instance: User, created: bool, **kwargs):
    if created:
        print(f"[LOG {datetime.now()}] Пользователь '{instance.username}' создан")

@receiver(pre_delete, sender=User)
def log_user_pre_delete(sender, instance: User, **kwargs):
    print(f"[LOG {datetime.now()}] Собирается удалить пользователя: '{instance.username}'")

@receiver(post_delete, sender=User)
def log_user_post_delete(sender, instance: User, **kwargs):
    print(f"[LOG {datetime.now()}] Пользователь '{instance.username}' удалён")

@receiver(post_save, sender=User)
def create_user_profile(sender, instance: User, created: bool, **kwargs):
    if created:
        UserProfile.objects.create(user=instance)