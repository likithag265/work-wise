import HeroSection from "@/components/blog/HeroSection";
import PostCard from "@/components/blog/PostCard";
import CategoryPill from "@/components/blog/CategoryPill";
import NewsletterForm from "@/components/blog/NewsletterForm";

// Sample data - will be replaced with API calls
const featuredPost = {
  title: "10 Productivity Hacks That Will Transform Your Daily Routine",
  excerpt: "Discover proven strategies used by top performers to maximize their productivity and achieve more in less time.",
  coverImage: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&h=600&fit=crop",
  slug: "productivity-hacks-transform-routine",
};

const categories = [
  { name: "Personal Growth", slug: "personal-growth", count: 24 },
  { name: "Wealth", slug: "wealth", count: 18 },
  { name: "Lifestyle", slug: "lifestyle", count: 32 },
  { name: "Productivity", slug: "productivity", count: 21 },
  { name: "Tools", slug: "tools", count: 15 },
];

const samplePosts = [
  {
    title: "The Ultimate Guide to Building Wealth in Your 20s",
    excerpt: "Learn the fundamental principles of wealth building that every young professional should know.",
    coverImage: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop",
    slug: "ultimate-guide-building-wealth-20s",
    category: { name: "Wealth", slug: "wealth" },
    author: { name: "John Doe" },
    publishedAt: "2024-01-15",
  },
  {
    title: "Mindfulness Practices for a Balanced Life",
    excerpt: "Explore simple yet powerful mindfulness techniques to reduce stress and increase happiness.",
    coverImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop",
    slug: "mindfulness-practices-balanced-life",
    category: { name: "Lifestyle", slug: "lifestyle" },
    author: { name: "Jane Smith" },
    publishedAt: "2024-01-12",
  },
  {
    title: "Top 10 Tools Every Remote Worker Needs",
    excerpt: "Boost your remote work productivity with these essential tools and software recommendations.",
    coverImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=400&fit=crop",
    slug: "top-tools-remote-worker",
    category: { name: "Tools", slug: "tools" },
    author: { name: "Mike Johnson" },
    publishedAt: "2024-01-10",
  },
  {
    title: "How to Develop a Growth Mindset",
    excerpt: "Transform your approach to challenges and setbacks with these growth mindset strategies.",
    coverImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&h=400&fit=crop",
    slug: "develop-growth-mindset",
    category: { name: "Personal Growth", slug: "personal-growth" },
    author: { name: "Sarah Williams" },
    publishedAt: "2024-01-08",
  },
  {
    title: "Time Management Techniques That Actually Work",
    excerpt: "Master your schedule with these proven time management methods used by successful people.",
    coverImage: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=600&h=400&fit=crop",
    slug: "time-management-techniques-work",
    category: { name: "Productivity", slug: "productivity" },
    author: { name: "David Brown" },
    publishedAt: "2024-01-05",
  },
  {
    title: "Creating Healthy Habits That Stick",
    excerpt: "Science-backed strategies for building lasting habits and breaking bad ones.",
    coverImage: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop",
    slug: "creating-healthy-habits-stick",
    category: { name: "Lifestyle", slug: "lifestyle" },
    author: { name: "Emily Chen" },
    publishedAt: "2024-01-03",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <HeroSection
        title={featuredPost.title}
        excerpt={featuredPost.excerpt}
        coverImage={featuredPost.coverImage}
        slug={featuredPost.slug}
      />

      {/* Featured Posts Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Posts</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our latest articles on personal development, wealth building, and lifestyle optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {samplePosts.map((post) => (
            <PostCard key={post.slug} {...post} />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Browse by Category</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find content that matters most to you
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <CategoryPill key={category.slug} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="container mx-auto px-4 py-16">
        <NewsletterForm />
      </section>
    </div>
  );
}
