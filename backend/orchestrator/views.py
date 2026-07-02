from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Task
from .serializers import TaskSerializer
from .services import decompose_task

class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer

    def create(self, request, *args, **kwargs):
        description = request.data.get('description')
        task = Task.objects.create(description=description)
        
        # Decompose task (stub)
        subtask_data = decompose_task(description)
        for st in subtask_data:
            task.subtasks.create(
                description=st['description'],
                assigned_agent_id=st['assigned_to']
            )
            
        return Response(TaskSerializer(task).data, status=status.HTTP_201_CREATED)
