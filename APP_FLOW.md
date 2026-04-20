# SmartProfile - Application Flow

## 🎬 User Journey

```
┌─────────────────────────────────────────────────────────────┐
│                     App Loads (App.jsx)                     │
│                                                             │
│  useEffect() → GET /api/student                            │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
         ┌────────────────────────┐
         │  Loading State         │
         │  (Skeleton UI)         │
         │  • Avatar skeleton     │
         │  • Text skeletons      │
         │  • Card skeleton       │
         └────────────┬───────────┘
                      │
                      ▼
         ┌────────────────────────┐
         │  Data Received         │
         │  setStudent(data)      │
         └────────────┬───────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                   ProfileCard Component                      │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              [Avatar with Ring]                       │  │
│  │                                                       │  │
│  │            Aryan Mehta (48px bold)                   │  │
│  │            CS2024-0042 (monospace)                   │  │
│  ├───────────────────────────────────────────────────────┤  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │  │
│  │  │   Dept   │  │   Year   │  │   GPA    │          │  │
│  │  │ Computer │  │ 3rd Year │  │ 9.2/10   │          │  │
│  │  └──────────┘  └──────────┘  └──────────┘          │  │
│  ├───────────────────────────────────────────────────────┤  │
│  │  Contact:                                            │  │
│  │  aryan.mehta@university.edu                         │  │
│  │  +91 98765 43210                                    │  │
│  ├───────────────────────────────────────────────────────┤  │
│  │  Skills:                                             │  │
│  │  [React] [Node.js] [Python] [ML]  ← hover lifts    │  │
│  ├───────────────────────────────────────────────────────┤  │
│  │  Bio:                                                │  │
│  │  "Passionate about building impactful software..."  │  │
│  ├───────────────────────────────────────────────────────┤  │
│  │         [✏️ Edit Profile] ← black button            │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                      │
                      │ User clicks "Edit Profile"
                      │ setIsEditing(true)
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    EditForm Component                        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Edit Profile                              [X]        │  │
│  ├───────────────────────────────────────────────────────┤  │
│  │  Full Name *                                         │  │
│  │  [Aryan Mehta                            ]          │  │
│  │                                                       │  │
│  │  Email *                                             │  │
│  │  [aryan.mehta@university.edu             ]          │  │
│  │                                                       │  │
│  │  Phone                                               │  │
│  │  [+91 98765 43210                        ]          │  │
│  │                                                       │  │
│  │  Department                                          │  │
│  │  [Computer Science & Engineering         ]          │  │
│  │                                                       │  │
│  │  Year              GPA                               │  │
│  │  [3rd Year]        [9.2 / 10]                       │  │
│  │                                                       │  │
│  │  Skills (comma-separated)                           │  │
│  │  [React, Node.js, Python, Machine Learning]        │  │
│  │                                                       │  │
│  │  Bio                                                 │  │
│  │  [Passionate about building impactful    ]          │  │
│  │  [software. Research intern at AI Lab.   ]          │  │
│  │                                                       │  │
│  │  [💾 Save Changes]  [Cancel]                        │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                      │
                      │ User clicks "Save Changes"
                      │ validate() → PUT /api/student
                      ▼
         ┌────────────────────────┐
         │  Saving State          │
         │  Button shows:         │
         │  [⏳ Saving...]        │
         └────────────┬───────────┘
                      │
                      ▼
         ┌────────────────────────┐
         │  Backend Updates       │
         │  student.json          │
         └────────────┬───────────┘
                      │
                      ▼
         ┌────────────────────────┐
         │  Success Response      │
         │  fetchStudent()        │
         │  setIsEditing(false)   │
         └────────────┬───────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│              ProfileCard (Updated Data)                      │
│                                                             │
│  + Toast Notification appears:                              │
│    ┌──────────────────────────────────┐                    │
│    │ ✓ Profile updated successfully   │                    │
│    └──────────────────────────────────┘                    │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Animation Timeline

```
0.0s  → App mounts
0.0s  → Skeleton appears (pulse animation)
0.3s  → Data fetched
0.3s  → ProfileCard fades in (opacity 0→1, y: 20→0)
0.35s → Skill badges animate in (staggered 0.05s each)

[User clicks Edit]

0.0s  → EditForm slides in (x: 100→0)
0.3s  → Form fully visible

[User clicks Save]

0.0s  → Button shows loading spinner
0.5s  → Backend responds
0.5s  → ProfileCard fades in
0.5s  → Toast slides up from bottom
3.5s  → Toast fades out
```

## 🎯 Component Hierarchy

```
App.jsx
├── ProfileCard.jsx (when !isEditing)
│   ├── Card
│   │   ├── CardHeader
│   │   │   ├── Avatar
│   │   │   │   ├── AvatarImage
│   │   │   │   └── AvatarFallback
│   │   │   └── Badge (Student ID)
│   │   └── CardContent
│   │       ├── StatBadge × 3
│   │       ├── Separator
│   │       ├── Contact Info
│   │       ├── Skills (Badge × n)
│   │       ├── Bio
│   │       ├── Separator
│   │       └── Button (Edit)
│
└── EditForm.jsx (when isEditing)
    └── Card
        ├── CardHeader
        │   └── Close Button
        └── CardContent
            └── Form
                ├── Input × 6
                ├── Textarea × 1
                └── Button × 2
```

## 🔄 State Management

```javascript
// App.jsx state
const [student, setStudent] = useState(null)
const [isEditing, setIsEditing] = useState(false)
const [loading, setLoading] = useState(true)
const [toast, setToast] = useState(null)

// EditForm.jsx state
const [formData, setFormData] = useState({...student})
const [loading, setLoading] = useState(false)
const [errors, setErrors] = useState({})
```

## 🌐 API Flow

```
Frontend                    Backend                   Storage
   │                           │                         │
   │  GET /api/student         │                         │
   ├──────────────────────────>│                         │
   │                           │  fs.readFile()          │
   │                           ├────────────────────────>│
   │                           │  student.json           │
   │                           │<────────────────────────┤
   │  { student data }         │                         │
   │<──────────────────────────┤                         │
   │                           │                         │
   │  PUT /api/student         │                         │
   │  { updated data }         │                         │
   ├──────────────────────────>│                         │
   │                           │  fs.writeFile()         │
   │                           ├────────────────────────>│
   │                           │  student.json updated   │
   │                           │<────────────────────────┤
   │  { success: true }        │                         │
   │<──────────────────────────┤                         │
   │                           │                         │
```

## 🎨 Design Tokens

```css
/* Spacing Scale */
--space-1: 0.25rem  /* 4px */
--space-2: 0.5rem   /* 8px */
--space-3: 0.75rem  /* 12px */
--space-4: 1rem     /* 16px */
--space-6: 1.5rem   /* 24px */
--space-8: 2rem     /* 32px */

/* Typography Scale */
--text-xs: 0.75rem   /* 12px */
--text-sm: 0.875rem  /* 14px */
--text-base: 1rem    /* 16px */
--text-lg: 1.125rem  /* 18px */
--text-xl: 1.25rem   /* 20px */
--text-2xl: 1.5rem   /* 24px */
--text-4xl: 2.25rem  /* 36px */

/* Border Radius */
--radius-sm: 8px
--radius-md: 12px
--radius-lg: 16px
--radius-full: 9999px

/* Shadows */
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05)
--shadow-md: 0 2px 40px rgba(0,0,0,0.06)
--shadow-lg: 0 10px 60px rgba(0,0,0,0.1)
```

## 🚀 Performance Optimizations

- ✅ Minimal re-renders with proper state management
- ✅ Lazy loading ready (code splitting possible)
- ✅ Optimized animations (GPU-accelerated transforms)
- ✅ Debounced form validation (can be added)
- ✅ Efficient file-based storage (no database overhead)
- ✅ Small bundle size (Vite optimization)

---

**Every pixel intentional. Every interaction smooth. Apple-level polish.** ✨
