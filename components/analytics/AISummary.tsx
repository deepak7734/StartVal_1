"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, RefreshCw, Copy, Download, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AISummaryProps {
  summary: string;
  onRegenerate?: () => void;
}

export function AISummary({ summary, onRegenerate }: AISummaryProps) {
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    onRegenerate?.();
    setIsRegenerating(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <Card className="glass-card relative overflow-hidden border-cyan-500/30">
        {/* Glowing border animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 opacity-50 blur-xl" />
        
        <CardHeader className="relative z-10">
          <CardTitle className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="text-gradient">AI-Generated Summary</span>
          </CardTitle>
        </CardHeader>

        <CardContent className="relative z-10">
          <AnimatePresence mode="wait">
            {isRegenerating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-cyan-500/20 rounded-full" />
                  <div className="absolute inset-0 w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground animate-pulse">
                  AI is analyzing your data...
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="glass-card p-6 mb-4">
                  <p className="text-lg leading-relaxed">{summary}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={handleRegenerate}
                    variant="outline"
                    className="glass-card-hover"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Regenerate Summary
                  </Button>

                  <Button
                    onClick={handleCopy}
                    variant="outline"
                    className="glass-card-hover"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 mr-2 text-green-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 mr-2" />
                        Copy Summary
                      </>
                    )}
                  </Button>

                  <Button
                    variant="outline"
                    className="glass-card-hover"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export as PDF
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>

        {/* Animated glow effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0"
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </Card>
    </motion.div>
  );
}
