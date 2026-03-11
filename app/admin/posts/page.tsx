"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const samplePosts = [
  {
    id: 1,
    title: "10 Productivity Hacks That Will Transform Your Daily Routine",
    status: "published",
    category: "Productivity",
    date: "Jan 15, 2024",
    views: "2.4K",
  },
  {
    id: 2,
    title: "The Ultimate Guide to Building Wealth in Your 20s",
    status: "published",
    category: "Wealth",
    date: "Jan 12, 2024",
    views: "3.1K",
  },
  {
    id: 3,
    title: "Mindfulness Practices for a Balanced Life",
    status: "draft",
    category: "Lifestyle",
    date: "Jan 10, 2024",
    views: "-",
  },
];

export default function AdminPostsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Posts</h2>
          <p className="text-muted-foreground mt-1">
            Manage your blog posts and articles
          </p>
        </div>
        <Link href="/admin/posts/new">
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" />
            New Post
          </Button>
        </Link>
      </div>

      {/* Search */}
      <Input
        placeholder="Search posts..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="max-w-sm"
      />

      {/* Posts Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative overflow-x-auto rounded-lg border"
      >
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-xs uppercase">
            <tr>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Views</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {samplePosts.map((post) => (
              <tr
                key={post.id}
                className="border-b bg-background hover:bg-muted/50"
              >
                <td className="px-6 py-4 font-medium">{post.title}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${
                      post.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {post.status}
                  </span>
                </td>
                <td className="px-6 py-4">{post.category}</td>
                <td className="px-6 py-4">{post.date}</td>
                <td className="px-6 py-4">{post.views}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
