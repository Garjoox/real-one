from django.contrib import admin
from .models import Project, ProjectImage


class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 1


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'research_area', 'status', 'start_date', 'end_date', 'is_featured')
    list_filter = ('status', 'research_area', 'is_featured', 'start_date')
    search_fields = ('title', 'description', 'donor', 'location')
    prepopulated_fields = {'slug': ('title',)}
    filter_horizontal = ('team_members',)
    inlines = [ProjectImageInline]
    ordering = ('-created_at',)


@admin.register(ProjectImage)
class ProjectImageAdmin(admin.ModelAdmin):
    list_display = ('project', 'caption', 'order')
    list_filter = ('project',)
    search_fields = ('project__title', 'caption')
    ordering = ('order',)
