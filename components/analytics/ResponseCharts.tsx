"use client";

import { motion } from "framer-motion";
import { PieChart, Pie, BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ResponseChartsProps {
  sentiments: {
    positive: number;
    neutral: number;
    negative: number;
  };
  questionResponses?: Array<{
    question: string;
    responses: number;
  }>;
}

const SENTIMENT_COLORS = {
  positive: "#10b981",
  neutral: "#f59e0b",
  negative: "#ef4444"
};

export function ResponseCharts({ sentiments, questionResponses }: ResponseChartsProps) {
  const sentimentData = [
    { name: "Positive", value: sentiments.positive, color: SENTIMENT_COLORS.positive },
    { name: "Neutral", value: sentiments.neutral, color: SENTIMENT_COLORS.neutral },
    { name: "Negative", value: sentiments.negative, color: SENTIMENT_COLORS.negative }
  ];

  const defaultQuestionData = questionResponses || [
    { question: "Q1", responses: 95 },
    { question: "Q2", responses: 87 },
    { question: "Q3", responses: 92 },
    { question: "Q4", responses: 78 },
    { question: "Q5", responses: 85 }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Sentiment Pie Chart */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="glass-card h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              Sentiment Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Question Response Bar Chart */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="glass-card h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              Response Count per Question
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={defaultQuestionData}>
                <XAxis dataKey="question" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(17, 25, 40, 0.95)', 
                    border: '1px solid rgba(0, 224, 255, 0.3)',
                    borderRadius: '8px'
                  }}
                />
                <Bar 
                  dataKey="responses" 
                  fill="url(#colorGradient)" 
                  radius={[8, 8, 0, 0]}
                  animationBegin={200}
                  animationDuration={800}
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00E0FF" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
