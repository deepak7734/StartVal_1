"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Eye, Heart, Calendar, Edit, Trash2, Lightbulb } from "lucide-react";
import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuthStore, useIdeasStore } from "@/lib/store";

export default function Ideas() {
  const { isAuthenticated, user } = useAuthStore();
  const { ideas: userIdeas, deleteIdea } = useIdeasStore();

  useEffect(() => {
    if (isAuthenticated) {
      // fetchUserIdeas(); // This line was removed as per the edit hint
    }
  }, [isAuthenticated]);

  const handleDeleteIdea = async (id: string) => {
    if (confirm("Are you sure you want to delete this idea?")) {
      await deleteIdea(id);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="text-center py-8">
            <h2 className="text-2xl font-bold mb-2">Access Required</h2>
            <p className="text-muted-foreground mb-4">
              Please sign in to manage your ideas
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
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Your Ideas
            </h1>
            <p className="text-muted-foreground">
              Manage and track your startup ideas
            </p>
          </div>
          <Button asChild className="button-gradient">
            <Link href="/ideas/new">
              <Plus className="h-4 w-4 mr-2" />
              New Idea
            </Link>
          </Button>
        </motion.div>

        {/* Ideas List */}
        {userIdeas.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card>
              <CardContent className="text-center py-16">
                <Lightbulb className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">No ideas yet</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Start your entrepreneurial journey by submitting your first startup idea. 
                  Get feedback from the community and validate your concepts.
                </p>
                <Button asChild className="button-gradient">
                  <Link href="/ideas/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Submit Your First Idea
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {userIdeas.map((idea, index) => (
              <motion.div
                key={idea.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="card-hover">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle className="text-xl">{idea.title}</CardTitle>
                          <Badge variant="secondary">{idea.category}</Badge>
                        </div>
                        <p className="text-muted-foreground mb-3">
                          {idea.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {idea.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-6 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Heart className="h-4 w-4" />
                            <span>{idea.likes} likes</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            <span>{idea.views} views</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>Created {new Date(idea.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/ideas/${idea.id}/edit`}>
                            <Edit className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDeleteIdea(idea.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}