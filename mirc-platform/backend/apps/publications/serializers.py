from rest_framework import serializers
from .models import Publication, PublicationDownload
from apps.research_areas.serializers import ResearchAreaSerializer
from apps.users.serializers import UserSerializer


class PublicationSerializer(serializers.ModelSerializer):
    authors = UserSerializer(many=True, read_only=True)
    research_area = ResearchAreaSerializer(read_only=True)
    author_ids = serializers.ListField(
        child=serializers.IntegerField(), write_only=True, required=False
    )
    research_area_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)

    class Meta:
        model = Publication
        fields = ('id', 'title', 'slug', 'publication_type', 'abstract', 'authors', 
                  'author_ids', 'research_area', 'research_area_id', 'cover_image', 
                  'pdf_file', 'publication_date', 'isbn', 'doi', 'pages', 'language',
                  'keywords', 'is_featured', 'is_published', 'download_count', 
                  'view_count', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at', 'download_count', 'view_count')

    def create(self, validated_data):
        author_ids = validated_data.pop('author_ids', [])
        publication = Publication.objects.create(**validated_data)
        if author_ids:
            publication.authors.set(author_ids)
        return publication

    def update(self, instance, validated_data):
        author_ids = validated_data.pop('author_ids', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if author_ids is not None:
            instance.authors.set(author_ids)
        return instance


class PublicationListSerializer(serializers.ModelSerializer):
    authors = UserSerializer(many=True, read_only=True)
    research_area = ResearchAreaSerializer(read_only=True)

    class Meta:
        model = Publication
        fields = ('id', 'title', 'slug', 'publication_type', 'abstract', 'authors',
                  'research_area', 'cover_image', 'publication_date', 'is_featured',
                  'download_count', 'view_count')


class PublicationDownloadSerializer(serializers.ModelSerializer):
    class Meta:
        model = PublicationDownload
        fields = ('id', 'publication', 'ip_address', 'user_agent', 'downloaded_at')
        read_only_fields = ('id', 'downloaded_at')
