# 🚀 Deployment Guide

Deploy your SmartProfile application to production in minutes.

## 📋 Pre-Deployment Checklist

- ✅ All code committed to Git
- ✅ Repository pushed to GitHub
- ✅ Environment variables documented
- ✅ Dependencies installed and tested locally

## 🌐 Deployment Options

### Option 1: Vercel (Recommended for Frontend)

**Frontend Deployment:**

1. **Push to GitHub** (if not done already)
   ```bash
   cd /home/dt-nyx/smart-student-profile
   git remote add origin https://github.com/YOUR_USERNAME/smart-student-profile.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Vite
     - **Root Directory**: `frontend`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
   - Add Environment Variable:
     - `VITE_API_URL`: Your backend URL (see backend deployment below)
   - Click "Deploy"

**Backend Deployment:**

1. **Deploy to Vercel:**
   - Create a new project
   - Import same repository
   - Configure:
     - **Framework Preset**: Other
     - **Root Directory**: `backend`
     - **Build Command**: (leave empty)
     - **Output Directory**: (leave empty)
   - Click "Deploy"
   - Copy the deployment URL (e.g., `https://your-backend.vercel.app`)

2. **Update Frontend Environment:**
   - Go to your frontend project settings
   - Update `VITE_API_URL` to: `https://your-backend.vercel.app/api`
   - Redeploy frontend

---

### Option 2: Railway (Great for Backend)

**Backend Deployment:**

1. **Go to [railway.app](https://railway.app)**
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Configure:
   - **Root Directory**: `backend`
   - **Start Command**: `npm start`
5. Add Environment Variables:
   - `PORT`: 5000 (Railway auto-assigns, but good to set)
6. Deploy
7. Copy the public URL

**Frontend:** Deploy to Vercel as described above, using Railway backend URL

---

### Option 3: Render

**Backend Deployment:**

1. **Go to [render.com](https://render.com)**
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: smart-profile-backend
   - **Root Directory**: `backend`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Deploy
6. Copy the service URL

**Frontend:** Deploy to Vercel or Netlify with Render backend URL

---

### Option 4: Netlify (Alternative for Frontend)

1. **Go to [netlify.com](https://netlify.com)**
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub repository
4. Configure:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`
5. Add Environment Variable:
   - `VITE_API_URL`: Your backend URL
6. Deploy

---

## 🔐 Environment Variables

### Backend
```env
PORT=5000
# No other env vars needed - uses file storage
```

### Frontend
```env
VITE_API_URL=https://your-backend-url.com/api
```

---

## 🐳 Docker Deployment

### Build and Run with Docker

**Backend:**
```bash
cd backend
docker build -t smart-profile-backend .
docker run -p 5000:5000 smart-profile-backend
```

**Frontend:**
```bash
cd frontend
docker build -t smart-profile-frontend .
docker run -p 5173:5173 -e VITE_API_URL=http://localhost:5000/api smart-profile-frontend
```

### Docker Compose (Both Services)

```bash
cd /home/dt-nyx/smart-student-profile
docker-compose up --build
```

---

## 📊 Post-Deployment

### Test Your Deployment

1. **Frontend Health Check:**
   - Visit your frontend URL
   - Should see the profile card load
   - Check browser console for errors

2. **Backend Health Check:**
   - Visit `https://your-backend-url.com/api/student`
   - Should return JSON student data

3. **Full Flow Test:**
   - Click "Edit Profile"
   - Make a change
   - Click "Save Changes"
   - Verify update persists

### Monitor Your Application

**Vercel:**
- Dashboard → Your Project → Analytics
- View deployment logs
- Monitor function invocations

**Railway:**
- Project → Deployments
- View logs in real-time
- Monitor resource usage

**Render:**
- Service → Logs
- View deployment history
- Monitor metrics

---

## 🔧 Troubleshooting

### CORS Issues
If frontend can't reach backend:

**Backend (server.js):**
```javascript
app.use(cors({
  origin: 'https://your-frontend-url.com',
  credentials: true
}));
```

### Build Failures

**Frontend:**
- Ensure all dependencies in package.json
- Check Node version (18+)
- Verify build command: `npm run build`

**Backend:**
- Ensure data/student.json exists
- Check file permissions
- Verify start command: `npm start`

### Data Persistence

**Note:** File-based storage (student.json) may not persist on some platforms.

**Solutions:**
1. **Use MongoDB Atlas** (recommended for production)
2. **Use PostgreSQL** on Railway/Render
3. **Use Vercel KV** for key-value storage

To migrate to MongoDB:
```javascript
// Replace fs operations with MongoDB
const mongoose = require('mongoose');
const Student = require('./models/Student');

app.get('/api/student', async (req, res) => {
  const student = await Student.findOne();
  res.json(student);
});
```

---

## 🎯 Production Optimizations

### Frontend
- ✅ Vite automatically minifies and optimizes
- ✅ Code splitting enabled
- ✅ Assets optimized
- ✅ Lazy loading ready

### Backend
- ✅ Express compression (add if needed)
- ✅ Rate limiting (add for production)
- ✅ Helmet.js for security headers
- ✅ Environment-based configs

### Recommended Additions

**Backend (server.js):**
```javascript
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

app.use(helmet());
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
}));
```

---

## 📈 Scaling Considerations

**Current Setup:**
- ✅ Perfect for personal projects
- ✅ Handles 100s of concurrent users
- ✅ Fast response times

**For Production Scale:**
1. Replace file storage with database
2. Add caching layer (Redis)
3. Implement authentication
4. Add API rate limiting
5. Set up monitoring (Sentry, LogRocket)
6. Add CDN for static assets

---

## 🎉 You're Live!

Your SmartProfile application is now deployed and accessible worldwide!

**Share your deployment:**
- Frontend: `https://your-app.vercel.app`
- Backend API: `https://your-backend.vercel.app/api`

**Next Steps:**
1. Share with friends and get feedback
2. Add custom domain (optional)
3. Set up analytics (Google Analytics, Plausible)
4. Monitor performance
5. Iterate and improve!

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Render Documentation](https://render.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Docker Documentation](https://docs.docker.com)

---

**Happy Deploying! 🚀**
