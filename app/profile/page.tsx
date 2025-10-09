"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lightbulb, FileText, BarChart3, Users, Award, Settings } from "lucide-react";
import { useAuthStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Import profile components
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { MyIdeas } from "@/components/profile/MyIdeas";
import { Questionnaires } from "@/components/profile/Questionnaires";
import { ValidationInsights } from "@/components/profile/ValidationInsights";
import { CommunityActivity } from "@/components/profile/CommunityActivity";
import { Achievements } from "@/components/profile/Achievements";
import { AccountSettings } from "@/components/profile/AccountSettings";

// Mock data
const mockUserData = {
  name: "Deepak Yadav",
  username: "@deepak",
  bio: "AI enthusiast & founder at StartVal. Building the future of startup validation.",
  role: "Founder",
  location: "MIT, India",
  tags: ["Founder", "Developer", "AI Enthusiast"],
  joinedDate: "Oct 2025",
  followers: 1247,
  following: 342
};

const mockIdeas = [
  {
    id: "1",
    title: "StartVal - AI Validation Platform",
    domain: "AI/Community",
    stage: "MVP",
    created: "Oct 2025",
    questions: 12,
    responses: 45,
    active: true,
    targetResponses: 100
  },
  {
    id: "2",
    title: "EcoTrack - Carbon Footprint Tracker",
    domain: "Sustainability",
    stage: "Concept",
    created: "Sep 2025",
    questions: 8,
    responses: 12,
    active: true,
    targetResponses: 50
  },
  {
    id: "3",
    title: "SkillBridge - Peer Learning Platform",
    domain: "EdTech",
    stage: "Prototype",
    created: "Aug 2025",
    questions: 15,
    responses: 78,
    active: false,
    targetResponses: 100
  }
];

const mockQuestionnaires = [
  {
    id: "1",
    ideaTitle: "StartVal - AI Validation Platform",
    questionCount: 12,
    link: "https://startval.app/survey/abc123",
    responses: 45,
    status: "active" as const,
    createdDate: "Oct 15, 2025"
  },
  {
    id: "2",
    ideaTitle: "EcoTrack - Carbon Footprint Tracker",
    questionCount: 8,
    link: "https://startval.app/survey/def456",
    responses: 12,
    status: "active" as const,
    createdDate: "Sep 28, 2025"
  }
];

const mockInsights = {
  successPrediction: 78,
  sentiment: {
    positive: 65,
    neutral: 25,
    negative: 10
  },
  totalResponses: 135,
  averageScore: 7.8,
  recommendations: [
    "Add more user-centric questions to better understand pain points",
    "Consider expanding your target audience to include enterprise customers",
    "Your validation data shows strong product-market fit in the AI/Community space"
  ]
};

const mockCommunityActivity = {
  comments: [
    {
      id: "1",
      ideaTitle: "AI-Powered Meal Planning App",
      comment: "Great concept! Have you considered integrating with grocery delivery services?",
      date: "2 days ago",
      likes: 12
    },
    {
      id: "2",
      ideaTitle: "Sustainable Fashion Marketplace",
      comment: "Love the focus on sustainability. How do you plan to verify sellers?",
      date: "1 week ago",
      likes: 8
    }
  ],
  upvotedIdeas: [
    {
      id: "1",
      title: "AI-Powered Meal Planning App",
      author: "Sarah Chen",
      domain: "HealthTech",
      date: "3 days ago"
    },
    {
      id: "2",
      title: "Remote Team Collaboration Tool",
      author: "Priya Patel",
      domain: "SaaS",
      date: "1 week ago"
    }
  ],
  mentorship: [
    {
      id: "1",
      founderName: "Alex Johnson",
      ideaTitle: "FinTech Payment Solution",
      status: "accepted" as const,
      date: "5 days ago"
    }
  ],
  stats: {
    followers: 1247,
    following: 342,
    mentorshipRequests: 5,
    ideasMentored: 12
  }
};

const mockAchievements = [
  {
    id: "1",
    title: "First Idea",
    description: "Created your first startup idea",
    icon: "lightbulb",
    earned: true,
    earnedDate: "Oct 1, 2025",
    rarity: "common" as const
  },
  {
    id: "2",
    title: "AI Validation Expert",
    description: "Generated 10+ AI questionnaires",
    icon: "brain",
    earned: true,
    earnedDate: "Oct 10, 2025",
    rarity: "rare" as const
  },
  {
    id: "3",
    title: "Community Contributor",
    description: "Helped 5+ founders with feedback",
    icon: "users",
    earned: true,
    earnedDate: "Oct 12, 2025",
    rarity: "epic" as const
  },
  {
    id: "4",
    title: "Top Idea",
    description: "Get 100+ responses on a single idea",
    icon: "trophy",
    earned: false,
    rarity: "legendary" as const
  },
  {
    id: "5",
    title: "Early Adopter",
    description: "Joined StartVal in the first month",
    icon: "rocket",
    earned: true,
    earnedDate: "Oct 1, 2025",
    rarity: "rare" as const
  },
  {
    id: "6",
    title: "Mentor Master",
    description: "Mentor 20+ founders",
    icon: "award",
    earned: false,
    rarity: "epic" as const
  }
];

export default function ProfilePage() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("ideas");

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen animated-bg flex items-center justify-center p-4">
        <Card className="glass-card max-w-md w-full">
          <CardContent className="text-center py-12">
            <h2 className="text-2xl font-bold mb-2">Access Required</h2>
            <p className="text-muted-foreground mb-6">
              Please sign in to view your profile
            </p>
            <Button asChild className="btn-glow">
              <Link href="/login">Sign In</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <main className="min-h-screen animated-bg relative">
      {/* Floating particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              background: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 10 + 10}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <ProfileHeader user={mockUserData} />

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="glass-card w-full justify-start overflow-x-auto mb-8 p-1">
            <TabsTrigger 
              value="ideas" 
              className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
            >
              <Lightbulb className="h-4 w-4 mr-2" />
              My Ideas
            </TabsTrigger>
            <TabsTrigger 
              value="questionnaires"
              className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
            >
              <FileText className="h-4 w-4 mr-2" />
              Questionnaires
            </TabsTrigger>
            <TabsTrigger 
              value="insights"
              className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Insights
            </TabsTrigger>
            <TabsTrigger 
              value="community"
              className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
            >
              <Users className="h-4 w-4 mr-2" />
              Community
            </TabsTrigger>
            <TabsTrigger 
              value="achievements"
              className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
            >
              <Award className="h-4 w-4 mr-2" />
              Achievements
            </TabsTrigger>
            <TabsTrigger 
              value="settings"
              className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ideas">
            <MyIdeas ideas={mockIdeas} />
          </TabsContent>

          <TabsContent value="questionnaires">
            <Questionnaires questionnaires={mockQuestionnaires} />
          </TabsContent>

          <TabsContent value="insights">
            <ValidationInsights insights={mockInsights} />
          </TabsContent>

          <TabsContent value="community">
            <CommunityActivity activity={mockCommunityActivity} />
          </TabsContent>

          <TabsContent value="achievements">
            <Achievements achievements={mockAchievements} />
          </TabsContent>

          <TabsContent value="settings">
            <AccountSettings onLogout={handleLogout} />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}