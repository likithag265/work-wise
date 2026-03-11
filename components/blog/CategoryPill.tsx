"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface CategoryPillProps {
  name: string;
  slug: string;
  count?: number;
}

export default function CategoryPill({ name, slug, count }: CategoryPillProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link
        href={`/categories/${slug}`}
        className="inline-flex items-center px-6 py-3 rounded-full bg-card border border-border shadow-sm hover:border-primary hover:text-primary transition-all duration-200"
      >
        <span className="text-sm font-medium">{name}</span>
        {count !== undefined && (
          <span className="ml-2 px-2 py-0.5 text-xs font-semibold rounded-full bg-muted text-muted-foreground">
            {count}
          </span>
        )}
      </Link>
    </motion.div>
  );
}
