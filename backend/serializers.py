from rest_framework import serializers
from .models import Lead


class LeadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lead
        fields = ['id', 'name', 'company', 'email', 'phone', 'stage', 'status', 'owner', 'estimated_value', 'source', 'notes', 'created_at', 'updated_at']
