"use client";

import { motion } from "framer-motion";
import { Check, Trash2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const comments: any[] = [];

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
        {comments.length === 0 ? (
          <div className="rounded-lg border bg-card p-8 text-center text-muted-foreground">
            No comments yet.
          </div>
        ) : (
          comments.map((comment, index) => (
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
          ))
        )}
      </div>
    </div>
  );
}
