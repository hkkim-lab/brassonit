from rest_framework import serializers
from .models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):
    """연락 메시지 Serializer"""

    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'phone', 'subject', 'message', 'created_at']
        read_only_fields = ['id', 'created_at']


class ContactMessageAdminSerializer(serializers.ModelSerializer):
    """관리자용 연락 메시지 Serializer"""

    class Meta:
        model = ContactMessage
        fields = '__all__'
        read_only_fields = ['created_at']
