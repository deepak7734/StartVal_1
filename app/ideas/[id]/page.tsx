"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Heart, 
  Eye, 
  Calendar, 
  User, 
  MessageCircle, 
  Share2, 
  Edit,
  Brain,
  Target,
  TrendingUp,
  Users,
  DollarSign
} from "lucide-react";
import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useAuthStore } from "@/lib/store";

export default function IdeaDetail() {
  const params = useParams();
  const { isAuthenticated, user } = useAuthStore();
  const [idea, setIdea] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadIdea();
  }, [params.id]);

  const loadIdea = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock idea data
      const mockIdea = {
        id: params.id,
        title: "AI-Powered Fitness Coach",
        description: "A personalized fitness app that uses AI to create custom workout plans and provide real-time form corrections using computer vision technology.",
        category: "Health & Fitness",
        tags: ["AI", "Fitness", "Health", "Mobile App", "Computer Vision"],
        author: {
          id: "user1",
          name: "Sarah Johnson",
          avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
        },
        likes: 47,
        views: 234,
        createdAt: new Date("2024-01-15"),
        updatedAt: new Date("2024-01-15"),
        isLiked: false,
        targetAudience: "Fitness enthusiasts aged 25-45 who want personalized workout guidance",
        problemStatement: "Many people struggle with proper form during workouts and lack personalized guidance",
        solution: "AI-powered app that provides real-time form correction and personalized workout plans",
        businessModel: "Freemium model with premium AI coaching features",
        marketSize: "Global fitness app market valued at $4.4 billion",
        competitiveAdvantage: "Advanced computer vision for real-time form analysis"
      };
      
      setIdea(mockIdea);
    } catch (error) {
      console.error("Failed to load idea:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Idea Not Found</h2>
          <p className="text-muted-foreground">The idea you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const isOwner = isAuthenticated && user?.id === idea.author.id;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="h-10 w-10">
                    {idea.author?.avatar ? (
                      <AvatarImage src={idea.author.avatar} alt={idea.author.name || 'User'} />
                    ) : null}
                    <AvatarFallback>
                      {idea.author?.name ? idea.author.name.split(" ").map((n: string) => n[0]).join("").toUpperCase() : "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{idea.author?.name}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      {idea.createdAt.toLocaleDateString()}
                    </div>
                  </div>
                  <Badge variant="secondary">{idea.category}</Badge>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{idea.title}</h1>
                <p className="text-xl text-muted-foreground">{idea.description}</p>
              </div>
              
              {isOwner && (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/ideas/${idea.id}/edit`}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Link>
                  </Button>
                </div>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {idea.tags.map((tag: string) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Stats and Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Heart className="h-4 w-4" />
                  <span>{idea.likes}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Eye className="h-4 w-4" />
                  <span>{idea.views}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MessageCircle className="h-4 w-4" />
                  <span>12 comments</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button size="sm" className="button-gradient">
                  <Heart className="h-4 w-4 mr-2" />
                  Like
                </Button>
                {isAuthenticated && (
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/ideas/${idea.id}/questionnaire`}>
                      <Brain className="h-4 w-4 mr-2" />
                      AI Questionnaire
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Problem & Solution
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Problem Statement</h4>
                    <p className="text-muted-foreground">{idea.problemStatement}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Solution</h4>
                    <p className="text-muted-foreground">{idea.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Target Audience</h4>
                    <p className="text-muted-foreground">{idea.targetAudience}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Business Model
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Revenue Model</h4>
                    <p className="text-muted-foreground">{idea.businessModel}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Market Size</h4>
                    <p className="text-muted-foreground">{idea.marketSize}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Competitive Advantage</h4>
                    <p className="text-muted-foreground">{idea.competitiveAdvantage}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    AI Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href={`/ideas/${idea.id}/questionnaire`}>
                      <Target className="h-4 w-4 mr-2" />
                      Validation Questionnaire
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Market Analysis
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Competitor Research
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Similar Ideas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-muted/50">
                      <h4 className="font-medium text-sm">Smart Home Gym</h4>
                      <p className="text-xs text-muted-foreground">AI-powered home fitness equipment</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <h4 className="font-medium text-sm">Nutrition AI Coach</h4>
                      <p className="text-xs text-muted-foreground">Personalized meal planning with AI</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}