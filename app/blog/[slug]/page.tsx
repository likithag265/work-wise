import PostCard from "@/components/blog/PostCard";

export const dynamic = "force-dynamic";

async function getPosts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}/posts`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.error("Failed to fetch posts:", err);
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-10">All Blog Posts</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post: any) => (
          <PostCard key={post.slug} {...post} />
        ))}
      </div>
    </div>
  );
}