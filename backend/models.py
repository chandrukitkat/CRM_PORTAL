from django.db import models


class Lead(models.Model):
    name = models.CharField(max_length=255)
    company = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=40, blank=True)
    stage = models.CharField(max_length=50, default='New')
    status = models.CharField(max_length=50, default='New')
    owner = models.CharField(max_length=100, blank=True)
    estimated_value = models.CharField(max_length=40, blank=True)
    source = models.CharField(max_length=100, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.company})"
