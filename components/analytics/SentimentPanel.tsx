"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Smile, Meh, Frown, PieChart, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface SentimentPanelProps {
  sentiments: {
    positive: number;
    neutral: number;
    negative: number;
  };
}

export function SentimentPanel({ sentiments }: SentimentPanelProps) {
  const [viewType, setViewType] = useState<'bar' | 'gauge'>('bar');

  const sentimentItems = [
    {
      label: "Positive",
      value: sentiments.positive,
      icon: Smile,
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-500/20",
      textColor: "text-green-400",
      emoji: "😊"
    },
    {
      label: "Neutral",
      value: sentiments.neutral,
      icon: Meh,
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-500/20",
      textColor: "text-yellow-400",
      emoji: "😐"
    },
    {
      label: "Negative",
      value: sentiments.negative,
      icon: Frown,
      color: "from-red-500 to-pink-600",
      bgColor: "bg-red-500/20",
      textColor: "text-red-400",
      emoji: "😞"
    }
  ];

  const totalSentiment = sentiments.positive + sentiments.neutral + sentiments.negative;
  const dominantSentiment = sentiments.positive > 50 ? 'Positive' : sentiments.negative > 50 ? 'Negative' : 'Neutral';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
                <PieChart className="h-5 w-5 text-white" />
              </div>
              Sentiment Analysis
            </CardTitle>
            
            {/* View Toggle */}
            <div className="flex gap-2">
              <Button
                variant={viewType === 'bar' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewType('bar')}
                className={viewType === 'bar' ? 'btn-glow' : 'glass-card-hover'}
              >
                <BarChart3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewType === 'gauge' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewType('gauge')}
                className={viewType === 'gauge' ? 'btn-glow' : 'glass-card-hover'}
              >
                <PieChart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {viewType === 'bar' ? (
            <div className="space-y-6">
              {sentimentItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center`}>
                          <span className="text-2xl">{item.emoji}</span>
                        </div>
                        <span className="font-semibold">{item.label}</span>
                      </div>
                      <span className="text-2xl font-bold">{item.value}%</span>
                    </div>
                    <div className="relative">
                      <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${item.color}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8">
              {/* Circular Gauge */}
              <div className="relative w-64 h-64 mb-6">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="128"
                    cy="128"
                    r="100"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="20"
                  />
                  {/* Positive */}
                  <motion.circle
                    cx="128"
                    cy="128"
                    r="100"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="20"
                    strokeDasharray={`${(sentiments.positive / 100) * 628} 628`}
                    strokeLinecap="round"
                    initial={{ strokeDasharray: "0 628" }}
                    animate={{ strokeDasharray: `${(sentiments.positive / 100) * 628} 628` }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                  {/* Neutral */}
                  <motion.circle
                    cx="128"
                    cy="128"
                    r="100"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="20"
                    strokeDasharray={`${(sentiments.neutral / 100) * 628} 628`}
                    strokeDashoffset={-((sentiments.positive / 100) * 628)}
                    strokeLinecap="round"
                    initial={{ strokeDasharray: "0 628" }}
                    animate={{ strokeDasharray: `${(sentiments.neutral / 100) * 628} 628` }}
                    transition={{ duration: 1, delay: 0.4 }}
                  />
                  {/* Negative */}
                  <motion.circle
                    cx="128"
                    cy="128"
                    r="100"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="20"
                    strokeDasharray={`${(sentiments.negative / 100) * 628} 628`}
                    strokeDashoffset={-(((sentiments.positive + sentiments.neutral) / 100) * 628)}
                    strokeLinecap="round"
                    initial={{ strokeDasharray: "0 628" }}
                    animate={{ strokeDasharray: `${(sentiments.negative / 100) * 628} 628` }}
                    transition={{ duration: 1, delay: 0.6 }}
                  />
                </svg>
                
                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.8, delay: 0.8 }}
                    className="text-center"
                  >
                    <p className="text-sm text-muted-foreground mb-1">Overall</p>
                    <p className="text-2xl font-bold text-gradient">{dominantSentiment}</p>
                  </motion.div>
                </div>
              </div>

              {/* Legend */}
              <div className="flex gap-6">
                {sentimentItems.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${item.color}`} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Overall Sentiment Badge */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Overall Sentiment:</span>
              <div className={`px-4 py-2 rounded-full ${
                dominantSentiment === 'Positive' ? 'bg-green-500/20 text-green-400' :
                dominantSentiment === 'Negative' ? 'bg-red-500/20 text-red-400' :
                'bg-yellow-500/20 text-yellow-400'
              } font-semibold`}>
                {dominantSentiment}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
