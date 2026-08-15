package com.anasqadri_dev.task_tracker.services.impl;

import com.anasqadri_dev.task_tracker.domain.entities.TaskList;
import com.anasqadri_dev.task_tracker.repositories.TaskListRepository;
import com.anasqadri_dev.task_tracker.services.TaskListService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TaskListServiceImpl implements TaskListService {

    private final TaskListRepository taskListRepository;

    @Override
    public List<TaskList> listTaskLists() {
        return taskListRepository.findAll();
    }

    @Override
    public TaskList createTaskList(TaskList taskList) {
        if(taskList.getId()!=null) throw new IllegalArgumentException("Task List already has an ID!");
        if(taskList.getTitle()==null||taskList.getTitle().isBlank())
            throw new IllegalArgumentException("Task list must be present!");
        return taskListRepository.save(new TaskList(
                null,
                taskList.getTitle(),
                taskList.getDescription(),
                null,
                null,
                null
        ));
    }

    @Override
    public Optional<TaskList> getTaskList(UUID id) {
        return taskListRepository.findById(id);
    }

    @Override
    @Transactional
    public TaskList updateTaskList(UUID taskListId, TaskList taskList) {
        if(taskList.getId()==null) {
            throw new IllegalArgumentException("Task List must have an ID!");
        }
        if (!Objects.equals(taskList.getId(), taskListId)){
            throw new IllegalArgumentException("Attempted to change the task list ID, it is not permitted...!!!");
        }
        TaskList existingTaskList = taskListRepository
                .findById(taskListId)
                .orElseThrow(() -> new IllegalArgumentException("Task List not found"));
        existingTaskList.setTitle(taskList.getTitle());
        existingTaskList.setDescription(taskList.getDescription());
        return taskListRepository.save(existingTaskList);
    }

    @Override
    public void deleteTaskList(UUID taskListId) {
        taskListRepository.deleteById(taskListId);
    }
}
