from django.contrib import admin
from .models import Team, Player, Tournament, Match

@admin.register(Team)
class TeamAdmin(admin.ModelAdmin):
    list_display = ('id', 'name')
    search_fields = ('name',)

@admin.register(Player)
class PlayerAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'team')
    search_fields = ('name',)
    list_filter = ('team',)

@admin.register(Tournament)
class TournamentAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'start_date', 'end_date')
    search_fields = ('title',)
    filter_horizontal = ('teams',)

@admin.register(Match)
class MatchAdmin(admin.ModelAdmin):
    list_display = ('id', 'tournament', 'team_a', 'team_b', 'date', 'played')
    list_filter = ('tournament', 'played')
    search_fields = ('team_a__name', 'team_b__name', 'tournament__title')
