package com.anasqadri_dev.task_tracker.services.impl;

import com.anasqadri_dev.task_tracker.domain.entities.Task;
import com.anasqadri_dev.task_tracker.domain.entities.TaskList;
import com.anasqadri_dev.task_tracker.domain.entities.TaskPriority;
import com.anasqadri_dev.task_tracker.domain.entities.TaskStatus;
import com.anasqadri_dev.task_tracker.repositories.TaskListRepository;
import com.anasqadri_dev.task_tracker.repositories.TaskRepository;
import com.anasqadri_dev.task_tracker.services.TaskService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;
    private final TaskListRepository taskListRepository;

    @Override
    public List<Task> listTasks(UUID taskListId) {
        return taskRepository.findByTaskListId(taskListId);
    }

    @Override
    @Transactional
    public Task createTask(UUID taskListId, Task task) {
        if(task.getId()!=null){
            throw new IllegalArgumentException("Task already has an ID");
        }
        if(task.getTitle()==null || task.getTitle().isBlank()){
            throw new IllegalArgumentException("Task must have a title");
        }
        TaskPriority taskPriority = Optional.ofNullable(task.getPriority()).orElse(TaskPriority.MEDIUM);
        TaskStatus taskStatus = TaskStatus.OPEN;
        TaskList taskList = taskListRepository.findById(taskListId).orElseThrow(() -> new IllegalArgumentException("Invalid TaskList ID Provided"));
        Task taskToSave = new Task(
                null,
                task.getTitle(),
                task.getDescription(),
                task.getDueDate(),
                taskStatus,
                taskPriority,
                taskList,
                null,
                null
        );
        return taskRepository.save(taskToSave);
    }

    @Override
    public Optional<Task> getTask(UUID taskListId, UUID taskId) {
        return taskRepository.findByTaskListIdAndId(taskListId, taskId);
    }

    @Override
    @Transactional
    public Task updateTask(UUID taskListId, UUID taskId, Task task) {
        if(taskId==null){
            throw new IllegalArgumentException("Task must have an ID");
        }
        if(!Objects.equals(taskId, task.getId())){
            throw new IllegalArgumentException("Task IDs do not match");
        }
        if(task.getPriority()==null){
            throw new IllegalArgumentException("Task must have a valid priority");
        }
        if(task.getStatus()==null){
            throw new IllegalArgumentException("Task must have a valid status");
        }
        Task exisitingTask = taskRepository.findByTaskListIdAndId(taskListId, taskId).orElseThrow(() -> new IllegalArgumentException("Task Not Found"));
        exisitingTask.setTitle(task.getTitle());
        exisitingTask.setDescription(task.getDescription());
        exisitingTask.setDueDate(task.getDueDate());
        exisitingTask.setPriority(task.getPriority());
        exisitingTask.setStatus(task.getStatus());
        return taskRepository.save(exisitingTask);

    }

    @Override
    @Transactional
    public void deleteTask(UUID taskListId, UUID taskId) {
        taskRepository.deleteByTaskListIdAndId(taskListId, taskId);
    }
}
