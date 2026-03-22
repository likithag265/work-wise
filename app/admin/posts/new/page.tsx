"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useToast } from "@/contexts/ToastContext";

export default function NewPostPage() {
  const router = useRouter();
  const { success, error } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    category: "",
    coverImage: "",
    content: "",
  });

  // ⭐ FETCH CATEGORIES FROM BACKEND
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/categories`
        );
        const data = await res.json();
        setCategories(data.data || data);
      } catch (err) {
        console.log("Category fetch error", err);
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.category) {
      error("Please select a valid category");
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/posts`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        error(data.message || "Failed to create post");
        setIsSubmitting(false);
        return;
      }

      success("Post Created Successfully");
      router.push("/admin/posts");
    } catch (err) {
      error("Server Error");
      console.log(err);
      setIsSubmitting(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
      const token = localStorage.getItem("token");
      const uploadData = new FormData();
      uploadData.append("media", file);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/media`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: uploadData,
        }
      );

      const result = await res.json();

      if (res.ok) {
        setFormData({
          ...formData,
          coverImage: result.data.url,
        });
        success("Image uploaded successfully");
      } else {
        error("Image upload failed");
      }
    } catch (err) {
      error("Upload error");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Link href="/admin/posts">
        <Button variant="ghost">
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </Button>
      </Link>

      <h2 className="text-3xl font-bold">Create New Post</h2>

      <form onSubmit={handleSubmit} className="space-y-6">

        <div>
          <Label>Title</Label>
          <Input
            required
            placeholder="e.g., The Future of AI"
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
        </div>

        <div>
          <Label>Slug</Label>
          <Input
            required
            placeholder="e.g., the-future-of-ai"
            onChange={(e) =>
              setFormData({ ...formData, slug: e.target.value })
            }
          />
        </div>

        <div>
          <Label>Excerpt</Label>
          <Input
            required
            placeholder="Brief summary of your post..."
            onChange={(e) =>
              setFormData({ ...formData, excerpt: e.target.value })
            }
          />
        </div>

        {/* ⭐ CORRECT CATEGORY DROPDOWN */}
        <div>
          <Label>Category</Label>
          <select
            className="border p-2 rounded w-full"
            required
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
          >
            <option value="">Select Category</option>
            {categories.map((cat: any) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label>Cover Image</Label>
          <Input type="file" onChange={handleImageUpload} />
          {isUploading && <p>Uploading...</p>}
          {formData.coverImage && <p>{formData.coverImage}</p>}
        </div>

        <div>
          <Label>Content</Label>
          <textarea
            className="border rounded p-3 w-full min-h-[200px]"
            required
            placeholder="Write full blog content here (Markdown or text)..."
            onChange={(e) =>
              setFormData({ ...formData, content: e.target.value })
            }
          />
        </div>

        <Button type="submit" disabled={isSubmitting || isUploading}>
          {isSubmitting ? "Publishing..." : "Publish Post"}
        </Button>
      </form>
    </div>
  );
}