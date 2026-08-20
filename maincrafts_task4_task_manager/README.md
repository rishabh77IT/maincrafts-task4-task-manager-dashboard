# Maincrafts Full Stack Web Development Internship – Task 4

## Task Manager Dashboard

A responsive frontend-only Task Manager Dashboard built with **HTML, CSS and JavaScript**.

This implementation follows the Task 4 PDF requirements:
- Create/Add tasks
- Read/display tasks
- Update/Edit tasks
- Delete tasks
- Mark tasks as completed
- Save tasks in LocalStorage so they survive page refresh
- Search tasks by name/details
- Filter by All / Pending / Completed
- Responsive dashboard layout using CSS Grid/Flexbox
- User-friendly controls and dynamic task statistics

## Project structure

```text
maincrafts_task4_task_manager/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── dashboard.png
    └── dashboard-mobile.png
```

## How to run

1. Extract the ZIP.
2. Open `index.html` in Chrome or Firefox.
3. Add tasks and test the CRUD controls.
4. Refresh the page to confirm LocalStorage persistence.

No backend, database, npm package, or server is required.

## CRUD controls

- **Add Task:** creates a new task.
- **Edit:** loads an existing task into the form and updates it.
- **Delete:** permanently removes the task.
- **Check button:** toggles completed/pending.
- **Search:** dynamically filters matching task names/details.
- **Filter:** shows all, pending, or completed tasks.
- **Clear completed:** removes all completed tasks.

## Storage

Tasks are stored under the browser LocalStorage key:

`maincrafts_task4_tasks`

## Submission checklist

- [x] HTML file
- [x] CSS file
- [x] JavaScript file
- [x] CRUD functionality
- [x] LocalStorage integration
- [x] Search
- [x] Completed/pending filter
- [x] Responsive layout
- [x] Screenshots
- [x] README with run instructions

## Suggested repository name

`maincrafts-task4-task-manager-dashboard`

> Note: If your environment does not render PNG screenshots, the included SVG previews can be opened directly. The live project is fully functional in Chrome/Firefox.
