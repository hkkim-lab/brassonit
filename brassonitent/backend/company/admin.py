from django.contrib import admin
from .models import CompanyHistory, CastingService


@admin.register(CompanyHistory)
class CompanyHistoryAdmin(admin.ModelAdmin):
    list_display = ['year', 'month', 'content', 'order', 'created_at']
    list_filter = ['year']
    search_fields = ['content']
    ordering = ['-year', '-month', '-order']


@admin.register(CastingService)
class CastingServiceAdmin(admin.ModelAdmin):
    list_display = ['category', 'title', 'order', 'is_active', 'created_at']
    list_filter = ['category', 'is_active']
    search_fields = ['title', 'description']
    ordering = ['order', '-created_at']
