package com.anasqadri_dev.task_tracker.domain.dto;

public record ErrorResponse(
        int status,
        String message,
        String details
) {
}
