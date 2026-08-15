package com.anasqadri_dev.task_tracker.mappers;

import com.anasqadri_dev.task_tracker.domain.dto.TaskListDto;
import com.anasqadri_dev.task_tracker.domain.entities.TaskList;

public interface TaskListMapper {
    TaskList fromDto(TaskListDto taskListDto);
    TaskListDto toDto(TaskList taskList);
}
