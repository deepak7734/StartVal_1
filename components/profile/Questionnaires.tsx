"use client";

import { motion } from "framer-motion";
import { Copy, ExternalLink, Eye, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

interface Questionnaire {
  id: string;
  ideaTitle: string;
  questionCount: number;
  link: string;
  responses: number;
  status: 'active' | 'closed';
  createdDate: string;
}

interface QuestionnairesProps {
  questionnaires: Questionnaire[];
  onViewResponses?: (id: string) => void;
}

export function Questionnaires({ questionnaires, onViewResponses }: QuestionnairesProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = (id: string, link: string) => {
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold mb-1">Generated Questionnaires</h2>
        <p className="text-muted-foreground">Share your validation surveys and track responses</p>
      </div>

      {/* Questionnaires List */}
      {questionnaires.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-12 text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-cyan-500/10 flex items-center justify-center">
            <ExternalLink className="h-8 w-8 text-cyan-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No questionnaires yet</h3>
          <p className="text-muted-foreground">
            Generate your first AI-powered questionnaire to start validating your ideas
          </p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {questionnaires.map((questionnaire, index) => (
            <motion.div
              key={questionnaire.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="glass-card-hover group">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Left Section */}
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-1 group-hover:text-cyan-400 transition-colors">
                            {questionnaire.ideaTitle}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <span>{questionnaire.questionCount} questions</span>
                            <span>•</span>
                            <span>{questionnaire.responses} responses</span>
                            <span>•</span>
                            <span>{questionnaire.createdDate}</span>
                          </div>
                        </div>
                        
                        {/* Status Badge */}
                        <Badge
                          className={`${
                            questionnaire.status === 'active'
                              ? 'bg-green-500/20 border-green-500 text-green-400'
                              : 'bg-gray-500/20 border-gray-500 text-gray-400'
                          }`}
                        >
                          {questionnaire.status === 'active' && (
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                          )}
                          {questionnaire.status === 'active' ? 'Active' : 'Closed'}
                        </Badge>
                      </div>

                      {/* Link Preview */}
                      <div className="glass-card px-3 py-2 text-sm text-cyan-400 font-mono truncate">
                        {questionnaire.link}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleCopyLink(questionnaire.id, questionnaire.link)}
                        variant="outline"
                        size="sm"
                        className="glass-card-hover relative"
                      >
                        {copiedId === questionnaire.id ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 mr-2 text-green-400" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy Link
                          </>
                        )}
                      </Button>
                      
                      <Button
                        onClick={() => onViewResponses?.(questionnaire.id)}
                        size="sm"
                        className="btn-glow"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Responses
                      </Button>
                    </div>
                  </div>

                  {/* Active Survey Indicator */}
                  {questionnaire.status === 'active' && (
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
                        <span>Collecting responses...</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
