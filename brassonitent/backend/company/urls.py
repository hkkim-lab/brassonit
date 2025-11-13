from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CompanyHistoryViewSet, CastingServiceViewSet

router = DefaultRouter()
router.register(r'history', CompanyHistoryViewSet, basename='company-history')
router.register(r'services', CastingServiceViewSet, basename='casting-service')

urlpatterns = [
    path('', include(router.urls)),
]
