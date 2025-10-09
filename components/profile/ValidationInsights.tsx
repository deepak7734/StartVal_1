"use client";

import { motion } from "framer-motion";
import { TrendingUp, Brain, Target, Zap, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface ValidationInsightsProps {
  insights: {
    successPrediction: number;
    sentiment: {
      positive: number;
      neutral: number;
      negative: number;
    };
    totalResponses: number;
    averageScore: number;
    recommendations: string[];
  };
}

export function ValidationInsights({ insights }: ValidationInsightsProps) {
  const stats = [
    {
      icon: Brain,
      title: "AI Success Prediction",
      value: `${insights.successPrediction}%`,
      description: "Based on validation data",
      color: "from-cyan-500 to-blue-600",
      progress: insights.successPrediction
    },
    {
      icon: Target,
      title: "Average Validation Score",
      value: `${insights.averageScore}/10`,
      description: "From user feedback",
      color: "from-purple-500 to-pink-600",
      progress: (insights.averageScore / 10) * 100
    },
    {
      icon: TrendingUp,
      title: "Total Responses",
      value: insights.totalResponses.toString(),
      description: "Across all surveys",
      color: "from-green-500 to-emerald-600",
      progress: Math.min((insights.totalResponses / 100) * 100, 100)
    }
  ];

  const getSentimentColor = (type: string) => {
    switch (type) {
      case 'positive':
        return 'bg-green-500';
      case 'neutral':
        return 'bg-yellow-500';
      case 'negative':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold mb-1">Validation Insights</h2>
        <p className="text-muted-foreground">AI-powered analytics for your startup ideas</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="glass-card-hover h-full relative overflow-hidden group">
                <CardContent className="p-6">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    {stat.title}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-4">
                    <motion.span
                      className="text-3xl font-bold"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    >
                      {stat.value}
                    </motion.span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">
                    {stat.description}
                  </p>

                  {/* Progress Bar */}
                  <Progress value={stat.progress} className="h-2" />

                  {/* Glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none`} />
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Sentiment Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="glass-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-5 w-5 text-cyan-400" />
              <h3 className="text-lg font-semibold">Sentiment Analysis</h3>
            </div>

            <div className="space-y-4">
              {/* Sentiment Bars */}
              <div className="space-y-3">
                {Object.entries(insights.sentiment).map(([type, value]) => (
                  <div key={type}>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="capitalize text-muted-foreground">{type}</span>
                      <span className="font-semibold">{value}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full ${getSentimentColor(type)}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${value}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Overall Sentiment Badge */}
              <div className="pt-4 border-t border-white/10">
                <Badge className="bg-green-500/20 border-green-500 text-green-400">
                  Overall: {insights.sentiment.positive > 50 ? 'Positive' : insights.sentiment.negative > 50 ? 'Negative' : 'Neutral'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* AI Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card className="glass-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="h-5 w-5 text-purple-400" />
              <h3 className="text-lg font-semibold">AI Recommendations</h3>
            </div>

            <div className="space-y-3">
              {insights.recommendations.map((recommendation, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <AlertCircle className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">{recommendation}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
