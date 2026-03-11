"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileText, Image, MessageSquare, Eye, Users, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const stats = [
  {
    title: "Total Posts",
    value: "42",
    icon: FileText,
    change: "+12% from last month",
    color: "text-blue-500",
  },
  {
    title: "Total Media",
    value: "156",
    icon: Image,
    change: "+8% from last month",
    color: "text-green-500",
  },
  {
    title: "Total Comments",
    value: "234",
    icon: MessageSquare,
    change: "+23% from last month",
    color: "text-purple-500",
  },
  {
    title: "Total Views",
    value: "45.2K",
    icon: Eye,
    change: "+34% from last month",
    color: "text-orange-500",
  },
];

const recentPosts = [
  {
    title: "10 Productivity Hacks That Will Transform Your Daily Routine",
    status: "published",
    date: "Jan 15, 2024",
    views: "2.4K",
  },
  {
    title: "The Ultimate Guide to Building Wealth in Your 20s",
    status: "published",
    date: "Jan 12, 2024",
    views: "3.1K",
  },
  {
    title: "Mindfulness Practices for a Balanced Life",
    status: "draft",
    date: "Jan 10, 2024",
    views: "-",
  },
  {
    title: "Top 10 Tools Every Remote Worker Needs",
    status: "published",
    date: "Jan 8, 2024",
    views: "1.8K",
  },
];

interface AnalyticsData {
  overview: {
    totalPosts: number;
    publishedPosts: number;
    draftPosts: number;
    totalCategories: number;
    totalMessages: number;
    totalSubscribers: number;
    totalAdmins: number;
    totalViews: number;
  };
  recentPosts: any[];
  topPosts: any[];
  messagesStats: {
    new: number;
    read: number;
    total: number;
  };
}

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}/admin/analytics`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const result = await res.json();
          setAnalytics(result.data);
        }
      } catch (error) {
        console.error("Error fetching analytics:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalytics();
  }, []);
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.name || "Admin"}! 👋</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your blog today.</p>
        </div>
      </div>

      {/* Stats Grid */}
      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="animate-pulse space-y-2">
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                  <div className="h-8 bg-muted rounded w-3/4"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : analytics ? (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
                  <FileText className="h-5 w-5 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.overview.publishedPosts}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {analytics.overview.draftPosts} drafts
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                  <Eye className="h-5 w-5 text-orange-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{(analytics.overview.totalViews / 1000).toFixed(1)}K</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Across all posts
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Subscribers</CardTitle>
                  <Users className="h-5 w-5 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.overview.totalSubscribers}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Newsletter subscribers
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Messages</CardTitle>
                  <MessageSquare className="h-5 w-5 text-purple-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.messagesStats.new}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    New messages
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Recent Posts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Posts</CardTitle>
                <Link href="/admin/posts">
                  <Button variant="outline" size="sm">View All</Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="relative overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs uppercase bg-muted/50">
                      <tr>
                        <th className="px-6 py-3">Title</th>
                        <th className="px-6 py-3">Category</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Views</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analytics.recentPosts.map((post, index) => (
                        <tr
                          key={index}
                          className="bg-background border-b hover:bg-muted/50"
                        >
                          <td className="px-6 py-4 font-medium">
                            <Link href={`/blog/${post.slug}`} target="_blank" className="hover:text-primary">
                              {post.title}
                            </Link>
                          </td>
                          <td className="px-6 py-4">{post.category?.name || "Uncategorized"}</td>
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
                          <td className="px-6 py-4">{post.views || 0}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Top Posts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Posts 🏆</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.topPosts.map((post, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-medium">{post.title}</h4>
                          <p className="text-sm text-muted-foreground">{post.category?.name || "Uncategorized"}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Eye className="h-4 w-4 text-muted-foreground" />
                        <span className="font-semibold">{post.views || 0}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Unable to load analytics. Please try again later.</p>
        </div>
      )}
    </div>
  );
}
