from rest_framework import serializers
from .models import Career, JobApplication


class CareerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Career
        fields = ('id', 'title', 'slug', 'job_type', 'description', 'requirements',
                  'responsibilities', 'location', 'salary', 'application_deadline',
                  'status', 'is_featured', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')


class CareerListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Career
        fields = ('id', 'title', 'slug', 'job_type', 'location', 'salary',
                  'application_deadline', 'status', 'is_featured')


class JobApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = JobApplication
        fields = ('id', 'career', 'name', 'email', 'phone', 'cv', 'cover_letter', 'applied_at')
        read_only_fields = ('id', 'applied_at')
