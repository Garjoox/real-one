from django.db import models
from apps.research_areas.models import ResearchArea


class TeamMember(models.Model):
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    position = models.CharField(max_length=200)
    qualification = models.CharField(max_length=200, blank=True, null=True)
    biography = models.TextField(blank=True, null=True)
    photo = models.ImageField(upload_to='team/', blank=True, null=True)
    research_area = models.ForeignKey(ResearchArea, on_delete=models.SET_NULL, null=True, blank=True, related_name='team_members')
    email = models.EmailField(blank=True, null=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    linkedin = models.URLField(blank=True, null=True)
    twitter = models.URLField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'team_members'
        ordering = ['order', 'name']

    def __str__(self):
        return f"{self.name} - {self.position}"
