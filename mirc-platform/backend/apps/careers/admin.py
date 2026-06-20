from django.contrib import admin
from .models import Career, JobApplication


class JobApplicationInline(admin.TabularInline):
    model = JobApplication
    extra = 0
    readonly_fields = ('applied_at',)


@admin.register(Career)
class CareerAdmin(admin.ModelAdmin):
    list_display = ('title', 'job_type', 'location', 'status', 'application_deadline', 'is_featured')
    list_filter = ('job_type', 'status', 'is_featured', 'application_deadline')
    search_fields = ('title', 'description', 'location')
    prepopulated_fields = {'slug': ('title',)}
    inlines = [JobApplicationInline]
    ordering = ('-created_at',)


@admin.register(JobApplication)
class JobApplicationAdmin(admin.ModelAdmin):
    list_display = ('career', 'name', 'email', 'applied_at')
    list_filter = ('applied_at', 'career')
    search_fields = ('name', 'email', 'career__title')
    readonly_fields = ('applied_at',)
    ordering = ('-applied_at',)
