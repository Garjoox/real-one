from rest_framework import serializers
from .models import TeamMember
from apps.research_areas.serializers import ResearchAreaSerializer


class TeamMemberSerializer(serializers.ModelSerializer):
    research_area = ResearchAreaSerializer(read_only=True)
    research_area_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)

    class Meta:
        model = TeamMember
        fields = ('id', 'name', 'slug', 'position', 'qualification', 'biography', 'photo',
                  'research_area', 'research_area_id', 'email', 'phone', 'linkedin', 'twitter',
                  'is_active', 'order', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')


class TeamMemberListSerializer(serializers.ModelSerializer):
    research_area = ResearchAreaSerializer(read_only=True)

    class Meta:
        model = TeamMember
        fields = ('id', 'name', 'slug', 'position', 'photo', 'research_area', 'is_active', 'order')
