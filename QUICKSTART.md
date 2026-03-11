# 🚀 Grow Wise Legacy - Quick Start Guide

## Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install --legacy-peer-deps
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open Your Browser
Navigate to: **http://localhost:3000**

---

## 🎯 What You Can Do Right Now

### Public Website
- ✅ Browse homepage with hero section
- ✅ View featured blog posts grid
- ✅ Explore categories section
- ✅ Subscribe to newsletter
- ✅ Read blog post (click any "Read More" button)
- ✅ Navigate through header/footer links

### Admin Dashboard
1. Go to: http://localhost:3000/admin/login
2. Login with demo credentials:
   ```
   Email: admin@growwise.com
   Password: admin123
   ```
3. Explore the dashboard:
   - View stats and analytics
   - Manage posts
   - Create new posts
   - Manage categories
   - Media library
   - Comments moderation

---

## 📁 Project Highlights

### ✨ Beautiful UI Components
- Responsive navigation with hamburger menu
- Large hero section with overlay
- Clean blog cards with hover effects
- Category pills with animations
- Professional footer with social links
- Elegant admin sidebar
- TipTap rich text editor

### 📱 Fully Responsive
- Mobile: 1 column layout
- Tablet: 2 columns
- Desktop: 3 columns
- Collapsible admin sidebar
- Touch-friendly buttons

### 🎨 Design Features
- Modern color palette (#E63946, #2A9D8F, #3A86FF)
- Smooth Framer Motion animations
- Clean typography
- Consistent spacing
- Professional shadows and borders

---

## 🔧 Common Tasks

### Change Theme Colors
Edit `app/globals.css`:
```css
:root {
  --primary: #2A9D8F;  /* Change this */
  --secondary: #E63946; /* Change this */
}
```

### Add New Blog Post (Demo)
Edit `app/page.tsx` - samplePosts array

### Modify Categories
Edit `app/page.tsx` - categories array

### Update Header Links
Edit `components/layout/Header.tsx` - navItems array

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
Next.js will automatically use port 3001 instead.

### Images Not Loading
- Check internet connection
- Images are loaded from Unsplash CDN
- One image may return 404 (normal)

### Styles Not Applied
- Clear browser cache
- Hard refresh (Ctrl+Shift+R)

---

## 📚 Documentation Files

- **README.md** - Full project overview
- **DEPLOYMENT.md** - Production deployment guide
- **PROJECT_SUMMARY.md** - Complete feature list

---

## 🎉 You're All Set!

The platform is running successfully. Enjoy exploring Grow Wise Legacy!

**Frontend**: http://localhost:3000
**Admin**: http://localhost:3000/admin/login

Happy blogging! 🚀
