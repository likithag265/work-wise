import HeroSection from "@/components/blog/HeroSection";
import PostCard from "@/components/blog/PostCard";
import CategoryPill from "@/components/blog/CategoryPill";
import NewsletterForm from "@/components/blog/NewsletterForm";

export const dynamic = "force-dynamic";

async function getPosts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}/posts?limit=6`, {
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

export default async function Home() {
  const posts = await getPosts();
  const featuredPost = posts.length > 0 ? posts[0] : null;
  const displayPosts = posts.slice(1);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      {featuredPost && (
        <HeroSection
          title={featuredPost.title}
          excerpt={featuredPost.excerpt}
          coverImage={featuredPost.coverImage}
          slug={featuredPost.slug}
        />
      )}

      {/* Featured Posts Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Posts</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our latest articles on personal development, wealth building, and lifestyle optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayPosts.map((post: any) => (
            <PostCard key={post.slug} {...post} />
          ))}
        </div>
      </section>

      {/* Categories Section (Hidden or fetch dynamically later) */}
      {/* 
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
      */}

      {/* Newsletter Section */}
      <section className="container mx-auto px-4 py-16">
        <NewsletterForm />
      </section>
    </div>
  );
}
