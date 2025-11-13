from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import CompanyHistory, CastingService
from .serializers import CompanyHistorySerializer, CastingServiceSerializer


class CompanyHistoryViewSet(viewsets.ReadOnlyModelViewSet):
    """회사 이력 ViewSet (읽기 전용)"""
    queryset = CompanyHistory.objects.all()
    serializer_class = CompanyHistorySerializer

    @action(detail=False, methods=['get'])
    def by_year(self, request):
        """연도별로 그룹화된 이력 반환"""
        histories = self.get_queryset()
        grouped_data = {}

        for history in histories:
            year = str(history.year)
            if year not in grouped_data:
                grouped_data[year] = []
            grouped_data[year].append(CompanyHistorySerializer(history).data)

        # 연도를 내림차순으로 정렬
        sorted_data = [
            {'year': year, 'items': grouped_data[year]}
            for year in sorted(grouped_data.keys(), reverse=True)
        ]

        return Response(sorted_data)


class CastingServiceViewSet(viewsets.ReadOnlyModelViewSet):
    """섭외 서비스 ViewSet (읽기 전용)"""
    queryset = CastingService.objects.filter(is_active=True)
    serializer_class = CastingServiceSerializer

    @action(detail=False, methods=['get'])
    def by_category(self, request):
        """카테고리별로 그룹화된 서비스 반환"""
        services = self.get_queryset()
        grouped_data = {}

        for service in services:
            category = service.category
            if category not in grouped_data:
                grouped_data[category] = []
            grouped_data[category].append(CastingServiceSerializer(service).data)

        return Response(grouped_data)
