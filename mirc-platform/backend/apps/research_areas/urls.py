from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ResearchAreaViewSet

router = DefaultRouter()
router.register(r'', ResearchAreaViewSet, basename='researcharea')

urlpatterns = [
    path('', include(router.urls)),
]
