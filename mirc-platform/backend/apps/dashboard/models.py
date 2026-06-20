from django.db import models


class DashboardStats(models.Model):
    total_publications = models.IntegerField(default=0)
    total_projects = models.IntegerField(default=0)
    total_researchers = models.IntegerField(default=0)
    total_downloads = models.IntegerField(default=0)
    total_visitors = models.IntegerField(default=0)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'dashboard_stats'

    def __str__(self):
        return f"Stats as of {self.updated_at}"
