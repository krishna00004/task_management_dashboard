# TaskFlow – Task Management Dashboard

A modern, responsive Kanban-style task management dashboard inspired by Trello and Jira. Built with React, Vite and Tailwind CSS as a frontend-only project. All data is stored in the browser's localStorage, so no backend is needed.

> **Live demo:** _add your deployed link here_
> **Demo login:** `demo@taskflow.com` / `demo123`

## Screenshots

_Add screenshots to a `screenshots/` folder and link them here:_

| Dashboard | Kanban Board | Dark Mode |
| --- | --- | --- |
| ![Dashboard](screenshots/dashboard.png) | ![Board](screenshots/board.png) | ![Dark](screenshots/dark.png) |

## Features

- **Kanban board** with four columns (To Do, In Progress, In Review, Completed) and real drag-and-drop using `@dnd-kit`
- **Full task CRUD:** create, edit, view and delete tasks through a reusable modal with form validation
- **Task details:** title, description, priority, due date, assignee, project and tags
- **Search and filters:** search by title, filter by priority, status, due date and assignee, and sort by newest or oldest. All filters work together.
- **Dashboard overview:** stat cards, completion chart, upcoming deadlines, project progress and a recent activity feed
- **Extra pages:** Projects, Calendar (monthly view), Team and Settings
- **Mock authentication** with protected routes and logout
- **Light and dark theme**, remembered across sessions
- **Responsive layout:** collapsible sidebar on desktop, slide-out drawer on mobile, and a horizontally scrollable board on small screens
- **Persistent data:** tasks, user, theme and activity survive a page refresh

## Tech Stack

| Purpose | Technology |
| --- | --- |
| UI library | React 18 (JavaScript ES6+) |
| Build tool | Vite |
| Styling | Tailwind CSS 3 |
| Routing | React Router DOM v6 |
| Icons | Lucide React |
| Drag and drop | @dnd-kit/core |
| Storage | Browser localStorage |

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/taskflow.git
cd taskflow

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Other scripts

```bash
npm run build     # create a production build in /dist
npm run preview   # preview the production build locally
```

## Demo Credentials

| Field | Value |
| --- | --- |
| Email | `demo@taskflow.com` |
| Password | `demo123` |

Authentication is mocked: only the demo account works, and the login state is saved in localStorage.

## Project Structure

```
src/
├── components/
│   ├── common/        Avatar, FilterDropdown, Modal, PriorityBadge, ProtectedRoute, SearchBar
│   ├── dashboard/     ActivityFeed, StatCard
│   ├── layout/        Layout, Navbar, Sidebar
│   └── tasks/         TaskBoard, TaskColumn, TaskCard, TaskModal
├── pages/             Login, Dashboard, Tasks, Projects, Calendar, Team, Settings
├── context/           AppContext.jsx – global state (tasks, auth, theme, filters)
├── hooks/             useFilteredTasks.js
├── utils/             helpers.js – dates, filtering and sorting logic
├── data/              seed.js – demo tasks, team members and projects
├── App.jsx            Routes
├── main.jsx           App entry point
└── index.css          Tailwind setup and shared component classes
```

## How It Works

- **State management:** `AppContext` holds all tasks, the logged-in user, theme, filters, activity log and modal state. Components read it with the `useApp()` hook.
- **Persistence:** `useEffect` hooks save tasks, user, theme and activity to localStorage on every change. They are read back on startup, with a safe fallback if the stored data is missing or corrupted.
- **Drag and drop:** each card is a draggable item and each column is a droppable area. Dropping a card on a column updates its `status`. The mouse needs a small movement before a drag starts, and touch needs a short press, so clicking and scrolling still work.
- **Filtering:** `applyFilters()` in `utils/helpers.js` applies search, priority, status, due date and assignee together, then sorts the result.
- **Route protection:** `ProtectedRoute` redirects to `/login` when no user is stored.
- **Dark mode:** a `dark` class is toggled on `<html>`, and Tailwind's `darkMode: 'class'` handles the rest.

## Responsive Breakpoints

| Device | Width | Behaviour |
| --- | --- | --- |
| Mobile | 320–767px | Sidebar becomes a drawer, board scrolls horizontally, modals slide up from the bottom |
| Tablet | 768–1023px | Two-column grids, filters wrap neatly |
| Desktop | 1024px+ | Persistent collapsible sidebar, four-column board fills the width |

## Resetting Data

Go to **Settings → Reset demo data** to restore the original sample tasks. To clear everything, remove the `tf_*` keys in your browser's localStorage.

## Known Limitations

- Frontend-only: there is no backend, so data lives in one browser and is not shared between users.
- Drag-and-drop moves cards between columns but does not reorder cards within a column.
- Login accepts only the demo account.

## Future Improvements

- Reordering cards within a column
- Project filter on the board
- Real backend and authentication (Node/Express or Firebase)
- Comments and file attachments on tasks
- Unit tests with Vitest and React Testing Library

## Deployment

The project deploys easily to Vercel or Netlify:

1. Push the repository to GitHub.
2. Import it on [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
3. Build command: `npm run build`, output directory: `dist`.
4. Because the app uses client-side routing, add a rewrite so every path serves `index.html`. Vercel handles this automatically for Vite projects. On Netlify, add a `public/_redirects` file containing `/* /index.html 200`.

## Author

**Krishna Sharma**
