from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Q
from .models import Publication, PublicationDownload
from .serializers import PublicationSerializer, PublicationListSerializer, PublicationDownloadSerializer


class PublicationViewSet(viewsets.ModelViewSet):
    queryset = Publication.objects.filter(is_published=True)
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_serializer_class(self):
        if self.action == 'list':
            return PublicationListSerializer
        return PublicationSerializer
    
    def get_queryset(self):
        queryset = super().get_queryset()
        search = self.request.query_params.get('search', '')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(abstract__icontains=search) |
                Q(authors__username__icontains=search) |
                Q(keywords__icontains=search)
            ).distinct()
        return queryset
    
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['publication_type', 'research_area', 'is_featured', 'publication_date', 'language']
    search_fields = ['title', 'abstract', 'keywords']
    ordering_fields = ['publication_date', 'created_at', 'title', 'download_count']
    ordering = ['-publication_date', '-created_at']

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.view_count += 1
        instance.save()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[])
    def download(self, request, pk=None):
        publication = self.get_object()
        if publication.pdf_file:
            # Track download
            ip_address = self.get_client_ip(request)
            user_agent = request.META.get('HTTP_USER_AGENT', '')
            PublicationDownload.objects.create(
                publication=publication,
                ip_address=ip_address,
                user_agent=user_agent
            )
            publication.download_count += 1
            publication.save()
            return Response({'download_url': publication.pdf_file.url, 'download_count': publication.download_count})
        return Response({'error': 'No PDF file available'}, status=status.HTTP_404_NOT_FOUND)

    def get_client_ip(self, request):
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        return ip
