import PostCard from "@/components/blog/PostCard";

const posts = [
  {
    title: "10 Productivity Hacks That Will Transform Your Daily Routine",
    excerpt: "Boost your productivity with these powerful strategies.",
    coverImage:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600",
    slug: "productivity-hacks",
    category: { name: "Productivity", slug: "productivity" },
    author: { name: "John Doe" },
    publishedAt: "2024-01-10",
  },
  {
    title: "How to Build Wealth in Your 20s",
    excerpt: "Financial habits to secure your future.",
    coverImage:
      "https://images.unsplash.com/photo-1565514158740-064f34bd6cfd?w=600",
    slug: "build-wealth-20s",
    category: { name: "Wealth", slug: "wealth" },
    author: { name: "Sarah" },
    publishedAt: "2024-01-12",
  },
];

export default function BlogPage() {
  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-10">All Blog Posts</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <PostCard key={post.slug} {...post} />
        ))}
      </div>
    </div>
  );
}