from django.contrib import admin
from .models import Publication, PublicationDownload


@admin.register(Publication)
class PublicationAdmin(admin.ModelAdmin):
    list_display = ('title', 'publication_type', 'research_area', 'publication_date', 'is_featured', 'is_published')
    list_filter = ('publication_type', 'research_area', 'is_featured', 'is_published', 'publication_date')
    search_fields = ('title', 'abstract', 'authors__username', 'keywords')
    prepopulated_fields = {'slug': ('title',)}
    filter_horizontal = ('authors',)
    ordering = ('-publication_date', '-created_at')


@admin.register(PublicationDownload)
class PublicationDownloadAdmin(admin.ModelAdmin):
    list_display = ('publication', 'ip_address', 'downloaded_at')
    list_filter = ('downloaded_at',)
    search_fields = ('publication__title', 'ip_address')
    readonly_fields = ('downloaded_at',)
