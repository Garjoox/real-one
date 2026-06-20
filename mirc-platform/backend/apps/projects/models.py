from django.db import models
from apps.research_areas.models import ResearchArea
from apps.users.models import User


class Project(models.Model):
    STATUS_CHOICES = [
        ('upcoming', 'Upcoming'),
        ('ongoing', 'Ongoing'),
        ('completed', 'Completed'),
        ('on_hold', 'On Hold'),
    ]

    title = models.CharField(max_length=500)
    slug = models.SlugField(unique=True, max_length=500)
    description = models.TextField()
    research_area = models.ForeignKey(ResearchArea, on_delete=models.SET_NULL, null=True, related_name='projects')
    team_members = models.ManyToManyField(User, related_name='projects')
    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='upcoming')
    budget = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    location = models.CharField(max_length=200, blank=True, null=True)
    donor = models.CharField(max_length=200, blank=True, null=True)
    outcomes = models.TextField(blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'projects'
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class ProjectImage(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='projects/images/')
    caption = models.CharField(max_length=200, blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        db_table = 'project_images'
        ordering = ['order']
