# 🚀 Quick Authentication Setup

## 5-Minute Setup Guide

### Step 1: Start Services

```bash
# Terminal 1 - MongoDB (Windows)
net start MongoDB

# Terminal 2 - Backend
npm run server

# Terminal 3 - Frontend  
npm run dev
```

### Step 2: Create Admin Account

**PowerShell:**
```powershell
$body = @{name="Admin";email="admin@growwise.com";password="admin123"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -Body $body -ContentType "application/json"
```

**Git Bash:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@growwise.com","password":"admin123"}'
```

### Step 3: Login

📍 **URL:** http://localhost:3000/admin/login

🔑 **Credentials:**
- Email: `admin@growwise.com`
- Password: `admin123`

---

## ✅ Verify It Works

After login, you should see:
- ✅ Dashboard with analytics
- ✅ Profile avatar in top right
- ✅ No console errors
- ✅ Can access all admin pages

---

## 🐛 Common Issues

### "AuthProvider" Error
**Fix:** Already solved! Provider is now global in `app/layout.tsx`

### Cannot Connect to API
**Fix:** Make sure backend is running on port 5000

### MongoDB Connection Error
**Fix:** `net start MongoDB` (Windows) or check MongoDB service

---

## 🎯 What Was Fixed

✅ Global AuthProvider in root layout  
✅ ProtectedRoute wrapper for all admin pages  
✅ Better token validation and persistence  
✅ Smooth loading states  
✅ No more auth context errors  

---

## 📖 Full Documentation

- `AUTH_SETUP_GUIDE.md` - Complete guide
- `AUTH_REFACTORING_SUMMARY.md` - Technical details

---

**Status:** ✅ Ready to Use!
