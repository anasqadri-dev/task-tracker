package com.anasqadri_dev.task_tracker.mappers;

import com.anasqadri_dev.task_tracker.domain.dto.TaskDto;
import com.anasqadri_dev.task_tracker.domain.entities.Task;

public interface TaskMapper {

    Task fromDto(TaskDto taskDto);
    TaskDto toDto(Task task);
}
