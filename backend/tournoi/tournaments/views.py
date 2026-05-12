from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Sum
from django.utils.timezone import now
from .models import Team, Player, Tournament, Match, PlayerStats
from .serializers import TeamSerializer, PlayerSerializer, TournamentSerializer, MatchSerializer, PlayerStatsSerializer


# 🔹 Gestion des équipes
class TeamViewSet(viewsets.ModelViewSet):
    queryset = Team.objects.all().order_by('name')
    serializer_class = TeamSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name']
    ordering_fields = ['name']


# 🔹 Gestion des joueurs
class PlayerViewSet(viewsets.ModelViewSet):
    queryset = Player.objects.select_related('team').all()
    serializer_class = PlayerSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name']
    ordering_fields = ['name']

    # Statistiques globales des joueurs
    @action(detail=False, methods=['get'])
    def stats(self, request):
        stats = (
            PlayerStats.objects
            .values('player__id', 'player__name', 'player__team__name')
            .annotate(
                total_goals=Sum('goals'),
                total_assists=Sum('assists'),
                total_yellow=Sum('yellow_cards'),
                total_red=Sum('red_cards')
            )
            .order_by('-total_goals', '-total_assists')
        )
        return Response(stats)


# 🔹 Gestion des tournois
class TournamentViewSet(viewsets.ModelViewSet):
    queryset = Tournament.objects.prefetch_related('teams').all()
    serializer_class = TournamentSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title']
    ordering_fields = ['start_date', 'end_date']

    # Statistiques des joueurs par tournoi
    @action(detail=True, methods=['get'])
    def player_stats(self, request, pk=None):
        tournament = self.get_object()
        stats = (
            PlayerStats.objects
            .filter(match__tournament=tournament)
            .values('player__id', 'player__name', 'player__team__name')
            .annotate(
                total_goals=Sum('goals'),
                total_assists=Sum('assists'),
                total_yellow=Sum('yellow_cards'),
                total_red=Sum('red_cards')
            )
            .order_by('-total_goals', '-total_assists')
        )
        return Response(stats)

    # Récompenses du tournoi
    @action(detail=True, methods=['get'])
    def awards(self, request, pk=None):
        tournament = self.get_object()
        stats = (
            PlayerStats.objects
            .filter(match__tournament=tournament)
            .values('player__id', 'player__name', 'player__team__name')
            .annotate(
                total_goals=Sum('goals'),
                total_assists=Sum('assists'),
                total_yellow=Sum('yellow_cards'),
                total_red=Sum('red_cards')
            )
        )

        if not stats:
            return Response({"message": "Aucune statistique disponible pour ce tournoi."})

        top_scorer = max(stats, key=lambda x: x['total_goals'] or 0)
        top_assist = max(stats, key=lambda x: x['total_assists'] or 0)
        fair_play = min(stats, key=lambda x: (x['total_yellow'] or 0) + (x['total_red'] or 0))
        best_player = max(stats, key=lambda x: (x['total_goals'] or 0) + (x['total_assists'] or 0))

        team_defense = (
            Match.objects.filter(tournament=tournament, played=True)
            .values('team_a__name')
            .annotate(goals_against=Sum('score_b'))
            .union(
                Match.objects.filter(tournament=tournament, played=True)
                .values('team_b__name')
                .annotate(goals_against=Sum('score_a'))
            )
        )
        best_defense = min(team_defense, key=lambda x: x['goals_against'] or 0)

        awards = {
            "Meilleur buteur": {"joueur": top_scorer['player__name'], "équipe": top_scorer['player__team__name'], "buts": top_scorer['total_goals'] or 0},
            "Meilleur passeur": {"joueur": top_assist['player__name'], "équipe": top_assist['player__team__name'], "passes": top_assist['total_assists'] or 0},
            "Fair-play": {"joueur": fair_play['player__name'], "équipe": fair_play['player__team__name'], "cartons": (fair_play['total_yellow'] or 0) + (fair_play['total_red'] or 0)},
            "Meilleur joueur": {"joueur": best_player['player__name'], "équipe": best_player['player__team__name'], "score_combiné": (best_player['total_goals'] or 0) + (best_player['total_assists'] or 0)},
            "Meilleure défense": {"équipe": best_defense.get('team_a__name') or best_defense.get('team_b__name'), "buts_encaissés": best_defense['goals_against'] or 0}
        }

        return Response(awards)

    # Classement du tournoi
    @action(detail=True, methods=['get'])
    def ranking(self, request, pk=None):
        tournament = self.get_object()
        matches = tournament.matches.filter(played=True)

        ranking = {}
        for team in tournament.teams.all():
            ranking[team.id] = {"team": team.name, "points": 0, "wins": 0, "draws": 0, "losses": 0, "goals_for": 0, "goals_against": 0, "goal_diff": 0}

        for match in matches:
            team_a = ranking[match.team_a.id]
            team_b = ranking[match.team_b.id]

            team_a["goals_for"] += match.score_a
            team_a["goals_against"] += match.score_b
            team_b["goals_for"] += match.score_b
            team_b["goals_against"] += match.score_a

            if match.score_a > match.score_b:
                team_a["points"] += 3; team_a["wins"] += 1; team_b["losses"] += 1
            elif match.score_a < match.score_b:
                team_b["points"] += 3; team_b["wins"] += 1; team_a["losses"] += 1
            else:
                team_a["points"] += 1; team_b["points"] += 1; team_a["draws"] += 1; team_b["draws"] += 1

        for team in ranking.values():
            team["goal_diff"] = team["goals_for"] - team["goals_against"]

        sorted_ranking = sorted(ranking.values(), key=lambda x: (-x["points"], -x["goal_diff"], -x["goals_for"]))
        return Response(sorted_ranking)

    # 🔹 Tournois passés
    @action(detail=False, methods=['get'])
    def past(self, request):
        today = now().date()
        past_tournaments = Tournament.objects.filter(end_date__lt=today)
        serializer = self.get_serializer(past_tournaments, many=True)
        return Response(serializer.data)


# 🔹 Gestion des matchs
class MatchViewSet(viewsets.ModelViewSet):
    queryset = Match.objects.select_related('tournament', 'team_a', 'team_b').all()
    serializer_class = MatchSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['team_a__name', 'team_b__name', 'tournament__title']
    ordering_fields = ['date']

    # Réinitialiser un match
    @action(detail=True, methods=['post'])
    def reset(self, request, pk=None):
        match = self.get_object()
        match.score_a = 0
        match.score_b = 0
        match.played = False
        match.save()
        match.playerstats_set.all().delete()
        return Response({"message": f"Le match {match.id} a été réinitialisé avec succès."})


# 🔹 Gestion des statistiques des joueurs
class PlayerStatsViewSet(viewsets.ModelViewSet):
    queryset = PlayerStats.objects.select_related('player', 'match').all()
    serializer_class = PlayerStatsSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['player__name', 'match__tournament__title']
    ordering_fields = ['goals', 'assists', 'yellow_cards', 'red_cards']
