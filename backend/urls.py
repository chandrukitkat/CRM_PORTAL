from django.urls import include, path
from rest_framework import routers
from .views import LeadViewSet, AIChatView

router = routers.DefaultRouter()
router.register(r'leads', LeadViewSet)

urlpatterns = [
    path('ai-chat/', AIChatView.as_view(), name='ai-chat'),
    path('', include(router.urls)),
]
