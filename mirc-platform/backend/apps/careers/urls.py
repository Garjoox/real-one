from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CareerViewSet, JobApplicationViewSet

router = DefaultRouter()
router.register(r'', CareerViewSet, basename='career')
router.register(r'applications', JobApplicationViewSet, basename='jobapplication')

urlpatterns = [
    path('', include(router.urls)),
]
