# 🚀 Deployment Guide - Grow Wise CMS

## Quick Deploy to Netlify + Render

### Prerequisites
- GitHub account
- Netlify account (free)
- Render account (free)
- MongoDB Atlas account (already set up)

---

## Part 1: Push to GitHub

### Step 1: Initialize Git (if not done)
```bash
git init
git add .
git commit -m "Initial commit - Grow Wise CMS"
```

### Step 2: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `growwise-cms` (or your choice)
3. Make it **Public** or **Private** (your choice)
4. Click "Create repository"

### Step 3: Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/growwise-cms.git
git push -u origin main
```

**Done!** Your code is on GitHub! ✅

---

## Part 2: Deploy Backend to Render

### Step 1: Go to Render
https://render.com

### Step 2: Sign Up/Login
- Use your GitHub account to login

### Step 3: Create New Web Service
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Select `growwise-cms`

### Step 4: Configure Service

**Settings:**
- **Name:** `growwise-api`
- **Region:** Choose closest to you
- **Branch:** `main`
- **Root Directory:** Leave blank
- **Runtime:** `Node`
- **Build Command:** `npm install --legacy-peer-deps`
- **Start Command:** `npm run server`
- **Instance Type:** **Free**

### Step 5: Add Environment Variables

Click **"Environment"** tab and add these:

```
MONGODB_URI=mongodb+srv://kikitha6824_db_user:qFy1vsYhMRfERP4P@cluster0.ylse0o6.mongodb.net/growwise?retryWrites=true&w=majority
PORT=5000
NODE_ENV=production
JWT_SECRET=your-production-jwt-secret-generate-now
CORS_ORIGIN=https://your-site-name.netlify.app
```

**Generate JWT Secret:**
```bash
openssl rand -base64 32
```

Copy the output and paste as JWT_SECRET.

### Step 6: Deploy!
Click **"Create Web Service"**

Wait 2-3 minutes for deployment...

**You'll get a URL like:**
```
https://growwise-api.onrender.com
```

**Test it:**
```
https://growwise-api.onrender.com/api/health
```

Should return: `{"status":"OK",...}`

✅ **Backend is live!**

---

## Part 3: Deploy Frontend to Netlify

### Step 1: Go to Netlify
https://netlify.com

### Step 2: Sign Up/Login
- Use your GitHub account

### Step 3: Add New Site
1. Click **"Add new site"** → **"Import an existing project"**
2. Connect to GitHub
3. Select `growwise-cms` repository

### Step 4: Configure Build

**Build settings:**
- **Base directory:** Leave blank
- **Build command:** `npm run build`
- **Publish directory:** `.next`
- **Functions directory:** Leave blank

### Step 5: Add Environment Variables

Click **"Environment variables"** and add:

```
MONGODB_URI=mongodb+srv://kikitha6824_db_user:qFy1vsYhMRfERP4P@cluster0.ylse0o6.mongodb.net/growwise?retryWrites=true&w=majority
NEXT_PUBLIC_API_URL=https://growwise-api.onrender.com/api
NODE_ENV=production
JWT_SECRET=your-production-jwt-secret-same-as-render
NEXTAUTH_URL=https://your-site-name.netlify.app
NEXTAUTH_SECRET=your-nextauth-secret-generate-with-openssl
```

**Important:** Replace `https://growwise-api.onrender.com` with YOUR Render URL!

### Step 6: Deploy!
Click **"Deploy site"**

Wait 3-5 minutes for build...

**You'll get a URL like:**
```
https://amazing-site-123456.netlify.app
```

✅ **Frontend is live!**

---

## Part 4: Update CORS Settings

### On Render Backend:

Edit `server/index.ts` and update CORS:

```typescript
app.use(cors({
  origin: ['https://your-site-name.netlify.app', 'http://localhost:3000'],
  credentials: true
}));
```

Then commit and push:
```bash
git add .
git commit -m "Update CORS for production"
git push
```

Render will auto-deploy!

---

## Part 5: Test Everything!

### 1. Test Backend Health
```
https://growwise-api.onrender.com/api/health
```
✅ Should return JSON

### 2. Test Frontend
```
https://your-site-name.netlify.app/admin/login
```
✅ Should show login page

### 3. Create Admin Account

Use PowerShell or curl:
```powershell
$body = @{
    name="Admin User"
    email="admin@growwise.com"
    password="admin123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://growwise-api.onrender.com/api/auth/register" `
  -Method POST -Body $body -ContentType "application/json"
```

### 4. Login!
Go to:
```
https://your-site-name.netlify.app/admin/login
```

Login with:
- Email: `admin@growwise.com`
- Password: `admin123`

🎉 **You're live!**

---

## 🎨 Optional: Custom Domain

### On Netlify:
1. Go to **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Enter: `www.yourdomain.com`
4. Follow DNS instructions
5. Free SSL included! ✨

### On Render:
1. Go to your service settings
2. Click **"Custom Domain"**
3. Add your domain
4. Update DNS records
5. Free SSL included!

---

## 🔧 Troubleshooting

### Issue: "Failed to fetch" on Netlify

**Fix:** Check NEXT_PUBLIC_API_URL environment variable
- Must be your Render URL
- Must end with `/api`
- Example: `https://growwise-api.onrender.com/api`

### Issue: Backend won't start on Render

**Check logs:**
1. Go to Render dashboard
2. Click your service
3. View logs

**Common fixes:**
- Make sure `npm run server` works locally
- Check MONGODB_URI is correct
- Verify PORT=5000

### Issue: MongoDB connection failed

**Fix:**
1. Go to MongoDB Atlas
2. Network Access
3. Add IP Address
4. Allow from Anywhere (0.0.0.0/0)
5. Wait 2 minutes

---

## 💰 Cost Breakdown

| Service | Plan | Cost |
|---------|------|------|
| Netlify | Free | $0/month |
| Render | Free | $0/month |
| MongoDB Atlas | M0 | $0/month |
| **TOTAL** | | **$0/month** 🎉 |

---

## ✅ Final Checklist

- [ ] Code pushed to GitHub
- [ ] Backend deployed to Render
- [ ] Frontend deployed to Netlify
- [ ] Environment variables set correctly
- [ ] CORS configured properly
- [ ] MongoDB Atlas allows all IPs
- [ ] Can access /api/health
- [ ] Can create admin account
- [ ] Can login successfully
- [ ] Can create posts
- [ ] Can upload images

---

## 🎉 Share Your Live Link!

Once everything works:
- Share your Netlify URL
- Show off your CMS!
- You're officially deployed! 🚀

---

**Need help?** Check the logs in both services - they tell you exactly what's wrong!

Good luck! 🍀
