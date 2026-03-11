# Grow Wise Legacy - Deployment Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- MongoDB (local or MongoDB Atlas)
- Git

### Local Development

1. **Install dependencies**
```bash
npm install --legacy-peer-deps
```

2. **Set up environment variables**

Create `.env.local` file:
```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/growwise

# Server
PORT=5000
NODE_ENV=development

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-change-this

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-generate-with-openssl-rand-base64-32
```

3. **Run the application**

Option A - Run both servers concurrently:
```bash
npm run dev
```

Option B - Run servers separately:
```bash
# Terminal 1 - Backend API
npm run server

# Terminal 2 - Frontend
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:3000
- Admin Login: http://localhost:3000/admin/login
- Backend API: http://localhost:5000/api

---

## 📦 Production Deployment

### Vercel (Frontend)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy to Vercel**
   - Go to vercel.com
   - Import your GitHub repository
   - Configure project settings:
     - Framework Preset: Next.js
     - Root Directory: ./
     - Build Command: npm run build
     - Output Directory: .next

3. **Set Environment Variables in Vercel**
```
MONGODB_URI=mongodb+srv://...
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-production-secret
```

4. **Deploy**
   - Click Deploy
   - Vercel will build and deploy your application

### Railway/Render (Backend)

1. **Create Railway/Render Account**
   - Go to railway.app or render.com
   - Sign up with GitHub

2. **Create New Project**
   - Select your repository
   - Choose "Express.js" or "Node.js" template

3. **Configure Environment Variables**
```
MONGODB_URI=mongodb+srv://...
PORT=5000
NODE_ENV=production
JWT_SECRET=your-production-jwt-secret
CORS_ORIGIN=https://your-domain.vercel.app
```

4. **Deploy**
   - Railway/Render will automatically detect and deploy
   - You'll get a URL like: https://growwise-api.railway.app

### MongoDB Atlas (Database)

1. **Create Cluster**
   - Go to mongodb.com/cloud/atlas
   - Create free cluster
   - Get connection string

2. **Whitelist IP Addresses**
   - Add Vercel and Railway IPs to whitelist
   - Or allow access from anywhere (0.0.0.0/0) for development

3. **Update Connection String**
   - Replace username and password
   - Add database name: growwise

---

## 🔧 Configuration

### TailwindCSS Customization

Edit `app/globals.css`:
```css
:root {
  --primary: #2A9D8F;
  --secondary: #E63946;
  --accent: #3A86FF;
  --background: #F8F9FA;
}
```

### Adding Categories

Edit homepage sample data or connect to backend API:
```typescript
const categories = [
  { name: "Personal Growth", slug: "personal-growth" },
  { name: "Wealth", slug: "wealth" },
  // Add more...
];
```

### SEO Optimization

Update metadata in `app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: "Grow Wise Legacy - Your Tagline",
  description: "Your meta description",
  keywords: ["blog", "productivity", "growth"],
};
```

---

## 📝 Scripts Reference

```bash
# Development
npm run dev          # Run both frontend & backend
npm run server       # Backend only
npm run dev:frontend # Frontend only (if needed)

# Production
npm run build        # Build Next.js
npm start            # Start production server

# Utilities
npm run lint         # ESLint check
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port in package.json
"dev": "next dev -p 3001"
```

### MongoDB Connection Error
- Check MongoDB is running
- Verify connection string
- Ensure network access is allowed

### Dependency Conflicts
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Build Errors
```bash
# Check TypeScript errors
npx tsc --noEmit

# Check ESLint errors
npm run lint
```

---

## 📊 Performance Optimization

### Image Optimization
- Use Next.js Image component
- Optimize images before upload
- Consider using Cloudinary CDN

### Code Splitting
- Automatic with Next.js
- Lazy load heavy components

### Database Indexing
Already configured in Mongoose models:
```typescript
PostSchema.index({ slug: 1 });
PostSchema.index({ status: 1, publishedAt: -1 });
```

---

## 🔒 Security Best Practices

1. **Environment Variables**
   - Never commit `.env` files
   - Use strong secrets
   - Rotate JWT secrets periodically

2. **Authentication**
   - Use bcrypt for passwords
   - Implement rate limiting
   - Add CSRF protection

3. **API Security**
   - Validate all inputs
   - Sanitize user data
   - Use HTTPS in production

4. **CORS Configuration**
   - Restrict to your domain in production
   - Don't use wildcard (*)

---

## 📈 Monitoring & Analytics

### Recommended Tools
- **Google Analytics**: User tracking
- **Vercel Analytics**: Performance metrics
- **Sentry**: Error tracking
- **LogRocket**: Session replay

### Setting up Google Analytics
```typescript
// app/layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function Layout() {
  return (
    <>
      {/* ... */}
      <GoogleAnalytics gaId="GA_MEASUREMENT_ID" />
    </>
  )
}
```

---

## 🤝 Support

For issues or questions:
- Check README.md
- Review error logs
- Search GitHub issues
- Contact support

---

Made with ❤️ by the Grow Wise Legacy Team
