from rest_framework import serializers
from .models import Event


class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = ('id', 'title', 'slug', 'description', 'venue', 'date', 'time',
                  'registration_link', 'image', 'is_featured', 'is_published',
                  'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')


class EventListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = ('id', 'title', 'slug', 'venue', 'date', 'time', 'image', 'is_featured')
