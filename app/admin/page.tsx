"use client";

import { motion } from "framer-motion";
import { FileText, Image, MessageSquare, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.change}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Posts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs uppercase bg-muted/50">
                  <tr>
                    <th className="px-6 py-3">Title</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Views</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPosts.map((post, index) => (
                    <tr
                      key={index}
                      className="bg-background border-b hover:bg-muted/50"
                    >
                      <td className="px-6 py-4 font-medium">
                        {post.title}
                      </td>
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
                      <td className="px-6 py-4">{post.date}</td>
                      <td className="px-6 py-4">{post.views}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
