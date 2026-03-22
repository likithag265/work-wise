"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

interface HeroSectionProps {
  title: string;
  excerpt: string;
  coverImage?: string;
  slug: string;
}

export default function HeroSection({ title, excerpt, coverImage, slug }: HeroSectionProps) {
  return (
    <section className="relative h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      {coverImage && (
        <div className="absolute inset-0">
          <Image
            src={coverImage.startsWith("/") ? `${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "http://localhost:5000"}${coverImage}` : coverImage}
            alt={title}
            fill
            className="object-cover"
            priority
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl text-white"
        >
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wide uppercase bg-primary rounded-full">
            Featured Post
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
            {excerpt}
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white">
            <Link href={`/blog/${slug}`}>
              Read More
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
