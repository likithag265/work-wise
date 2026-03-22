"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User } from "lucide-react";

interface PostCardProps {
  title: string;
  excerpt: string;
  coverImage?: string;
  slug: string;
  category?: {
    name: string;
    slug: string;
  };
  author?: {
    name: string;
  };
  publishedAt?: string;
}

export default function PostCard({
  title,
  excerpt,
  coverImage,
  slug,
  category,
  author,
  publishedAt,
}: PostCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -5 }}
    >
      <Card className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 h-full">
        {/* Cover Image */}
        {coverImage && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={coverImage.startsWith("/") ? `${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "http://localhost:5000"}${coverImage}` : coverImage}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        )}

        <CardContent className="p-6">
          {/* Category Tag */}
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wide uppercase bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors"
            >
              {category.name}
            </Link>
          )}

          {/* Title */}
          <h3 className="text-xl font-bold mb-3 line-clamp-2 hover:text-primary transition-colors">
            <Link href={`/blog/${slug}`}>{title}</Link>
          </h3>

          {/* Excerpt */}
          <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
            {excerpt}
          </p>

          {/* Author and Date */}
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
            {author && (
              <div className="flex items-center gap-1">
                <User className="h-3 w-3" />
                <span>{author.name}</span>
              </div>
            )}
            {publishedAt && (
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>{new Date(publishedAt).toLocaleDateString()}</span>
              </div>
            )}
          </div>

          {/* Read More Button */}
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={`/blog/${slug}`}>
              Read More
            </Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
