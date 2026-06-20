from rest_framework import serializers
from taggit.serializers import TagListSerializerField, TaggitSerializer
from .models import News, NewsComment
from apps.users.serializers import UserSerializer


class NewsCommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsComment
        fields = ('id', 'name', 'email', 'comment', 'is_approved', 'created_at')
        read_only_fields = ('id', 'is_approved', 'created_at')


class NewsSerializer(TaggitSerializer, serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    author_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)
    tags = TagListSerializerField()
    comments = NewsCommentSerializer(many=True, read_only=True)

    class Meta:
        model = News
        fields = ('id', 'title', 'slug', 'category', 'content', 'featured_image',
                  'author', 'author_id', 'is_featured', 'is_published', 'allow_comments',
                  'view_count', 'tags', 'comments', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at', 'view_count')


class NewsListSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)

    class Meta:
        model = News
        fields = ('id', 'title', 'slug', 'category', 'featured_image', 'author',
                  'is_featured', 'view_count', 'created_at')
