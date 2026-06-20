from rest_framework import serializers
from .models import DashboardStats
from apps.publications.models import Publication
from apps.projects.models import Project
from apps.team.models import TeamMember
from apps.publications.models import PublicationDownload


class DashboardStatsSerializer(serializers.ModelSerializer):
    class Meta:
        model = DashboardStats
        fields = ('id', 'total_publications', 'total_projects', 'total_researchers',
                  'total_downloads', 'total_visitors', 'updated_at')
        read_only_fields = ('id', 'updated_at')


class DashboardDataSerializer(serializers.Serializer):
    total_publications = serializers.IntegerField()
    total_projects = serializers.IntegerField()
    total_researchers = serializers.IntegerField()
    total_downloads = serializers.IntegerField()
    total_visitors = serializers.IntegerField()
    recent_publications = serializers.SerializerMethodField()
    recent_projects = serializers.SerializerMethodField()
    publications_by_type = serializers.SerializerMethodField()
    projects_by_status = serializers.SerializerMethodField()

    def get_recent_publications(self, obj):
        from apps.publications.serializers import PublicationListSerializer
        publications = Publication.objects.filter(is_published=True)[:5]
        return PublicationListSerializer(publications, many=True).data

    def get_recent_projects(self, obj):
        from apps.projects.serializers import ProjectListSerializer
        projects = Project.objects.all()[:5]
        return ProjectListSerializer(projects, many=True).data

    def get_publications_by_type(self, obj):
        from django.db.models import Count
        data = Publication.objects.filter(is_published=True).values('publication_type').annotate(
            count=Count('id')
        ).order_by('-count')
        return list(data)

    def get_projects_by_status(self, obj):
        from django.db.models import Count
        data = Project.objects.values('status').annotate(
            count=Count('id')
        ).order_by('-count')
        return list(data)
