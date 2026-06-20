from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Q
from .models import News, NewsComment
from .serializers import NewsSerializer, NewsListSerializer, NewsCommentSerializer


class NewsViewSet(viewsets.ModelViewSet):
    queryset = News.objects.filter(is_published=True)
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_serializer_class(self):
        if self.action == 'list':
            return NewsListSerializer
        return NewsSerializer
    
    def get_queryset(self):
        queryset = super().get_queryset()
        search = self.request.query_params.get('search', '')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(content__icontains=search) |
                Q(tags__name__icontains=search)
            ).distinct()
        return queryset
    
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'is_featured', 'author']
    search_fields = ['title', 'content']
    ordering_fields = ['created_at', 'title', 'view_count']
    ordering = ['-created_at']

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.view_count += 1
        instance.save()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[AllowAny])
    def comment(self, request, pk=None):
        news = self.get_object()
        if not news.allow_comments:
            return Response({'error': 'Comments are not allowed for this article'}, 
                          status=status.HTTP_400_BAD_REQUEST)
        
        serializer = NewsCommentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(news=news)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
