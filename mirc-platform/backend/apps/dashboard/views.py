from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import DashboardStats
from .serializers import DashboardStatsSerializer, DashboardDataSerializer
from apps.publications.models import Publication
from apps.projects.models import Project
from apps.team.models import TeamMember
from apps.publications.models import PublicationDownload


class DashboardViewSet(viewsets.ViewSet):
    def get_permissions(self):
        if self.action in ['stats', 'data']:
            return [AllowAny()]
        return [IsAuthenticated()]

    @action(detail=False, methods=['get'])
    def stats(self, request):
        stats, created = DashboardStats.objects.get_or_create(
            id=1,
            defaults={
                'total_publications': Publication.objects.filter(is_published=True).count(),
                'total_projects': Project.objects.count(),
                'total_researchers': TeamMember.objects.filter(is_active=True).count(),
                'total_downloads': PublicationDownload.objects.count(),
                'total_visitors': 0  # This would be updated by a tracking system
            }
        )
        
        # Update stats
        stats.total_publications = Publication.objects.filter(is_published=True).count()
        stats.total_projects = Project.objects.count()
        stats.total_researchers = TeamMember.objects.filter(is_active=True).count()
        stats.total_downloads = PublicationDownload.objects.count()
        stats.save()
        
        serializer = DashboardStatsSerializer(stats)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def data(self, request):
        data = {
            'total_publications': Publication.objects.filter(is_published=True).count(),
            'total_projects': Project.objects.count(),
            'total_researchers': TeamMember.objects.filter(is_active=True).count(),
            'total_downloads': PublicationDownload.objects.count(),
            'total_visitors': 0
        }
        serializer = DashboardDataSerializer(data)
        return Response(serializer.data)
