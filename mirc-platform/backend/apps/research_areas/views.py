from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import ResearchArea
from .serializers import ResearchAreaSerializer, ResearchAreaDetailSerializer


class ResearchAreaViewSet(viewsets.ModelViewSet):
    queryset = ResearchArea.objects.filter(is_active=True)
    permission_classes = []
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return ResearchAreaDetailSerializer
        return ResearchAreaSerializer
    
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['is_active']
    search_fields = ['name', 'description']
    ordering_fields = ['order', 'name', 'created_at']
    ordering = ['order', 'name']
