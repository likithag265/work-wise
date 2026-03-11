# Grow Wise Legacy - Professional Blog Platform

A modern, full-stack blog platform built with Next.js 16, Express.js, MongoDB, and TailwindCSS. Features a beautiful public blog interface and a comprehensive admin CMS.

![Grow Wise Legacy](https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200)

## ✨ Features

### Public Blog
- 🎨 **Modern UI** - Clean, minimal design inspired by Dribbble
- 📱 **Fully Responsive** - Works on all devices
- ⚡ **Fast Performance** - Server-side rendering with Next.js
- 🔍 **SEO Optimized** - Meta tags, Open Graph, sitemaps
- 📝 **Rich Content** - TipTap rich text editor support
- 🏷️ **Categories** - Organized content browsing
- 💌 **Newsletter** - Email subscription integration

### Admin CMS
- 🔐 **Secure Authentication** - JWT-based auth
- 📊 **Dashboard Analytics** - Views, posts, comments stats
- ✍️ **Rich Text Editor** - TipTap WYSIWYG editor
- 🖼️ **Media Library** - Image upload and management
- 💬 **Comment Management** - Approve/reject comments
- 🏷️ **Category Management** - Easy content organization

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Styling**: TailwindCSS v4
- **UI Components**: shadcn/ui + Radix UI
- **Animations**: Framer Motion
- **Editor**: TipTap
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js + Express.js
- **Database**: MongoDB Atlas
- **ODM**: Mongoose
- **Authentication**: JWT + bcrypt
- **Validation**: express-validator

### Deployment
- **Frontend**: Vercel
- **Backend**: Railway/Render
- **Database**: MongoDB Atlas
- **Media**: Cloudinary/UploadThing

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB running locally or MongoDB Atlas account
- Git

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd growwise
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/growwise
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/growwise

# Server
PORT=5000
NODE_ENV=development

# JWT Secret (CHANGE IN PRODUCTION!)
JWT_SECRET=your-super-secret-key-change-this

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-generate-with-openssl-rand-base64-32
```

4. **Run the development servers**

The project uses two servers:
- Next.js frontend (port 3000)
- Express backend (port 5000)

```bash
# Run both servers concurrently
npm run dev
```

Or run them separately:

```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend  
npm run dev
```

5. **Open your browser**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## 📁 Project Structure

```
growwise/
├── app/                    # Next.js App Router pages
│   ├── (public)/          # Public blog pages
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── admin/             # Admin dashboard
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── login/
│   │   ├── posts/
│   │   ├── categories/
│   │   └── media/
│   ├── blog/
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── layout/            # Header, Footer
│   ├── blog/              # Blog components
│   ├── editor/            # TipTap editor
│   └── admin/             # Admin components
├── server/
│   ├── controllers/       # Route controllers
│   ├── routes/            # API routes
│   ├── middleware/        # Auth middleware
│   └── index.ts           # Express server entry
├── models/                # Mongoose models
├── lib/                   # Utilities
│   ├── db.ts             # MongoDB connection
│   ├── utils.ts          # Helper functions
│   └── api.ts            # API client
└── public/               # Static assets
```

## 📝 API Endpoints

### Authentication
```
POST   /api/auth/register     - Register new user
POST   /api/auth/login        - Login user
GET    /api/auth/me           - Get current user (protected)
```

### Posts
```
GET    /api/posts             - Get all posts (public)
GET    /api/posts/:slug       - Get post by slug (public)
POST   /api/posts             - Create post (admin only)
PUT    /api/posts/:id         - Update post (admin only)
DELETE /api/posts/:id         - Delete post (admin only)
```

### Categories
```
GET    /api/categories              - Get all categories (public)
GET    /api/categories/:slug        - Get category by slug (public)
POST   /api/categories              - Create category (admin only)
PUT    /api/categories/:id          - Update category (admin only)
DELETE /api/categories/:id          - Delete category (admin only)
```

## 🎨 Customization

### Theme Colors

Edit `app/globals.css` to customize colors:

```css
:root {
  --primary: #2A9D8F;      /* Primary Green */
  --secondary: #E63946;    /* Primary Red */
  --accent: #3A86FF;       /* Primary Blue */
  --background: #F8F9FA;   /* Light Gray */
}
```

### Adding New Pages

1. Create page in `app/(public)/your-page/page.tsx`
2. Add to Header navigation
3. Style with TailwindCSS

## 🚢 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Backend (Railway)

1. Create new Railway project
2. Connect GitHub repo
3. Set environment variables
4. Deploy

### Database (MongoDB Atlas)

1. Create cluster at mongodb.com/cloud/atlas
2. Get connection string
3. Update `MONGODB_URI` in both frontend and backend

## 🔒 Security

- Passwords hashed with bcrypt
- JWT token authentication
- Protected admin routes
- Input validation with express-validator
- CORS enabled for frontend domain only (in production)

## 📦 Scripts

```bash
# Development
npm run dev          # Run both servers
npm run server       # Backend only
npm run dev:frontend # Frontend only

# Production
npm run build        # Build Next.js
npm start            # Start production server

# Utilities
npm run lint         # ESLint
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Grow Wise Legacy Team**

## 🙏 Acknowledgments

- Design inspiration from Dribbble
- Icons by Lucide React
- UI components by shadcn/ui
- Built with Next.js and Express.js

## 📞 Support

For support, email support@growwiselegacy.com or open an issue in the repository.

---

Made with ❤️ by the Grow Wise Legacy Team
