from django.db import models
from apps.research_areas.models import ResearchArea
from apps.users.models import User


class Publication(models.Model):
    PUBLICATION_TYPE_CHOICES = [
        ('research_paper', 'Research Paper'),
        ('report', 'Report'),
        ('policy_brief', 'Policy Brief'),
        ('book', 'Book'),
        ('working_paper', 'Working Paper'),
    ]

    title = models.CharField(max_length=500)
    slug = models.SlugField(unique=True, max_length=500)
    publication_type = models.CharField(max_length=20, choices=PUBLICATION_TYPE_CHOICES)
    abstract = models.TextField()
    authors = models.ManyToManyField(User, related_name='publications')
    research_area = models.ForeignKey(ResearchArea, on_delete=models.SET_NULL, null=True, related_name='publications')
    cover_image = models.ImageField(upload_to='publications/covers/', blank=True, null=True)
    pdf_file = models.FileField(upload_to='publications/pdfs/', blank=True, null=True)
    publication_date = models.DateField()
    isbn = models.CharField(max_length=20, blank=True, null=True)
    doi = models.CharField(max_length=100, blank=True, null=True)
    pages = models.IntegerField(blank=True, null=True)
    language = models.CharField(max_length=10, default='en')
    keywords = models.TextField(blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    download_count = models.IntegerField(default=0)
    view_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'publications'
        ordering = ['-publication_date', '-created_at']

    def __str__(self):
        return self.title


class PublicationDownload(models.Model):
    publication = models.ForeignKey(Publication, on_delete=models.CASCADE, related_name='downloads')
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True, null=True)
    downloaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'publication_downloads'
