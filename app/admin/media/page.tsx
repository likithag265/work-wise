"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon, Trash2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/contexts/ToastContext";

const mediaItems = [
  { id: 1, url: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400", name: "productivity-hero.jpg" },
  { id: 2, url: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400", name: "wealth-building.jpg" },
  { id: 3, url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400", name: "mindfulness.jpg" },
  { id: 4, url: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400", name: "remote-work.jpg" },
];

interface Media {
  _id: string;
  url: string;
  fileName: string;
  mimeType: string;
  size: number;
  uploadedBy?: { name: string };
  createdAt: string;
}

export default function AdminMediaPage() {
  const { success, error } = useToast();
  const [mediaItems, setMediaItems] = useState<Media[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<Media | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}/media`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const result = await res.json();
        setMediaItems(result.data);
      }
    } catch (err) {
      console.error("Error fetching media:", err);
      error("Failed to load media");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("media", file);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}/media`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (res.ok) {
        const result = await res.json();
        success("Media uploaded successfully");
        setMediaItems([result.data, ...mediaItems]);
      } else {
        throw new Error("Upload failed");
      }
    } catch (err: any) {
      console.error("Upload error:", err);
      error(err.message || "Failed to upload media");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this media?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}/media/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        success("Media deleted successfully");
        setMediaItems(mediaItems.filter((item) => item._id !== id));
      } else {
        throw new Error("Failed to delete");
      }
    } catch (err: any) {
      error(err.message || "Failed to delete media");
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Media Library</h2>
          <p className="text-muted-foreground mt-1">
            Manage your images and media files
          </p>
        </div>
        <Button 
          className="bg-primary hover:bg-primary/90" 
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
        >
          <Upload className="mr-2 h-4 w-4" />
          {isUploading ? "Uploading..." : "Upload Media"}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-square rounded-lg border bg-muted animate-pulse" />
          ))}
        </div>
      ) : mediaItems.length === 0 ? (
        <div className="rounded-lg border bg-card p-12 text-center">
          <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No media yet</h3>
          <p className="text-muted-foreground mb-4">Upload your first image or video</p>
          <Button onClick={() => fileInputRef.current?.click()}>
            <Upload className="mr-2 h-4 w-4" />
            Upload Media
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mediaItems.map((media, index) => (
            <motion.div
              key={media._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="group relative rounded-lg border overflow-hidden cursor-pointer"
              onClick={() => setSelectedMedia(media)}
            >
              <div className="aspect-square">
                <img
                  src={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${media.url}`}
                  alt={media.fileName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedMedia(media);
                  }}
                >
                  <ImageIcon className="h-4 w-4 text-white" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(media._id);
                  }}
                >
                  <Trash2 className="h-4 w-4 text-white" />
                </Button>
              </div>
              <div className="p-3 bg-background">
                <p className="text-sm font-medium truncate">{media.fileName}</p>
                <p className="text-xs text-muted-foreground">
                  {(media.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Media Preview Modal */}
      {selectedMedia && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedMedia(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden">
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-4 right-4 bg-black/50 hover:bg-black text-white rounded-full p-2 z-10"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${selectedMedia.url}`}
              alt={selectedMedia.fileName}
              className="max-w-full max-h-[90vh] object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-4">
              <p className="font-semibold">{selectedMedia.fileName}</p>
              <p className="text-sm text-gray-300">
                {(selectedMedia.size / 1024 / 1024).toFixed(2)} MB • 
                Uploaded {new Date(selectedMedia.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
