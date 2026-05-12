from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TeamViewSet, PlayerViewSet, TournamentViewSet, MatchViewSet, PlayerStatsViewSet

router = DefaultRouter()
router.register(r'teams', TeamViewSet)
router.register(r'players', PlayerViewSet)
router.register(r'tournaments', TournamentViewSet)
router.register(r'matches', MatchViewSet)
router.register(r'player-stats', PlayerStatsViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
