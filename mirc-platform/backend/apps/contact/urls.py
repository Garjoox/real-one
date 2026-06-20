from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ContactMessageViewSet, SubscriberViewSet, WebsiteSettingsViewSet

router = DefaultRouter()
router.register(r'messages', ContactMessageViewSet, basename='contactmessage')
router.register(r'subscribers', SubscriberViewSet, basename='subscriber')
router.register(r'settings', WebsiteSettingsViewSet, basename='websitesettings')

urlpatterns = [
    path('', include(router.urls)),
]
