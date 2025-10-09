"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuthStore } from "@/lib/store";
import Link from "next/link";
import { toast } from "sonner";

// Import analytics components
import { SurveyOverview } from "@/components/analytics/SurveyOverview";
import { ResponseCharts } from "@/components/analytics/ResponseCharts";
import { AISummary } from "@/components/analytics/AISummary";
import { SentimentPanel } from "@/components/analytics/SentimentPanel";
import { ActionableInsights } from "@/components/analytics/ActionableInsights";

// Mock data
const mockAnalyticsData = {
  surveyTitle: "AI Fitness App Validation",
  dateCreated: "October 15, 2025",
  responsesCount: 120,
  completionRate: 87,
  targetResponses: 150,
  sentiments: { 
    positive: 68, 
    neutral: 22, 
    negative: 10 
  },
  keywords: ["AI coach", "subscription", "motivation", "tracking", "price"],
  aiSummary: "Most respondents liked the AI coaching feature but found the subscription price slightly high. Engagement features received strong approval. 72% of respondents support your idea with high enthusiasm for personalized workout plans.",
  actionableInsights: [
    "Add a freemium tier to attract hesitant users.",
    "Highlight unique AI features in marketing materials.",
    "Simplify onboarding flow for faster adoption.",
    "Consider offering a 14-day free trial period.",
    "Emphasize data privacy and security in communications."
  ]
};

export default function Analytics() {
  const { isAuthenticated } = useAuthStore();
  const [data, setData] = useState(mockAnalyticsData);

  const handleRegenerateSummary = () => {
    toast.success("AI summary regenerated!");
  };

  const handleRefreshInsights = () => {
    toast.success("New insights generated!");
  };

  const handleDownloadReport = () => {
    toast.success("Report download started!");
  };

  const handleShareAnalytics = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Analytics link copied to clipboard!");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen animated-bg flex items-center justify-center p-4">
        <Card className="glass-card max-w-md w-full">
          <CardContent className="text-center py-12">
            <h2 className="text-2xl font-bold mb-2">Access Required</h2>
            <p className="text-muted-foreground mb-6">
              Please sign in to view your analytics
            </p>
            <Button asChild className="btn-glow">
              <Link href="/login">Sign In</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen animated-bg relative">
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
        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-end gap-3 mb-6"
        >
          <Button onClick={handleShareAnalytics} variant="outline" className="glass-card-hover">
            <Share2 className="h-4 w-4 mr-2" />
            Share Analytics
          </Button>
          <Button onClick={handleDownloadReport} className="btn-glow">
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
        </motion.div>

        {/* Survey Overview Header */}
        <SurveyOverview
          surveyTitle={data.surveyTitle}
          dateCreated={data.dateCreated}
          responsesCount={data.responsesCount}
          completionRate={data.completionRate}
          targetResponses={data.targetResponses}
        />

        {/* Response Charts */}
        <div className="mb-8">
          <ResponseCharts sentiments={data.sentiments} />
        </div>

        {/* AI Summary Section */}
        <div className="mb-8">
          <AISummary 
            summary={data.aiSummary}
            onRegenerate={handleRegenerateSummary}
          />
        </div>

        {/* Sentiment Analysis Panel */}
        <div className="mb-8">
          <SentimentPanel sentiments={data.sentiments} />
        </div>

        {/* Actionable Insights */}
        <div className="mb-8">
          <ActionableInsights 
            insights={data.actionableInsights}
            onRefresh={handleRefreshInsights}
          />
        </div>
      </div>
    </div>
  );
}