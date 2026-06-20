from django.db import models
from taggit.managers import TaggableManager
from apps.users.models import User


class News(models.Model):
    CATEGORY_CHOICES = [
        ('research', 'Research'),
        ('events', 'Events'),
        ('announcements', 'Announcements'),
        ('opinion', 'Opinion'),
    ]

    title = models.CharField(max_length=500)
    slug = models.SlugField(unique=True, max_length=500)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='research')
    content = models.TextField()
    featured_image = models.ImageField(upload_to='news/', blank=True, null=True)
    author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='news_articles')
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    allow_comments = models.BooleanField(default=True)
    view_count = models.IntegerField(default=0)
    tags = TaggableManager(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'news'
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class NewsComment(models.Model):
    news = models.ForeignKey(News, on_delete=models.CASCADE, related_name='comments')
    name = models.CharField(max_length=200)
    email = models.EmailField()
    comment = models.TextField()
    is_approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'news_comments'
        ordering = ['-created_at']
