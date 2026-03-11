# Grow Wise CMS - Admin Dashboard Upgrade Guide

## 🎉 What's New

The Grow Wise Legacy Admin Panel has been upgraded into a **fully functional CMS dashboard** with real CRUD operations, responsive UI, and database integration.

### ✨ Key Features

- **Real-time CRUD Operations**: All actions (Create, Read, Update, Delete) are connected to the backend
- **Authentication System**: Secure JWT-based authentication with token management
- **Profile Management**: Admins can update their profile, change passwords, and upload avatars
- **Post Management**: Full CRUD for blog posts with instant frontend sync
- **Category Management**: Create, edit, and delete categories
- **Media Library**: Upload, preview, and manage images/videos
- **Messages Module**: View and manage contact form submissions
- **Subscriber Management**: Newsletter subscriber list with export functionality
- **Dashboard Analytics**: Real-time stats and insights
- **Toast Notifications**: User-friendly success/error messages
- **Responsive Design**: Mobile-friendly sidebar and tables

---

## 🚀 Getting Started

### Prerequisites

Make sure you have:
- Node.js 18+ installed
- MongoDB running locally or connection string ready
- npm or yarn package manager

### Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

   Update the following variables in `.env.local`:
   ```env
   # MongoDB
   MONGODB_URI=mongodb://localhost:27017/growwise
   
   # Server
   PORT=5000
   NODE_ENV=development
   
   # JWT Secret (CHANGE THIS!)
   JWT_SECRET=your-super-secret-jwt-key-change-me
   
   # API URL
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

3. **Start MongoDB**
   
   Make sure MongoDB is running:
   ```bash
   # Windows (if MongoDB is installed as service)
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   
   # Or run mongod manually
   mongod
   ```

4. **Run the Application**
   
   Start both the Next.js frontend and Express backend:
   ```bash
   # Terminal 1 - Frontend
   npm run dev
   
   # Terminal 2 - Backend
   npm run server
   ```

   The application will be available at:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - Admin Panel: http://localhost:3000/admin

---

## 🔐 First Login

### Creating an Admin Account

Since this is a fresh setup, you'll need to create an admin account. You can do this by:

**Option 1: Using the API directly**

Run this curl command:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@growwise.com",
    "password": "admin123"
  }'
```

**Option 2: Using Postman or similar tool**

- **URL**: `http://localhost:5000/api/auth/register`
- **Method**: POST
- **Headers**: `Content-Type: application/json`
- **Body**:
  ```json
  {
    "name": "Admin User",
    "email": "admin@growwise.com",
    "password": "admin123"
  }
  ```

After registration, login with:
- Email: `admin@growwise.com`
- Password: `admin123`

---

## 📁 Project Structure

```
growwise/
├── app/                      # Next.js app directory
│   ├── admin/                # Admin panel pages
│   │   ├── layout.tsx        # Admin layout with sidebar
│   │   ├── page.tsx          # Dashboard analytics
│   │   ├── login/            # Login page
│   │   ├── posts/            # Posts management
│   │   ├── categories/       # Categories management
│   │   ├── media/            # Media library
│   │   ├── settings/         # Settings (messages & subscribers)
│   │   └── profile/          # Profile settings
│   └── ...
├── components/               # React components
│   ├── admin/                # Admin-specific components
│   ├── ui/                   # Reusable UI components
│   └── AdminProviders.tsx    # Context providers wrapper
├── contexts/                 # React contexts
│   ├── AuthContext.tsx       # Authentication context
│   └── ToastContext.tsx      # Toast notifications context
├── models/                   # Mongoose models
│   ├── User.ts
│   ├── Post.ts
│   ├── Category.ts
│   ├── Media.ts
│   ├── Message.ts           # NEW
│   └── Subscriber.ts        # NEW
├── server/                   # Express backend
│   ├── controllers/          # Route controllers
│   │   ├── authController.ts
│   │   ├── postController.ts
│   │   ├── categoryController.ts
│   │   ├── adminController.ts    # NEW
│   │   ├── messageController.ts  # NEW
│   │   ├── subscriberController.ts # NEW
│   │   ├── mediaController.ts    # NEW
│   │   └── analyticsController.ts # NEW
│   ├── routes/             # API routes
│   │   ├── auth.ts
│   │   ├── posts.ts
│   │   ├── categories.ts
│   │   ├── admin.ts        # NEW
│   │   ├── messages.ts     # NEW
│   │   ├── subscribers.ts  # NEW
│   │   ├── media.ts        # NEW
│   │   └── analytics.ts    # NEW
│   ├── middleware/         # Express middleware
│   │   └── auth.ts
│   └── index.ts            # Express app entry
├── public/
│   └── uploads/            # Uploaded files
│       ├── avatars/
│       └── media/
└── ...
```

---

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/register` - Register new admin
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Profile Management
- `GET /api/admin/profile` - Get profile
- `PUT /api/admin/profile` - Update profile
- `PUT /api/admin/password` - Change password
- `POST /api/admin/avatar` - Upload avatar

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Media
- `GET /api/media` - Get all media
- `POST /api/media` - Upload media
- `DELETE /api/media/:id` - Delete media

### Messages
- `GET /api/messages` - Get all messages
- `GET /api/messages/:id` - Get single message
- `DELETE /api/messages/:id` - Delete message
- `PUT /api/messages/:id/status` - Update message status

### Subscribers
- `GET /api/subscribers` - Get all subscribers
- `POST /api/subscribers` - Subscribe (public)
- `DELETE /api/subscribers/:id` - Delete subscriber
- `GET /api/subscribers/export` - Export subscribers (CSV)

### Analytics
- `GET /api/admin/analytics` - Get dashboard analytics

---

## ✅ Testing Checklist

### 1. Authentication
- [ ] Register a new admin account
- [ ] Login with credentials
- [ ] Verify token is stored in localStorage
- [ ] Access protected routes
- [ ] Logout and verify redirect to login

### 2. Dashboard Analytics
- [ ] View real-time stats
- [ ] Check recent posts section
- [ ] Verify top performing posts
- [ ] Confirm data updates after CRUD operations

### 3. Profile Management
- [ ] Update profile name
- [ ] Upload avatar image
- [ ] Change password
- [ ] Verify changes reflect immediately

### 4. Posts Management
- [ ] View all posts
- [ ] Search posts
- [ ] Create new post (use `/admin/posts/new`)
- [ ] Edit existing post
- [ ] Delete post
- [ ] View post on frontend
- [ ] Verify publish/unpublish functionality

### 5. Categories Management
- [ ] View all categories
- [ ] Create new category
- [ ] Edit category
- [ ] Delete category
- [ ] Verify post count updates

### 6. Media Library
- [ ] Upload image
- [ ] Preview media
- [ ] Delete media
- [ ] Verify file is saved in `/public/uploads/`

### 7. Messages
- [ ] View contact messages
- [ ] Search messages
- [ ] Delete messages
- [ ] Verify message status (new/read/replied)

### 8. Subscribers
- [ ] View subscriber list
- [ ] Search subscribers
- [ ] Delete subscriber
- [ ] Export subscribers as CSV

---

## 🎨 UI Components Added

### New Components
- `Avatar` - User avatar display
- `Tabs` - Tabbed interface
- `AdminProviders` - Wrapper for Auth and Toast contexts

### New Contexts
- `AuthContext` - Manages authentication state
- `ToastContext` - Handles toast notifications

---

## 🔧 Troubleshooting

### Common Issues

**1. MongoDB Connection Error**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running. Check your `MONGODB_URI` in `.env.local`.

**2. Port Already in Use**
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change the `PORT` in `.env.local` or stop the process using port 5000.

**3. Token Not Found / Unauthorized**
**Solution**: 
- Clear localStorage
- Login again
- Verify API URL is correct in `.env.local`

**4. Upload Directory Not Found**
**Solution**: Create the directories:
```bash
mkdir -p public/uploads/avatars
mkdir -p public/uploads/media
```

**5. Next.js Build Errors**
**Solution**: 
```bash
# Clear cache
rm -rf .next
npm run dev
```

---

## 📝 Next Steps

### To Add Blog Posts:
1. Navigate to `/admin/posts/new`
2. Fill in title, slug, excerpt, content
3. Select a category
4. Choose cover image from media library
5. Set status to "published" or "draft"
6. Click "Create Post"

### To Add Categories:
1. Go to `/admin/categories`
2. Click "New Category"
3. Enter name and slug
4. Optionally add description
5. Click "Create"

### To Upload Media:
1. Go to `/admin/media`
2. Click "Upload Media"
3. Select file (images up to 10MB)
4. File will appear in the grid

---

## 🎯 Features Summary

### ✅ Implemented
- [x] User authentication (JWT-based)
- [x] Profile management with avatar upload
- [x] Password change functionality
- [x] Posts CRUD with rich text editor support
- [x] Categories CRUD
- [x] Media library with upload/delete
- [x] Contact messages management
- [x] Newsletter subscribers management
- [x] Dashboard analytics with real data
- [x] Responsive sidebar navigation
- [x] Toast notifications
- [x] Loading states
- [x] Error handling
- [x] Search functionality
- [x] CSV export for subscribers
- [x] Mobile-responsive tables

### 🚧 Future Enhancements (Optional)
- [ ] Rich text editor integration for post content
- [ ] Image optimization
- [ ] Bulk actions (delete multiple items)
- [ ] Advanced filtering and pagination
- [ ] Email notifications for new messages
- [ ] SEO meta tags management
- [ ] Multi-admin support with roles
- [ ] Activity logs
- [ ] Backup/restore functionality

---

## 💡 Tips

1. **Security**: Always change the default JWT secret in production
2. **Performance**: Enable MongoDB indexing for large datasets
3. **Backups**: Regularly backup your MongoDB database
4. **Images**: Optimize images before uploading for better performance
5. **Testing**: Test all CRUD operations in a staging environment first

---

## 📞 Support

If you encounter any issues:
1. Check the console for errors
2. Verify MongoDB is running
3. Ensure all environment variables are set correctly
4. Check network tab for API errors

---

## 🎉 Success!

Your Grow Wise CMS is now fully functional! All admin features are working with real database operations. The dashboard provides a professional content management experience with instant updates to your frontend blog.

Happy blogging! 🚀
