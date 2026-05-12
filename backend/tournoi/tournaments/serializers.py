from rest_framework import serializers
from .models import Team, Player, Tournament, Match, PlayerStats


class TeamSerializer(serializers.ModelSerializer):
    class Meta:
        model = Team
        fields = ['id', 'name']

class PlayerSerializer(serializers.ModelSerializer):
    team = TeamSerializer(read_only=True)
    team_id = serializers.PrimaryKeyRelatedField(
        queryset=Team.objects.all(),
        source='team',
        write_only=True,
        required=False  # 🔹 autorise la création sans équipe
    )

    class Meta:
        model = Player
        fields = ['id', 'name', 'team', 'team_id']

class TournamentSerializer(serializers.ModelSerializer):
    teams = TeamSerializer(many=True, read_only=True)
    team_ids = serializers.PrimaryKeyRelatedField(
        queryset=Team.objects.all(),
        many=True,
        write_only=True,
        source='teams'
    )

    class Meta:
        model = Tournament
        fields = ['id', 'title', 'start_date', 'end_date', 'teams', 'team_ids']

class MatchSerializer(serializers.ModelSerializer):
    tournament = TournamentSerializer(read_only=True)
    tournament_id = serializers.PrimaryKeyRelatedField(
        queryset=Tournament.objects.all(),
        source='tournament',
        write_only=True,
        required=False  # 🔹 permet de ne pas renvoyer à chaque update
    )
    team_a = TeamSerializer(read_only=True)
    team_a_id = serializers.PrimaryKeyRelatedField(
        queryset=Team.objects.all(),
        source='team_a',
        write_only=True,
        required=False
    )
    team_b = TeamSerializer(read_only=True)
    team_b_id = serializers.PrimaryKeyRelatedField(
        queryset=Team.objects.all(),
        source='team_b',
        write_only=True,
        required=False
    )

    class Meta:
        model = Match
        fields = [
            'id', 'tournament', 'tournament_id',
            'team_a', 'team_a_id', 'team_b', 'team_b_id',
            'date', 'score_a', 'score_b', 'played'
        ]


class PlayerStatsSerializer(serializers.ModelSerializer):
    player = PlayerSerializer(read_only=True)
    player_id = serializers.PrimaryKeyRelatedField(
        queryset=Player.objects.all(),
        source='player',
        write_only=True
    )
    match = MatchSerializer(read_only=True)
    match_id = serializers.PrimaryKeyRelatedField(
        queryset=Match.objects.all(),
        source='match',
        write_only=True
    )

    class Meta:
        model = PlayerStats
        fields = ['id', 'player', 'player_id', 'match', 'match_id',
                  'goals', 'assists', 'yellow_cards', 'red_cards']

class PlayerStatsSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlayerStats
        fields = ['id', 'player', 'player_id', 'match', 'match_id',
                  'goals', 'assists', 'yellow_cards', 'red_cards']
