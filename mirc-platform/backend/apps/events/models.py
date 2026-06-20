from django.db import models


class Event(models.Model):
    title = models.CharField(max_length=500)
    slug = models.SlugField(unique=True, max_length=500)
    description = models.TextField()
    venue = models.CharField(max_length=200)
    date = models.DateField()
    time = models.TimeField()
    registration_link = models.URLField(blank=True, null=True)
    image = models.ImageField(upload_to='events/', blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'events'
        ordering = ['-date', '-created_at']

    def __str__(self):
        return self.title
