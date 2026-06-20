from django.contrib import admin
from .models import Event


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ('title', 'venue', 'date', 'time', 'is_featured', 'is_published')
    list_filter = ('is_featured', 'is_published', 'date')
    search_fields = ('title', 'description', 'venue')
    prepopulated_fields = {'slug': ('title',)}
    ordering = ('-date', '-created_at')
