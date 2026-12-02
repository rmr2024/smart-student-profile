# SmartProfile: Student Profile Manager

A single-page application for viewing and editing a student profile, with a minimal, Apple-inspired interface. A React frontend talks to an Express API that stores the profile as JSON.

## Features

- **Profile card:** name, student ID, contact details, department, year, GPA, skills and biography.
- **Inline editing:** edit any field and save; changes persist on the server.
- **Validation:** required fields and email format are checked, with inline error messages.
- **Feedback:** loading skeletons while data loads and notifications on success or failure.
- **Responsive layout** with animated transitions between views.

## Technology

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, Lucide icon set |
| Backend | Node.js, Express, CORS |
| Storage | JSON file (`backend/data/student.json`) |

## Prerequisites

- Node.js 18 or later, with npm

## Getting started

1. Clone the repository:

   ```bash
   git clone https://github.com/rmr2024/smart-student-profile.git
   cd smart-student-profile
   ```

2. Start the backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

   The API runs at `http://localhost:5000`.

3. In a second terminal, start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. Open `http://localhost:5173`.

## API reference

### `GET /api/student`

Returns the current student profile.

```json
{
  "name": "Aryan Mehta",
  "studentId": "CS2024-0042",
  "email": "aryan.mehta@university.edu",
  "phone": "+91 98765 43210",
  "department": "Computer Science & Engineering",
  "year": "3rd Year",
  "gpa": "9.2 / 10",
  "skills": ["React", "Node.js", "Python", "Machine Learning"],
  "bio": "Passionate about building impactful software.",
  "avatar": ""
}
```

### `PUT /api/student`

Updates the profile. The request body has the same structure as the `GET` response.

```json
{
  "success": true,
  "data": { }
}
```

## Scripts

| Location | Command | Description |
|---|---|---|
| `backend` | `npm start` | Start the server |
| `backend` | `npm run dev` | Start the server with automatic restart (nodemon) |
| `frontend` | `npm run dev` | Start the Vite development server |
| `frontend` | `npm run build` | Build for production |
| `frontend` | `npm run preview` | Preview the production build |

## Project structure

```
backend/
  server.js             Express API
  data/student.json     Profile storage
frontend/src/
  App.jsx               Application shell
  components/
    ProfileCard.jsx     Profile display
    EditForm.jsx        Profile editing form
    StatBadge.jsx       Statistic display
    ui/                 Shared UI components
```

## Design

| Token | Value |
|---|---|
| Background | `#f9f9f9` |
| Surface | `#ffffff` |
| Primary text | `#1a1a1a` |
| Muted text | `#6b6b6b` |
| Border | `#e5e5e5` |
| Corner radius | 16 px |
| Shadow | `0 2px 40px rgba(0,0,0,0.06)` |

Typography uses Plus Jakarta Sans with Geist as a fallback.

## Deployment

The frontend can be deployed to Vercel or Netlify and the backend to Render or Railway. Deployment notes are in [DEPLOYMENT.md](DEPLOYMENT.md).
