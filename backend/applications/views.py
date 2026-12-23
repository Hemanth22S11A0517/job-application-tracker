from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import JobApplication
from .serializers import JobApplicationSerializer
# GET API - Fetch all job applications
@api_view(['GET', 'POST'])
def job_list(request):

    # GET - Fetch all jobs
    if request.method == 'GET':
        jobs = JobApplication.objects.all()
        serializer = JobApplicationSerializer(jobs, many=True)
        return Response(serializer.data)

    # POST - Add a new job
    elif request.method == 'POST':
        serializer = JobApplicationSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)


# PUT API - Update job application
@api_view(['PUT'])
def job_update(request, pk):

    job = JobApplication.objects.get(id=pk)

    serializer = JobApplicationSerializer(
        instance=job,
        data=request.data
    )

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors)
# DELETE API - Delete a job application
@api_view(['DELETE'])
def job_delete(request, pk):
    job = JobApplication.objects.get(id=pk)
    job.delete()

    return Response({"message": "Job deleted successfully"})