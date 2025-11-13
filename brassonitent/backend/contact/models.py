from django.db import models


class ContactMessage(models.Model):
    """연락하기 메시지 모델"""
    name = models.CharField('이름', max_length=100)
    email = models.EmailField('이메일')
    phone = models.CharField('연락처', max_length=20, blank=True)
    subject = models.CharField('제목', max_length=200)
    message = models.TextField('문의 내용')
    created_at = models.DateTimeField('생성일', auto_now_add=True)
    is_read = models.BooleanField('읽음 여부', default=False)
    replied_at = models.DateTimeField('답변일', null=True, blank=True)

    class Meta:
        verbose_name = '연락 메시지'
        verbose_name_plural = '연락 메시지'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.subject}"
