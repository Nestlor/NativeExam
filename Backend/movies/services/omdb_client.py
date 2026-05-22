import requests

from finals.settings import OMDB_KEY


BASE_URL = "http://www.omdbapi.com/"

class OMDbClient:
    @staticmethod
    def _get(params: dict = None) -> dict:
        if params is None:
            params = {}
        params["apikey"] = OMDB_KEY
        response = requests.get(BASE_URL, params=params, timeout=10)
        return response.json()

    @staticmethod
    def search(title : str, page : int = 1) -> dict:
        return OMDbClient._get({"s" : title, "page" : page})
    
    @staticmethod
    def get_movie(imdb_id : str) -> dict:
        return OMDbClient._get({"i" : imdb_id})
    
    @staticmethod
    def search_movies_by_etc(query: str, type: str = None, year: str = None, page: int = 1):
        params = {"s": query, "page": page}
        if type:
            params["type"] = type
        if year:
            params["y"] = year

        data = OMDbClient._get(params)
        results = data.get("Search", [])

        return results