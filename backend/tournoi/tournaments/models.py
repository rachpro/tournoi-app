from django.db import models

class Team(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class Player(models.Model):
    name = models.CharField(max_length=100)
    team = models.ForeignKey(Team, related_name='players', on_delete=models.CASCADE, null=True, blank=True)

    def __str__(self):
        return self.name

class Tournament(models.Model):
    title = models.CharField(max_length=200)
    start_date = models.DateField()
    end_date = models.DateField()
    teams = models.ManyToManyField(Team, related_name='tournaments', blank=True)

    def __str__(self):
        return self.title

class Match(models.Model):
    tournament = models.ForeignKey(Tournament, related_name='matches', on_delete=models.CASCADE)
    team_a = models.ForeignKey(Team, related_name='matches_as_a', on_delete=models.CASCADE)
    team_b = models.ForeignKey(Team, related_name='matches_as_b', on_delete=models.CASCADE)
    date = models.DateTimeField()
    score_a = models.IntegerField(default=0)
    score_b = models.IntegerField(default=0)
    played = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.team_a} vs {self.team_b} - {self.date}"

class PlayerStats(models.Model):
    player = models.ForeignKey(Player, related_name="stats", on_delete=models.CASCADE)
    match = models.ForeignKey(Match, related_name="player_stats", on_delete=models.CASCADE)
    goals = models.IntegerField(default=0)
    assists = models.IntegerField(default=0)
    yellow_cards = models.IntegerField(default=0)
    red_cards = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.player.name} - {self.match}"

