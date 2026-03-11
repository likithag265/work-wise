# 🔧 Fix "Failed to Fetch" Error

## 🐛 Problem
Frontend cannot connect to backend API at `http://localhost:5000/api`

## ✅ Quick Fixes

### Solution 1: Start Backend Server (Most Common)

**The backend Express server needs to be running!**

```bash
# Open a NEW terminal and run:
npm run server
```

You should see:
```
🚀 Server running on port 5000
📍 API available at http://localhost:5000/api
✅ MongoDB connected successfully
```

**Then restart frontend:**
```bash
# In another terminal
npm run dev
```

---

### Solution 2: Check MongoDB is Running

Backend needs MongoDB to start:

**Windows:**
```bash
net start MongoDB
```

**If MongoDB not installed:**
1. Download from: https://www.mongodb.com/try/download/community
2. Install and start the service
3. Then run `npm run server`

---

### Solution 3: Verify API is Accessible

**Test the health endpoint:**

Open browser and go to:
```
http://localhost:5000/api/health
```

**Expected response:**
```json
{
  "status": "OK",
  "message": "Grow Wise Legacy API is running",
  "timestamp": "2026-03-11T..."
}
```

**If page doesn't load:**
- ❌ Backend is NOT running
- ❌ Wrong port
- ❌ Firewall blocking

---

### Solution 4: Check Environment Variables

Make sure `.env.local` has correct API URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**After changing .env.local:**
```bash
# Restart frontend
Ctrl+C
npm run dev
```

---

## 🔍 Debug Steps

### Step 1: Check Both Servers Running

You need **TWO terminals**:

**Terminal 1 - Frontend (Next.js):**
```bash
npm run dev
```
Should show:
```
✓ Ready in XXXXms
○ Local: http://localhost:3000
```

**Terminal 2 - Backend (Express):**
```bash
npm run server
```
Should show:
```
🚀 Server running on port 5000
📍 API available at http://localhost:5000/api
```

---

### Step 2: Test API Directly

**Using browser:**
```
http://localhost:5000/api/health
```

**Using curl (Git Bash):**
```bash
curl http://localhost:5000/api/health
```

**Using PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/health"
```

All should return JSON response.

---

### Step 3: Check Browser Console

1. Press **F12** to open DevTools
2. Go to **Console** tab
3. Look for errors

**Common errors:**
```
Failed to fetch
ERR_CONNECTION_REFUSED
```

**This means:**
- Backend not running, OR
- Wrong URL/port

---

### Step 4: Check Network Tab

1. Press **F12**
2. Go to **Network** tab
3. Try to login
4. Look for failed requests

**Should see:**
- Request to: `http://localhost:5000/api/auth/login`
- Status: `(failed)` or `ERR_CONNECTION_REFUSED`

**Click on failed request → Check:**
- Request URL is correct
- Port is 5000 (not 3000)

---

## 🎯 Complete Setup Checklist

Run through this checklist:

### 1. MongoDB Running
- [ ] Windows: `net start MongoDB`
- [ ] Or MongoDB Compass shows connection

### 2. Backend Running
- [ ] Terminal shows "Server running on port 5000"
- [ ] Can access `http://localhost:5000/api/health` in browser

### 3. Frontend Running  
- [ ] Terminal shows "Ready in XXXXms"
- [ ] Can access `http://localhost:3000` in browser

### 4. Environment Variables
- [ ] `.env.local` exists
- [ ] `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
- [ ] Frontend restarted after setting variable

### 5. API Accessible
- [ ] `/api/health` returns JSON
- [ ] No firewall blocking port 5000

---

## 🐛 Common Scenarios & Fixes

### Scenario 1: Only Frontend Running
**Problem:** Running `npm run dev` but not backend

**Fix:**
```bash
# Open NEW terminal
npm run server
```

---

### Scenario 2: MongoDB Not Started
**Problem:** Backend starts then crashes with MongoDB error

**Fix:**
```bash
# Windows
net start MongoDB

# Or install MongoDB locally
# Download: https://www.mongodb.com/try/download/community
```

---

### Scenario 3: Port Already in Use
**Problem:** "Port 5000 already in use"

**Fix Option A - Kill process:**
```bash
# Windows PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# Then restart backend
npm run server
```

**Fix Option B - Use different port:**
Edit `.env.local`:
```env
PORT=5001
NEXT_PUBLIC_API_URL=http://localhost:5001/api
```

Then update both backend and frontend.

---

### Scenario 4: Wrong API URL
**Problem:** Frontend looking at wrong URL

**Check browser console:**
```javascript
// Should show correct URL
console.log(process.env.NEXT_PUBLIC_API_URL)
// Should be: http://localhost:5000/api
```

**Fix:**
1. Check `.env.local`
2. Delete `.next` folder
3. Restart frontend: `npm run dev`

---

### Scenario 5: CORS Error
**Problem:** Backend running but CORS errors in console

**Message:**
```
Access to fetch blocked by CORS policy
```

**Fix:** Backend should already have CORS enabled in `server/index.ts`:
```typescript
app.use(cors());
```

If still seeing CORS errors:
1. Check backend has `cors` package: `npm list cors`
2. Restart backend server

---

## 🧪 Test Connection

### Quick Test Script

Create file `test-api.js`:
```javascript
const fetch = require('node-fetch');

async function testAPI() {
  try {
    const res = await fetch('http://localhost:5000/api/health');
    const data = await res.json();
    console.log('✅ API Connected:', data);
  } catch (error) {
    console.error('❌ API Connection Failed:', error.message);
  }
}

testAPI();
```

Run it:
```bash
node test-api.js
```

---

## 📝 Expected Flow

When everything works:

```
1. User opens http://localhost:3000/admin/login
   ↓
2. Login form displays
   ↓
3. User enters credentials and clicks "Sign In"
   ↓
4. Frontend calls: POST http://localhost:5000/api/auth/login
   ↓
5. Backend responds with JWT token
   ↓
6. Frontend saves token to localStorage
   ↓
7. Redirects to /admin dashboard
   ↓
8. Dashboard loads analytics from API
```

**If "failed to fetch" at step 4:**
- Backend not running
- MongoDB not running
- Wrong API URL

---

## 🎯 Quick Restart Procedure

**Complete restart:**

```bash
# 1. Stop everything
Ctrl+C in all terminals

# 2. Start MongoDB
net start MongoDB

# 3. Start Backend (Terminal 1)
npm run server
# Wait for "MongoDB connected" message

# 4. Start Frontend (Terminal 2)  
npm run dev
# Wait for "Ready" message

# 5. Test in browser
http://localhost:3000/admin/login
```

---

## ✅ Verification Commands

### Check if ports are listening:

**Windows PowerShell:**
```powershell
Get-NetTCPConnection -LocalPort 3000,5000 | Select-Object LocalPort, State
```

Should show:
```
LocalPort State
--------- -----
3000      Listen
5000      Listen
```

### Test each service:

**Frontend only:**
```
http://localhost:3000
```

**Backend only:**
```
http://localhost:5000/api/health
```

**Both working:**
```
http://localhost:3000/admin/login
```

---

## 🚨 Still Not Working?

### Last Resort Fixes:

**1. Clear Everything:**
```bash
# Stop all processes
Ctrl+C

# Delete cache
rm -rf .next
rm -rf node_modules/.cache

# Reinstall dependencies
npm install --legacy-peer-deps
```

**2. Fresh Start:**
```bash
# Start MongoDB
net start MongoDB

# Start Backend
npm run server

# NEW terminal - Start Frontend
npm run dev
```

**3. Check for Errors:**
- Backend terminal: Any red errors?
- Frontend terminal: Any build errors?
- Browser console: Any JavaScript errors?

---

## 📞 Quick Reference

| Service | URL | Command |
|---------|-----|---------|
| Frontend | http://localhost:3000 | `npm run dev` |
| Backend API | http://localhost:5000/api | `npm run server` |
| MongoDB | mongodb://localhost:27017 | `net start MongoDB` |
| Health Check | http://localhost:5000/api/health | Browser |

---

## 🎉 Success Indicators

You'll know it's working when:

✅ Backend terminal shows:
```
🚀 Server running on port 5000
✅ MongoDB connected successfully
```

✅ Frontend terminal shows:
```
✓ Ready in XXXXms
○ Local: http://localhost:3000
```

✅ Browser can access:
```
http://localhost:3000/admin/login
```

✅ Login form submits without "failed to fetch" error

---

**Most Common Fix:** Just start the backend server!
```bash
npm run server
```

90% of "failed to fetch" errors are because the backend isn't running. 🎯
