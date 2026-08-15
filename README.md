# task-tracker

> Full-stack task tracker built with Spring Boot, React, TypeScript, PostgreSQL, and Docker.

## Demo

[▶ Watch Demo on LinkedIn](YOUR_LINKEDIN_POST_LINK)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 25 |
| Backend Framework | Spring Boot 4.1.0 |
| API | Spring MVC REST |
| Persistence | Spring Data JPA / Hibernate |
| Database | PostgreSQL |
| Testing | JUnit 5, Spring Boot Test, H2 |
| Frontend | React 18 + TypeScript |
| Frontend Build Tool | Vite |
| Routing | React Router |
| HTTP Client | Axios |
| UI | NextUI + Tailwind CSS |
| Icons / Animation | Lucide React + Framer Motion |
| Containerization | Docker / Docker Compose |
| Build Tools | Maven / npm |

---

## Features

- Create, view, update, and delete task lists.
- Create, view, update, and delete tasks inside a task list.
- Assign `HIGH`, `MEDIUM`, or `LOW` priority to tasks.
- Track task status using `OPEN` and `CLOSED`.
- Add optional task descriptions and due dates.
- Display task counts and completion progress for task lists.
- Toggle task completion directly from the task table.
- REST API backed by Spring Boot.
- PostgreSQL persistence through Spring Data JPA.
- Global handling of `IllegalArgumentException` responses.
- Client-side state management with React Context and `useReducer`.
- Development proxy from the Vite frontend `/api` path to the Spring Boot backend.
- Docker configuration for the frontend and PostgreSQL database.

---

## Architecture

The application is split into a React/TypeScript frontend and a Spring Boot backend.

```text
┌──────────────────────────────┐
│ React + TypeScript + Vite    │
│                              │
│ React Router                 │
│ AppProvider / useReducer     │
│ Axios                        │
│ NextUI + Tailwind CSS        │
└──────────────┬───────────────┘
               │ /api
               ▼
┌──────────────────────────────┐
│ Spring Boot REST API         │
│                              │
│ Controllers                  │
│      ↓                       │
│ Services                     │
│      ↓                       │
│ Repositories                 │
│      ↓                       │
│ JPA Entities / Mappers       │
└──────────────┬───────────────┘
               │ JDBC
               ▼
┌──────────────────────────────┐
│ PostgreSQL                   │
│                              │
│ task_lists                   │
│ tasks                        │
└──────────────────────────────┘
```

The backend uses separate DTO, mapper, service, repository, and controller layers. `Task` entities belong to a `TaskList`, while the frontend maintains task-list state separately from task collections.

---

## Project Structure

```text
task-tracker/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/anasqadri_dev/task_tracker/
│   │   │   │   ├── controllers/
│   │   │   │   ├── domain/
│   │   │   │   │   ├── dto/
│   │   │   │   │   └── entities/
│   │   │   │   ├── mappers/
│   │   │   │   ├── repositories/
│   │   │   │   └── services/
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   │       ├── java/
│   │       └── resources/
│   ├── docker-compose.yml
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── domain/
│   │   ├── App.css
│   │   ├── App.tsx
│   │   ├── AppProvider.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
└── pom.xml
```

---

## Prerequisites

- Java 25
- Docker and Docker Compose for the PostgreSQL container
- Node.js 22 or a compatible Node.js version for the frontend
- npm

The backend includes Maven Wrapper scripts, so a separate Maven installation is not required for normal backend execution.

---

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/anasqadri-dev/task-tracker.git
cd task-tracker
```

### 2. Start PostgreSQL

From the backend directory:

```bash
cd backend
docker compose up -d
```

The supplied Docker Compose configuration exposes PostgreSQL on port `5432` and creates a database named `task_tracker`.

### 3. Configure the backend

The backend currently reads PostgreSQL configuration from:

```text
backend/src/main/resources/application.properties
```

Before publishing or deploying the project, replace hardcoded credentials with environment variables or another secret-management mechanism.

The expected database settings are:

```text
Host: localhost
Port: 5432
Database: task_tracker
Username: postgres
Password: YOUR_DATABASE_PASSWORD
```

### 4. Run the backend

Linux/macOS:

```bash
cd backend
./mvnw spring-boot:run
```

Windows:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The Spring Boot API is configured for the default HTTP port `8080`.

### 5. Run the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server uses port `5173`.

The Vite configuration proxies `/api` requests to:

```text
http://localhost:8080
```

and removes the `/api` prefix before forwarding the request.

Open the frontend using the local URL printed by Vite.

---

## Database

The backend uses PostgreSQL in normal development.

The supplied backend Docker Compose configuration creates:

```text
Database: task_tracker
User: postgres
Port: 5432
```

JPA is configured with:

```properties
spring.jpa.hibernate.ddl-auto=update
```

This allows Hibernate to update the database schema from the mapped entities during development.

For tests, the project uses an in-memory H2 database with `create-drop`.

---

## API Routes

### Task Lists

| Method | URL | Description |
|---|---|---|
| GET | `/task-lists` | Get all task lists |
| POST | `/task-lists` | Create a task list |
| GET | `/task-lists/{task_list_id}` | Get a task list |
| PUT | `/task-lists/{task_list_id}` | Update a task list |
| DELETE | `/task-lists/{task_list_id}` | Delete a task list |

### Tasks

| Method | URL | Description |
|---|---|---|
| GET | `/task-lists/{task_list_id}/tasks` | Get tasks in a task list |
| POST | `/task-lists/{task_list_id}/tasks` | Create a task |
| GET | `/task-lists/{task_list_id}/tasks/{task_id}` | Get a task |
| PUT | `/task-lists/{task_list_id}/tasks/{task_id}` | Update a task |
| DELETE | `/task-lists/{task_list_id}/tasks/{task_id}` | Delete a task |

From the frontend, these endpoints are accessed through the `/api` prefix during Vite development.

---

## How It Works

### Task List Flow

A task list request enters `TaskListController`, which delegates to `TaskListService`.

The service validates creation and update operations before using `TaskListRepository` for persistence.

Responses are converted from JPA entities to `TaskListDto` objects through `TaskListMapper`.

### Task Flow

Tasks are nested under a task list.

When a task is created, `TaskServiceImpl`:

1. Validates that the task does not already have an ID.
2. Validates that a title is present.
3. Defaults priority to `MEDIUM` when none is supplied.
4. Sets the initial status to `OPEN`.
5. Verifies that the parent task list exists.
6. Associates the task with that task list.
7. Persists it through `TaskRepository`.

Task updates require the requested task ID and DTO ID to match, and both priority and status must be present.

### DTO Mapping

The backend uses Java records for `TaskDto`, `TaskListDto`, and `ErrorResponse`.

Mapper classes convert between DTOs and JPA entities rather than exposing entity objects directly as the API contract.

### Task Progress

`TaskListMapperImpl` calculates task-list progress from the number of `CLOSED` tasks divided by the total number of tasks.

The frontend independently calculates the displayed progress for the currently selected task list from its local task state.

### Frontend State

`AppProvider` uses React Context with `useReducer`.

Task lists are stored in:

```text
state.taskLists
```

Tasks are stored by task-list ID:

```text
state.tasks[taskListId]
```

Axios API operations dispatch reducer actions such as:

```text
FETCH_TASKLISTS
CREATE_TASKLIST
UPDATE_TASKLIST
DELETE_TASKLIST
FETCH_TASKS
CREATE_TASK
UPDATE_TASK
DELETE_TASK
```

This keeps API operations and UI state updates connected through a single application state layer.

---

## Testing

The backend contains a Spring Boot context-loading test:

```text
backend/src/test/java/com/anasqadri_dev/task_tracker/TaskTrackerApplicationTests.java
```

The test profile uses an in-memory H2 database:

```text
backend/src/test/resources/application.properties
```

The supplied test currently verifies that the Spring application context loads successfully.

---

## Known Issues

- `backend/src/main/resources/application.properties` currently contains a hardcoded PostgreSQL password. This must be replaced before publishing the repository publicly.
- `backend/docker-compose.yml` also contains the same plaintext PostgreSQL password. This should be moved to environment-based configuration before production use.
- `TaskListMapperImpl.calculateTaskListProgress()` divides the number of closed tasks by the total number of tasks without an explicit empty-list guard. An empty task list can therefore produce an undefined `Double` result.
- `frontend/package.json` imports `rimraf` in the `clean` script, but `rimraf` is not listed as a direct dependency.
- The frontend development proxy is configured in Vite. A production deployment serving the frontend separately will require an equivalent reverse proxy or API base URL configuration.

---

## Future Improvements

- Replace hardcoded database credentials with environment variables.
- Add request validation using Bean Validation annotations.
- Add authentication and authorization.
- Add centralized handling for more HTTP error cases.
- Add unit and integration tests for task-list and task operations.
- Add confirmation handling for destructive delete actions.
- Add a production API configuration instead of relying only on the Vite development proxy.
- Add pagination or filtering if task lists become large.
- Improve empty task-list progress handling.
- Add CI checks for backend tests and frontend lint/build operations.

---

## License

MIT