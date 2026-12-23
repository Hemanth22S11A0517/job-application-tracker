from rest_framework import serializers
from .models import JobApplication
class JobApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = JobApplication
        fields = '__all__'
    # What this does: It converts our Django model data into JSON so React can understand it.