from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView, SpectacularRedocView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('apps.users.urls')),
    path('api/research-areas/', include('apps.research_areas.urls')),
    path('api/publications/', include('apps.publications.urls')),
    path('api/projects/', include('apps.projects.urls')),
    path('api/team/', include('apps.team.urls')),
    path('api/events/', include('apps.events.urls')),
    path('api/news/', include('apps.news.urls')),
    path('api/careers/', include('apps.careers.urls')),
    path('api/contact/', include('apps.contact.urls')),
    path('api/dashboard/', include('apps.dashboard.urls')),
    path('api/ai-assistant/', include('apps.ai_assistant.urls')),
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('api/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
