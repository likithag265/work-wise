"use client";

import { motion } from "framer-motion";
import { Check, Trash2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const comments = [
  {
    id: 1,
    author: "John Smith",
    email: "john@example.com",
    post: "10 Productivity Hacks",
    content: "Great article! These tips really helped me improve my daily routine.",
    status: "pending",
    date: "Jan 16, 2024",
  },
  {
    id: 2,
    author: "Sarah Johnson",
    email: "sarah@example.com",
    post: "Building Wealth in Your 20s",
    content: "Very informative. I wish I had read this when I was younger!",
    status: "approved",
    date: "Jan 14, 2024",
  },
];

export default function AdminCommentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Comments</h2>
        <p className="text-muted-foreground mt-1">
          Manage and moderate user comments
        </p>
      </div>

      <div className="space-y-4">
        {comments.map((comment, index) => (
          <motion.div
            key={comment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-lg border bg-card p-6"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  <span className="font-semibold">{comment.author}</span>
                  <span className="text-sm text-muted-foreground">
                    ({comment.email})
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  On: <span className="font-medium">{comment.post}</span>
                </p>
                <p className="text-muted-foreground">{comment.content}</p>
                <div className="flex items-center gap-4">
                  <span
                    className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${
                      comment.status === "approved"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {comment.status}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {comment.date}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                {comment.status === "pending" && (
                  <Button variant="ghost" size="icon">
                    <Check className="h-4 w-4" />
                  </Button>
                )}
                <Button variant="ghost" size="icon">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
