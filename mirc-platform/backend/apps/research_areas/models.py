from django.db import models


class ResearchArea(models.Model):
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    image = models.ImageField(upload_to='research_areas/', blank=True, null=True)
    icon = models.CharField(max_length=100, blank=True, null=True)
    research_count = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'research_areas'
        ordering = ['order', 'name']

    def __str__(self):
        return self.name
