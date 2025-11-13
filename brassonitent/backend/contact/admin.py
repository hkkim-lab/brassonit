from django.contrib import admin
from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'subject', 'created_at', 'is_read']
    list_filter = ['is_read', 'created_at']
    search_fields = ['name', 'email', 'subject', 'message']
    readonly_fields = ['created_at']
    date_hierarchy = 'created_at'

    fieldsets = (
        ('문의 정보', {
            'fields': ('name', 'email', 'phone', 'subject')
        }),
        ('메시지', {
            'fields': ('message',)
        }),
        ('관리', {
            'fields': ('is_read', 'replied_at', 'created_at')
        }),
    )
