from django.http import HttpResponse
import time
import logging

logger = logging.getLogger(__name__)

class LoggerMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        logger.info(f"[Request] {request.method} {request.path} from IP: {request.META.get('REMOTE_ADDR')}")
        response = self.get_response(request)
        logger.info(f"[Response] Status: {response.status_code}")
        return response

class TimerMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        start = time.time()
        response = self.get_response(request)
        end = time.time()
        duration = end - start
        print(f"Запрос {request.method} {request.path} выполнен за {duration:.3f} сек")
        return response
    
class RequestLimitMiddleware:
    LIMIT = 40
    WINDOW = 60  # окно в секундах

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        now = time.time()
        count = request.session.get("count", 0)
        first_request_time = request.session.get("first_request_time", now)

        # Если прошло больше WINDOW секунд, сбрасываем счётчик
        if now - first_request_time > self.WINDOW:
            count = 0
            first_request_time = now

        count += 1
        request.session["count"] = count
        request.session["first_request_time"] = first_request_time

        if count > self.LIMIT:
            return HttpResponse("Слишком много запросов! Подождите немного.", status=429)

        return self.get_response(request)
    
class OMDbAPILoggerMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if "/movies/search/" in request.path:
            print(f"[OMDb API Request] Пользователь {request.META.get('REMOTE_ADDR')} запросил {request.path}")
        response = self.get_response(request)
        return response