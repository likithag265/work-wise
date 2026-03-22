"use client";

import { useSearchParams } from "next/navigation";
import { posts } from "../../lib/posts";
import PostCard from "@/components/blog/PostCard";
import { Suspense } from "react";

function SearchContent() {
  const params = useSearchParams();
  const query = params.get("q") || "";

  const results = posts.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <h1 className="text-3xl font-bold mb-2">
        Search Results
      </h1>

      <p className="text-gray-500 mb-8">
        Showing results for: <b>{query}</b>
      </p>

      {results.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-xl font-semibold mb-2">
            No posts found
          </h2>
          <p className="text-gray-500">
            Try searching different keywords.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((post) => (
            <PostCard 
              key={post.slug} 
              title={post.title}
              slug={post.slug}
              excerpt={post.excerpt}
              coverImage={post.image}
              category={{ name: post.category, slug: post.category }}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default function SearchPage() {
  return (
    <div className="container mx-auto px-6 py-16 min-h-screen">
      <Suspense fallback={<div>Loading search results...</div>}>
        <SearchContent />
      </Suspense>
    </div>
  );
}