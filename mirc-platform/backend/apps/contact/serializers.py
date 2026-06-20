from rest_framework import serializers
from .models import ContactMessage, Subscriber, WebsiteSettings


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ('id', 'name', 'email', 'subject', 'message', 'is_read', 'created_at')
        read_only_fields = ('id', 'is_read', 'created_at')


class SubscriberSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subscriber
        fields = ('id', 'email', 'is_active', 'subscribed_at')
        read_only_fields = ('id', 'is_active', 'subscribed_at')


class WebsiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = WebsiteSettings
        fields = ('id', 'site_name', 'site_description', 'contact_email', 'contact_phone',
                  'address', 'facebook_url', 'twitter_url', 'linkedin_url', 'instagram_url',
                  'google_maps_embed', 'logo', 'favicon', 'updated_at')
        read_only_fields = ('id', 'updated_at')
