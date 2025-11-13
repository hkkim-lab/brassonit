from django.db import models


class CompanyHistory(models.Model):
    """회사 이력 모델"""
    year = models.IntegerField('연도')
    month = models.IntegerField('월')
    content = models.TextField('내용')
    order = models.IntegerField('순서', default=0)
    created_at = models.DateTimeField('생성일', auto_now_add=True)
    updated_at = models.DateTimeField('수정일', auto_now=True)

    class Meta:
        verbose_name = '회사 이력'
        verbose_name_plural = '회사 이력'
        ordering = ['-year', '-month', '-order']

    def __str__(self):
        return f"{self.year}년 {self.month}월 - {self.content[:30]}"


class CastingService(models.Model):
    """섭외 서비스 모델"""
    CATEGORY_CHOICES = [
        ('broadcast', '방송 섭외'),
        ('event', '이벤트 섭외'),
        ('advertisement', '광고 섭외'),
        ('custom', '맞춤 섭외'),
    ]

    category = models.CharField('카테고리', max_length=20, choices=CATEGORY_CHOICES)
    title = models.CharField('제목', max_length=200)
    description = models.TextField('설명')
    details = models.JSONField('세부 내용', default=list)
    icon = models.CharField('아이콘', max_length=50, blank=True)
    order = models.IntegerField('순서', default=0)
    is_active = models.BooleanField('활성화', default=True)
    created_at = models.DateTimeField('생성일', auto_now_add=True)
    updated_at = models.DateTimeField('수정일', auto_now=True)

    class Meta:
        verbose_name = '섭외 서비스'
        verbose_name_plural = '섭외 서비스'
        ordering = ['order', '-created_at']

    def __str__(self):
        return f"{self.get_category_display()} - {self.title}"
