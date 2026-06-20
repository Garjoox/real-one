from django.contrib import admin
from .models import DashboardStats


@admin.register(DashboardStats)
class DashboardStatsAdmin(admin.ModelAdmin):
    list_display = ('total_publications', 'total_projects', 'total_researchers', 
                   'total_downloads', 'total_visitors', 'updated_at')
    readonly_fields = ('updated_at',)
