from django.db import models

# Create your models here.
class JobApplication(models.Model):
    company = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    location = models.CharField(max_length=100)
    status = models.CharField(max_length=20, default='applied')

def __str__(self):
    return self.company