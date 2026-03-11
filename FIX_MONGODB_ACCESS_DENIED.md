# 🔧 Fix MongoDB "Access Denied" Error

## 🐛 Problem
Getting "MongoDB access denied" or authentication failed errors when trying to connect.

---

## ✅ Quick Solutions

### Solution 1: Use Local MongoDB Without Authentication (Recommended for Dev)

For **local development**, you can run MongoDB without authentication:

**Step 1: Stop MongoDB service**
```bash
net stop MongoDB
```

**Step 2: Start MongoDB manually without auth**
```bash
mongod --dbpath "C:\data\db"
```

**Step 3: Update connection string**

In `.env.local`:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/growwise
```

**Note:** Keep terminal open while developing!

---

### Solution 2: Reset MongoDB Authentication

If MongoDB has authentication enabled and you forgot credentials:

**Windows - Step by Step:**

1. **Stop MongoDB service:**
   ```bash
   net stop MongoDB
   ```

2. **Start MongoDB in safe mode:**
   ```bash
   mongod --dbpath "C:\data\db" --noauth
   ```

3. **Open NEW terminal and connect:**
   ```bash
   mongosh
   ```

4. **Create admin user:**
   ```javascript
   use admin
   db.createUser({
     user: "admin",
     pwd: "admin123",
     roles: ["root"]
   })
   ```

5. **Stop MongoDB (Ctrl+C)**

6. **Restart with authentication:**
   ```bash
   mongod --dbpath "C:\data\db" --auth
   ```

7. **Update connection string:**
   ```env
   MONGODB_URI=mongodb://admin:admin123@localhost:27017/growwise?authSource=admin
   ```

---

### Solution 3: Use MongoDB Atlas (Cloud - Free)

Easiest option - use MongoDB's free cloud service:

**Step 1: Create account**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free
3. Create a cluster (takes 3-5 minutes)

**Step 2: Get connection string**
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy connection string
4. It looks like: `mongodb+srv://username:password@cluster.mongodb.net/growwise`

**Step 3: Update .env.local**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/growwise?retryWrites=true&w=majority
```

**Benefits:**
- ✅ No local installation needed
- ✅ Always available
- ✅ Free tier (512MB)
- ✅ No permission issues

---

### Solution 4: Fix Windows Service Permissions

If MongoDB service won't start:

**Step 1: Open Services**
```
Win + R → services.msc → Enter
```

**Step 2: Find MongoDB**
- Look for "MongoDB" or "MongoDB Server"

**Step 3: Check Properties**
- Right-click → Properties
- Check "Log On" tab
- Should be "Local System account"

**Step 4: Restart Service**
```bash
net stop MongoDB
net start MongoDB
```

---

## 🔍 Debug Steps

### Check if MongoDB is Running

**Method 1: Browser**
```
http://localhost:27017
```
Should show error (this is normal - it's not HTTP server)

**Method 2: Command Line**
```bash
mongosh
```

Should connect successfully.

**Method 3: Windows**
```bash
net status MongoDB
```

Shows "Running" if service is active.

---

### Common Error Messages & Fixes

#### Error: "Authentication failed"
**Cause:** Wrong username/password in connection string

**Fix:**
```env
# Without auth (local dev)
MONGODB_URI=mongodb://localhost:27017/growwise

# OR with correct credentials
MONGODB_URI=mongodb://user:pass@localhost:27017/growwise?authSource=admin
```

---

#### Error: "connect ECONNREFUSED 127.0.0.1:27017"
**Cause:** MongoDB not running

**Fix:**
```bash
# Windows
net start MongoDB

# Or start manually
mongod --dbpath "C:\data\db"
```

---

#### Error: "Permission denied" or "Access denied"
**Cause:** File permissions or authentication issue

**Fix Options:**
1. Run as Administrator
2. Use MongoDB Atlas (cloud)
3. Reset MongoDB (Solution 2 above)

---

#### Error: "MongoNetworkError: failed to connect"
**Cause:** MongoDB not started or wrong port

**Fix:**
```bash
# Check if running
net status MongoDB

# Start if stopped
net start MongoDB

# Or check port in connection string
MONGODB_URI=mongodb://localhost:27017/growwise
#                          ^^^^ should be 27017
```

---

## 🎯 Complete Setup Guide (Windows)

### Option A: Local MongoDB (Quick Setup)

**1. Install MongoDB Community Server**
- Download: https://www.mongodb.com/try/download/community
- Choose Windows version
- Install with defaults

**2. Create data directory**
```bash
mkdir C:\data\db
```

**3. Start MongoDB**
```bash
# As service (runs in background)
net start MongoDB

# OR manually (keep terminal open)
mongod --dbpath "C:\data\db"
```

**4. Test connection**
```bash
mongosh
```

Should connect successfully!

**5. Update .env.local**
```env
MONGODB_URI=mongodb://localhost:27017/growwise
```

**6. Restart backend**
```bash
npm run server
```

---

### Option B: MongoDB Atlas (Easiest - Recommended)

**1. Create Free Account**
- Go to https://www.mongodb.com/cloud/atlas/register
- Sign up (no credit card needed)

**2. Create Cluster**
- Click "Build a Database"
- Choose FREE tier (M0)
- Select region closest to you
- Click "Create"

**Wait 3-5 minutes for cluster to be ready**

**3. Whitelist Your IP**
- Click "Network Access" tab
- Click "Add IP Address"
- Click "Allow Access from Anywhere" (for development)
- Click Confirm

**4. Create Database User**
- Click "Database Access" tab
- Click "Add New Database User"
- Username: `admin`
- Password: Generate secure password (save it!)
- User Privileges: "Read and write to any database"
- Click "Add User"

**5. Get Connection String**
- Click "Database" tab
- Click "Connect" on your cluster
- Choose "Connect your application"
- Copy connection string
- Replace `<password>` with your password
- Replace `<dbname>` with `growwise`

Example:
```
mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/growwise?retryWrites=true&w=majority
```

**6. Update .env.local**
```env
MONGODB_URI=mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/growwise?retryWrites=true&w=majority
```

**7. Test Connection**
```bash
npm run server
```

Should show:
```
✅ MongoDB connected successfully
```

---

## 📝 Connection String Formats

### Without Authentication (Local):
```env
MONGODB_URI=mongodb://localhost:27017/growwise
```

### With Authentication (Local):
```env
MONGODB_URI=mongodb://username:password@localhost:27017/growwise?authSource=admin
```

### MongoDB Atlas (Cloud):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/growwise?retryWrites=true&w=majority
```

---

## 🧪 Test MongoDB Connection

### Create test file: `test-mongo.js`

```javascript
const mongoose = require('mongoose');

async function testConnection() {
  try {
    await mongoose.connect('mongodb://localhost:27017/growwise');
    console.log('✅ MongoDB Connected Successfully!');
    await mongoose.disconnect();
  } catch (error) {
    console.error('❌ MongoDB Connection Failed:', error.message);
  }
}

testConnection();
```

**Run it:**
```bash
node test-mongo.js
```

---

## 🚨 Still Not Working?

### Nuclear Option: Complete Reinstall

**Windows:**

1. **Uninstall MongoDB**
   - Control Panel → Programs → Uninstall
   - Remove MongoDB Server

2. **Delete data**
   ```bash
   rmdir /s C:\Program Files\MongoDB
   rmdir /s C:\data\db
   ```

3. **Reinstall**
   - Download fresh copy
   - Install with defaults
   - Don't enable authentication for development

4. **Start fresh**
   ```bash
   net start MongoDB
   mongosh
   ```

---

## ✅ Verification Checklist

After fixing, verify:

- [ ] MongoDB service shows "Running" in services.msc
- [ ] Can connect with `mongosh` command
- [ ] Backend starts without MongoDB errors
- [ ] Terminal shows "MongoDB connected successfully"
- [ ] Can access admin login page
- [ ] Can create admin account via API

---

## 💡 Pro Tips

### For Development:
- ✅ Use MongoDB Atlas (free, no setup hassles)
- ✅ OR local MongoDB without authentication
- ✅ Don't enable auth unless necessary

### For Production:
- ✅ Use MongoDB Atlas (recommended)
- ✅ OR proper MongoDB replica set
- ✅ Enable authentication
- ✅ Use environment variables for credentials

---

## 🎯 Recommended: Use MongoDB Atlas

**Why?**
- ✅ Free forever (512MB storage)
- ✅ No installation needed
- ✅ No permission issues
- ✅ Always accessible
- ✅ Automatic backups
- ✅ Easy to scale later

**Setup time:** 5 minutes  
**Difficulty:** Very Easy  
**Reliability:** Excellent

**Get started:** https://www.mongodb.com/cloud/atlas/register

---

## 📞 Quick Reference

| Issue | Quick Fix |
|-------|-----------|
| MongoDB not running | `net start MongoDB` |
| Access denied | Use Atlas or disable auth |
| Connection refused | Check if service running |
| Auth failed | Reset credentials or use Atlas |
| Permission denied | Run as Administrator |

---

## 🎉 Success Indicators

You'll know it's working when:

✅ Backend terminal shows:
```
✅ MongoDB connected successfully
```

✅ No MongoDB errors in console

✅ Can create admin account:
```powershell
$body = @{name="Admin";email="admin@growwise.com";password="admin123"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -Body $body
```

✅ Returns user data with token

---

**Easiest Solution:** Use MongoDB Atlas (cloud) - eliminates ALL local permission issues! 🌟
