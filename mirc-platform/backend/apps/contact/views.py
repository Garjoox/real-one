from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from .models import ContactMessage, Subscriber, WebsiteSettings
from .serializers import ContactMessageSerializer, SubscriberSerializer, WebsiteSettingsSerializer


class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    filterset_fields = ['is_read']
    search_fields = ['name', 'email', 'subject']
    ordering = ['-created_at']

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class SubscriberViewSet(viewsets.ModelViewSet):
    queryset = Subscriber.objects.filter(is_active=True)
    serializer_class = SubscriberSerializer
    permission_classes = [AllowAny]
    filterset_fields = ['is_active']
    search_fields = ['email']
    ordering = ['-subscribed_at']

    def create(self, request, *args, **kwargs):
        email = request.data.get('email')
        if Subscriber.objects.filter(email=email).exists():
            return Response({'error': 'Email already subscribed'}, status=status.HTTP_400_BAD_REQUEST)
        return super().create(request, *args, **kwargs)


class WebsiteSettingsViewSet(viewsets.ModelViewSet):
    queryset = WebsiteSettings.objects.all()
    serializer_class = WebsiteSettingsSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = super().get_queryset()
        return queryset[:1]

    @action(detail=False, methods=['get'], permission_classes=[AllowAny])
    def public(self, request):
        settings = self.get_queryset().first()
        if settings:
            serializer = self.get_serializer(settings)
            return Response(serializer.data)
        return Response({}, status=status.HTTP_404_NOT_FOUND)
