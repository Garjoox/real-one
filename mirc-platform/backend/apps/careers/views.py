from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticatedOrReadOnly, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from .models import Career, JobApplication
from .serializers import CareerSerializer, CareerListSerializer, JobApplicationSerializer


class CareerViewSet(viewsets.ModelViewSet):
    queryset = Career.objects.filter(status='open')
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_serializer_class(self):
        if self.action == 'list':
            return CareerListSerializer
        return CareerSerializer
    
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['job_type', 'status', 'is_featured']
    search_fields = ['title', 'description', 'location']
    ordering_fields = ['application_deadline', 'created_at', 'title']
    ordering = ['-created_at']


class JobApplicationViewSet(viewsets.ModelViewSet):
    queryset = JobApplication.objects.all()
    serializer_class = JobApplicationSerializer
    permission_classes = [AllowAny]
    filterset_fields = ['career']
    ordering = ['-applied_at']
