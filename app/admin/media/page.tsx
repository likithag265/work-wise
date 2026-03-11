"use client";

import { motion } from "framer-motion";
import { Image as ImageIcon, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

const mediaItems = [
  { id: 1, url: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400", name: "productivity-hero.jpg" },
  { id: 2, url: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400", name: "wealth-building.jpg" },
  { id: 3, url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400", name: "mindfulness.jpg" },
  { id: 4, url: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400", name: "remote-work.jpg" },
];

export default function AdminMediaPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Media Library</h2>
          <p className="text-muted-foreground mt-1">
            Manage your images and media files
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Upload className="mr-2 h-4 w-4" />
          Upload Media
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {mediaItems.map((media, index) => (
          <motion.div
            key={media.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="group relative rounded-lg border overflow-hidden"
          >
            <div className="aspect-square">
              <img
                src={media.url}
                alt={media.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <Button variant="ghost" size="icon">
                <ImageIcon className="h-4 w-4 text-white" />
              </Button>
              <Button variant="ghost" size="icon">
                <Trash2 className="h-4 w-4 text-white" />
              </Button>
            </div>
            <div className="p-3">
              <p className="text-sm font-medium truncate">{media.name}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
