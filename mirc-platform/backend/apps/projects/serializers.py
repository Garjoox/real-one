from rest_framework import serializers
from .models import Project, ProjectImage
from apps.research_areas.serializers import ResearchAreaSerializer
from apps.users.serializers import UserSerializer


class ProjectImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectImage
        fields = ('id', 'image', 'caption', 'order')
        read_only_fields = ('id',)


class ProjectSerializer(serializers.ModelSerializer):
    team_members = UserSerializer(many=True, read_only=True)
    research_area = ResearchAreaSerializer(read_only=True)
    team_member_ids = serializers.ListField(
        child=serializers.IntegerField(), write_only=True, required=False
    )
    research_area_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)
    images = ProjectImageSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = ('id', 'title', 'slug', 'description', 'research_area', 'research_area_id',
                  'team_members', 'team_member_ids', 'start_date', 'end_date', 'status',
                  'budget', 'location', 'donor', 'outcomes', 'is_featured', 'images',
                  'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')

    def create(self, validated_data):
        team_member_ids = validated_data.pop('team_member_ids', [])
        project = Project.objects.create(**validated_data)
        if team_member_ids:
            project.team_members.set(team_member_ids)
        return project

    def update(self, instance, validated_data):
        team_member_ids = validated_data.pop('team_member_ids', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if team_member_ids is not None:
            instance.team_members.set(team_member_ids)
        return instance


class ProjectListSerializer(serializers.ModelSerializer):
    research_area = ResearchAreaSerializer(read_only=True)
    images = ProjectImageSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = ('id', 'title', 'slug', 'description', 'research_area', 'status',
                  'start_date', 'end_date', 'location', 'is_featured', 'images')
