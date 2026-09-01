from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Lead
from .serializers import LeadSerializer


class LeadViewSet(viewsets.ModelViewSet):
    queryset = Lead.objects.all().order_by('-created_at')
    serializer_class = LeadSerializer

    def create(self, request, *args, **kwargs):
        is_many = isinstance(request.data, list)
        if is_many:
            serializer = self.get_serializer(data=request.data, many=True)
            serializer.is_valid(raise_exception=True)
            self.perform_create(serializer)
            headers = self.get_success_headers(serializer.data)
            return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)
        return super().create(request, *args, **kwargs)

    @action(detail=False, methods=['delete'], url_path='bulk-delete')
    def bulk_delete(self, request):
        count, _ = Lead.objects.all().delete()
        return Response({'message': f'{count} leads deleted successfully'}, status=status.HTTP_200_OK)


class AIChatView(APIView):
    """
    Backend Endpoint for Sky AI Copilot Chat & CRM Intelligence
    """
    def post(self, request):
        prompt = request.data.get('prompt', '').strip()
        
        # Get live lead metrics
        total_leads = Lead.objects.count()
        new_leads = Lead.objects.filter(stage__iexact='New').count()
        closed_leads = Lead.objects.filter(stage__iexact='Closed').count()
        won_leads = Lead.objects.filter(status__icontains='won').count() or Lead.objects.filter(stage__icontains='won').count()
        
        top_leads = list(Lead.objects.all()[:5].values('id', 'name', 'company', 'email', 'estimated_value', 'stage', 'status'))
        
        reply = {
            'status': 'success',
            'prompt': prompt,
            'metrics': {
                'total_leads': total_leads,
                'new_leads': new_leads,
                'closed_leads': closed_leads,
                'won_leads': won_leads,
            },
            'recent_leads': top_leads,
        }
        
        return Response(reply, status=status.HTTP_200_OK)
