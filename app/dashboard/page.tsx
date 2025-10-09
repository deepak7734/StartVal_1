"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Lightbulb, 
  Plus,
  Eye,
  Heart,
  MessageCircle,
  Calendar,
  Target,
  Zap
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuthStore, useIdeasStore } from "@/lib/store";
import Link from "next/link";

const stats = [
  {
    title: "Total Ideas",
    value: "12",
    change: "+2 this week",
    icon: Lightbulb,
    color: "bg-blue-500/10 text-blue-500"
  },
  {
    title: "Total Likes",
    value: "147",
    change: "+23 this week",
    icon: Heart,
    color: "bg-red-500/10 text-red-500"
  },
  {
    title: "Profile Views",
    value: "1.2K",
    change: "+15% this month",
    icon: Eye,
    color: "bg-green-500/10 text-green-500"
  },
  {
    title: "Engagements",
    value: "89",
    change: "+12 this week",
    icon: MessageCircle,
    color: "bg-purple-500/10 text-purple-500"
  }
];

const quickActions = [
  {
    title: "Submit New Idea",
    description: "Share your latest startup concept with the community",
    icon: Plus,
    href: "/ideas/new",
    color: "bg-blue-500/10 text-blue-500"
  },
  {
    title: "View Analytics",
    description: "Get detailed insights on your idea performance",
    icon: BarChart3,
    href: "/analytics",
    color: "bg-green-500/10 text-green-500"
  },
  {
    title: "Discover Ideas",
    description: "Explore trending ideas from the community",
    icon: Target,
    href: "/discover",
    color: "bg-purple-500/10 text-purple-500"
  }
];

export default function Dashboard() {
  const { isAuthenticated, user } = useAuthStore();
  const { ideas: userIdeas } = useIdeasStore();
  // If you have a fetchUserIdeas function, implement it in useIdeasStore or remove the call

  useEffect(() => {
    if (isAuthenticated) {
      // The original code had fetchUserIdeas() here, but it's not defined in useAppStore.
      // Assuming it should be fetched from useIdeasStore or removed if not needed.
      // For now, removing it as it's not part of the new store structure.
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="text-center py-8">
            <h2 className="text-2xl font-bold mb-2">Access Required</h2>
            <p className="text-muted-foreground mb-4">
              Please sign in to access your dashboard
            </p>
            <Button asChild className="button-gradient">
              <Link href="/login">Sign In</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your startup ideas
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="card-hover">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          {stat.title}
                        </p>
                        <p className="text-2xl font-bold mt-1">{stat.value}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {stat.change}
                        </p>
                      </div>
                      <div className={`p-3 rounded-full ${stat.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card key={action.title} className="card-hover cursor-pointer">
                  <CardContent className="p-6">
                    <Link href={action.href} className="block">
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${action.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </motion.div>

        {/* Recent Ideas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Your Recent Ideas</h2>
            <Button variant="outline" asChild>
              <Link href="/ideas">View All</Link>
            </Button>
          </div>

          {userIdeas.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Lightbulb className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No ideas yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start by submitting your first startup idea to get feedback from the community
                </p>
                <Button asChild className="button-gradient">
                  <Link href="/ideas/new">Submit Your First Idea</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {userIdeas.slice(0, 3).map((idea) => (
                <Card key={idea.id} className="card-hover">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold">{idea.title}</h3>
                          <Badge variant="secondary">{idea.category}</Badge>
                        </div>
                        <p className="text-muted-foreground mb-3 line-clamp-2">
                          {idea.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Heart className="h-4 w-4" />
                            <span>{idea.likes}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            <span>{idea.views}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(idea.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}