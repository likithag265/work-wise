"use client";

import { motion } from "framer-motion";
import { Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import PostCard from "@/components/blog/PostCard";

interface BlogPostPageProps {
  params: { slug: string };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  // Sample data - will be replaced with API call
  const post = {
    title: "10 Productivity Hacks That Will Transform Your Daily Routine",
    author: { name: "John Doe", avatar: "" },
    publishedAt: "January 15, 2024",
    readingTime: "8 min read",
    coverImage: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&h=600&fit=crop",
    content: `
      <p>In today's fast-paced world, productivity isn't just about working harder—it's about working smarter. Whether you're an entrepreneur, student, or professional, mastering your daily routine can be the difference between success and burnout.</p>
      
      <h2>1. Start Your Day with Intention</h2>
      <p>The way you begin your morning sets the tone for the entire day. Instead of reaching for your phone immediately, take 10 minutes to set your intentions. This simple practice can dramatically improve your focus and reduce stress.</p>
      
      <h2>2. Time Blocking Technique</h2>
      <p>Allocate specific time slots for different tasks throughout your day. This method, used by many successful entrepreneurs, helps you maintain deep focus and prevents multitasking—which research shows can reduce productivity by up to 40%.</p>
      
      <h2>3. The Two-Minute Rule</h2>
      <p>If a task takes less than two minutes, do it immediately. This principle from David Allen's "Getting Things Done" methodology prevents small tasks from piling up and becoming overwhelming.</p>
      
      <h2>4. Eliminate Decision Fatigue</h2>
      <p>Steve Jobs and Barack Obama were known for wearing similar outfits daily to reduce decision fatigue. Apply this principle by automating recurring decisions in your life—meal prep, wardrobe choices, and workout schedules.</p>
      
      <h2>5. Take Strategic Breaks</h2>
      <p>The Pomodoro Technique—working for 25 minutes followed by a 5-minute break—has gained popularity for a reason. Regular breaks actually improve focus and prevent mental exhaustion.</p>
      
      <h2>6. Prioritize Sleep</h2>
      <p>Quality sleep is the foundation of productivity. Aim for 7-9 hours nightly and establish a consistent sleep schedule. Your cognitive performance will thank you.</p>
      
      <h2>7. Learn to Say No</h2>
      <p>Every commitment you accept is a commitment denied elsewhere. Protect your time fiercely and prioritize activities that align with your goals.</p>
      
      <h2>8. Use Technology Wisely</h2>
      <p>Leverage productivity apps and tools, but be mindful of digital distractions. Turn off non-essential notifications and use website blockers during focused work sessions.</p>
      
      <h2>9. Review and Reflect</h2>
      <p>End each day with a brief review. What went well? What could be improved? This practice helps you continuously optimize your routines.</p>
      
      <h2>10. Practice Self-Compassion</h2>
      <p>Productivity isn't about perfection. Be kind to yourself when things don't go as planned, and remember that progress is more important than perfection.</p>
      
      <p><strong>Conclusion:</strong> Implementing these productivity hacks doesn't require a complete life overhaul. Start with one or two strategies, master them, then gradually add more. Remember, the goal is sustainable productivity, not burnout.</p>
    `,
    category: { name: "Productivity", slug: "productivity" },
  };

  const relatedPosts = [
    {
      title: "Time Management Techniques That Actually Work",
      excerpt: "Master your schedule with these proven time management methods.",
      coverImage: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=600&h=400&fit=crop",
      slug: "time-management-techniques-work",
      category: { name: "Productivity", slug: "productivity" },
      author: { name: "David Brown" },
      publishedAt: "2024-01-05",
    },
    {
      title: "How to Develop a Growth Mindset",
      excerpt: "Transform your approach to challenges and setbacks.",
      coverImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&h=400&fit=crop",
      slug: "develop-growth-mindset",
      category: { name: "Personal Growth", slug: "personal-growth" },
      author: { name: "Sarah Williams" },
      publishedAt: "2024-01-08",
    },
    {
      title: "Creating Healthy Habits That Stick",
      excerpt: "Science-backed strategies for building lasting habits.",
      coverImage: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop",
      slug: "creating-healthy-habits-stick",
      category: { name: "Lifestyle", slug: "lifestyle" },
      author: { name: "Emily Chen" },
      publishedAt: "2024-01-03",
    },
  ];

  return (
    <article className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        <div className="relative container mx-auto px-4 h-full flex items-end pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl text-white"
          >
            <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wide uppercase bg-primary rounded-full">
              {post.category.name}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5" />
                <span>{post.author.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>{post.publishedAt}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>{post.readingTime}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Share Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4 mb-8 pb-8 border-b"
          >
            <Share2 className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Share this article:</span>
            <div className="flex gap-2">
              <button className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-colors">
                <Facebook className="h-4 w-4" />
              </button>
              <button className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-colors">
                <Twitter className="h-4 w-4" />
              </button>
              <button className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-colors">
                <Linkedin className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Article Body */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-a:text-primary prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Related Posts */}
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 pt-16 border-t"
          >
            <h2 className="text-3xl font-bold mb-8">Related Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <PostCard key={relatedPost.slug} {...relatedPost} />
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </article>
  );
}
