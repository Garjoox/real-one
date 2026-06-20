from django.contrib import admin
from .models import TeamMember


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ('name', 'position', 'research_area', 'is_active', 'order', 'created_at')
    list_filter = ('is_active', 'research_area', 'created_at')
    search_fields = ('name', 'position', 'qualification')
    prepopulated_fields = {'slug': ('name',)}
    ordering = ('order', 'name')
