"use client";

import { motion } from "framer-motion";
import { Plus, Eye, TrendingUp, Calendar, Sparkles, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface Idea {
  id: string;
  title: string;
  domain: string;
  stage: string;
  created: string;
  questions: number;
  responses: number;
  active: boolean;
  targetResponses: number;
}

interface MyIdeasProps {
  ideas: Idea[];
  onViewDetails?: (id: string) => void;
  onGenerateQuestions?: (id: string) => void;
  onCreateNew?: () => void;
}

export function MyIdeas({ ideas, onViewDetails, onGenerateQuestions, onCreateNew }: MyIdeasProps) {
  const getStageColor = (stage: string) => {
    switch (stage.toLowerCase()) {
      case 'concept':
        return 'bg-purple-500/20 border-purple-500 text-purple-400';
      case 'prototype':
        return 'bg-blue-500/20 border-blue-500 text-blue-400';
      case 'mvp':
        return 'bg-cyan-500/20 border-cyan-500 text-cyan-400';
      case 'scaling':
        return 'bg-green-500/20 border-green-500 text-green-400';
      default:
        return 'bg-gray-500/20 border-gray-500 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-1">My Ideas</h2>
          <p className="text-muted-foreground">Track and manage your startup ideas</p>
        </div>
        <Button onClick={onCreateNew} className="btn-glow">
          <Plus className="h-4 w-4 mr-2" />
          New Idea
        </Button>
      </div>

      {/* Ideas Grid */}
      {ideas.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-12 text-center"
        >
          <Sparkles className="h-16 w-16 mx-auto mb-4 text-cyan-400 opacity-50" />
          <h3 className="text-xl font-semibold mb-2">No ideas yet</h3>
          <p className="text-muted-foreground mb-6">
            Start your validation journey by creating your first idea
          </p>
          <Button onClick={onCreateNew} className="btn-glow">
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Idea
          </Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ideas.map((idea, index) => {
            const progress = (idea.responses / idea.targetResponses) * 100;
            
            return (
              <motion.div
                key={idea.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass-card-hover h-full relative overflow-hidden group">
                  {/* Active indicator */}
                  {idea.active && (
                    <div className="absolute top-4 right-4 z-10">
                      <div className="relative">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                        <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping" />
                      </div>
                    </div>
                  )}

                  <CardContent className="p-6">
                    {/* Header */}
                    <div className="mb-4">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="text-xl font-bold group-hover:text-cyan-400 transition-colors line-clamp-2">
                          {idea.title}
                        </h3>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">
                          {idea.domain}
                        </Badge>
                        <Badge className={`text-xs ${getStageColor(idea.stage)}`}>
                          {idea.stage}
                        </Badge>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="space-y-4 mb-6">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Validation Progress</span>
                        <span className="font-semibold">
                          {idea.responses}/{idea.targetResponses} responses
                        </span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Sparkles className="h-4 w-4 text-cyan-400" />
                          <span className="text-muted-foreground">{idea.questions} questions</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-cyan-400" />
                          <span className="text-muted-foreground">{idea.created}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        onClick={() => onViewDetails?.(idea.id)}
                        variant="outline"
                        size="sm"
                        className="flex-1 glass-card-hover"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button
                        onClick={() => onGenerateQuestions?.(idea.id)}
                        size="sm"
                        className="btn-glow-secondary"
                      >
                        <Sparkles className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
