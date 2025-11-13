from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import ContactMessage
from .serializers import ContactMessageSerializer, ContactMessageAdminSerializer


class ContactMessageViewSet(viewsets.ModelViewSet):
    """연락 메시지 ViewSet"""
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer

    def get_serializer_class(self):
        """관리자용과 일반용 Serializer 구분"""
        if self.action in ['list', 'retrieve', 'update', 'partial_update']:
            return ContactMessageAdminSerializer
        return ContactMessageSerializer

    def create(self, request, *args, **kwargs):
        """연락 메시지 생성"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(
            {'message': '문의가 성공적으로 접수되었습니다.', 'data': serializer.data},
            status=status.HTTP_201_CREATED
        )

    @action(detail=True, methods=['post'])
    def mark_as_read(self, request, pk=None):
        """메시지를 읽음으로 표시"""
        message = self.get_object()
        message.is_read = True
        message.save()
        serializer = self.get_serializer(message)
        return Response(serializer.data)
