from rest_framework import serializers
from .models import ResearchArea


class ResearchAreaSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResearchArea
        fields = ('id', 'name', 'slug', 'description', 'image', 'icon', 
                  'research_count', 'is_active', 'order', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')


class ResearchAreaDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResearchArea
        fields = '__all__'
        read_only_fields = ('id', 'created_at', 'updated_at')
