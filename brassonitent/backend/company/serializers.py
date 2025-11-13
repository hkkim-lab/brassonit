from rest_framework import serializers
from .models import CompanyHistory, CastingService


class CompanyHistorySerializer(serializers.ModelSerializer):
    """회사 이력 Serializer"""

    class Meta:
        model = CompanyHistory
        fields = ['id', 'year', 'month', 'content', 'order', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class CastingServiceSerializer(serializers.ModelSerializer):
    """섭외 서비스 Serializer"""
    category_display = serializers.CharField(source='get_category_display', read_only=True)

    class Meta:
        model = CastingService
        fields = ['id', 'category', 'category_display', 'title', 'description',
                  'details', 'icon', 'order', 'is_active', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
