# SmartProfile - Student Profile Manager

A premium, Apple-inspired student profile management application with a sleek, modern UI.

## 🎨 Features

- **Apple-Inspired Design**: Clean whites, deep charcoal typography, generous whitespace
- **Smooth Animations**: Framer Motion powered transitions and interactions
- **Real-time Updates**: Instant profile editing with persistent storage
- **Responsive UI**: Beautiful on all screen sizes
- **Loading States**: Skeleton loaders for optimal UX

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation & Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd smart-student-profile
```

2. **Backend Setup**
```bash
cd backend
npm install
npm run dev
```
Backend runs on `http://localhost:5000`

3. **Frontend Setup** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

4. **Open your browser**
Navigate to `http://localhost:5173`

## 📁 Project Structure

```
smart-student-profile/
├── backend/
│   ├── server.js              # Express API server
│   ├── data/student.json      # Student data storage
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProfileCard.jsx    # Profile display component
│   │   │   ├── EditForm.jsx       # Profile editing form
│   │   │   ├── StatBadge.jsx      # Stat display component
│   │   │   └── ui/                # UI component library
│   │   ├── App.jsx                # Main app component
│   │   ├── main.jsx               # React entry point
│   │   └── index.css              # Global styles
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🔌 API Endpoints

### GET `/api/student`
Fetch current student profile data

**Response:**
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
  "bio": "Passionate about building impactful software. Research intern at AI Lab.",
  "avatar": ""
}
```

### PUT `/api/student`
Update student profile data

**Request Body:** Same structure as GET response

**Response:**
```json
{
  "success": true,
  "data": { /* updated student object */ }
}
```

## 🎨 Design System

### Colors
- Background: `#f9f9f9`
- Surface: `#ffffff`
- Text Primary: `#1a1a1a`
- Text Muted: `#6b6b6b`
- Accent: `#000000`
- Border: `#e5e5e5`

### Typography
- Font: Plus Jakarta Sans / Geist
- Smooth antialiasing for crisp text rendering

### Components
- Rounded corners: 16px
- Subtle shadows: `0 2px 40px rgba(0,0,0,0.06)`
- Smooth transitions: 0.2s ease

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- File-based JSON storage
- CORS enabled

### Frontend
- React 18
- Vite (build tool)
- Framer Motion (animations)
- Tailwind CSS (utility classes)
- Lucide React (icons)
- Custom UI component library

## 📝 Usage

1. **View Profile**: See student information in a beautiful card layout
2. **Edit Profile**: Click "Edit Profile" to modify any field
3. **Save Changes**: Updates persist to `backend/data/student.json`
4. **Validation**: Email format and required fields are validated
5. **Toast Notifications**: Success/error feedback for all actions

## 🎯 Key Features

- **Single-page application** with smooth view transitions
- **Form validation** with inline error messages
- **Loading states** with skeleton placeholders
- **Hover effects** on interactive elements
- **Responsive design** that works on all devices
- **Toast notifications** for user feedback

## 📦 Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Frontend
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🚢 Deployment

The application is ready for deployment on platforms like:
- **Vercel** (recommended for frontend)
- **Railway** / **Render** (for backend)
- **Netlify** (frontend alternative)

## 📄 License

MIT

## 👨‍💻 Author

Built with ❤️ using React, Node.js, and modern web technologies.
