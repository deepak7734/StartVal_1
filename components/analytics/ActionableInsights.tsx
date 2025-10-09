"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbulb, RefreshCw, CheckCircle2, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ActionableInsightsProps {
  insights: string[];
  onRefresh?: () => void;
}

export function ActionableInsights({ insights, onRefresh }: ActionableInsightsProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    onRefresh?.();
    setIsRefreshing(false);
  };

  const toggleCheck = (index: number) => {
    setCheckedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-600 flex items-center justify-center">
                <Lightbulb className="h-5 w-5 text-white" />
              </div>
              What Should You Improve Next?
            </CardTitle>
            
            <Button
              onClick={handleRefresh}
              disabled={isRefreshing}
              variant="outline"
              size="sm"
              className="glass-card-hover"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              Get New Insights
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <AnimatePresence mode="wait">
            {isRefreshing ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <div className="relative">
                  <div className="w-12 h-12 border-4 border-yellow-500/20 rounded-full" />
                  <div className="absolute inset-0 w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground animate-pulse">
                  Generating new insights...
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {insights.map((insight, index) => {
                  const isChecked = checkedItems.has(index);
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      onClick={() => toggleCheck(index)}
                      className="cursor-pointer"
                    >
                      <Card className={`glass-card-hover h-full relative overflow-hidden transition-all ${
                        isChecked ? 'border-green-500/50 bg-green-500/5' : ''
                      }`}>
                        {/* Glow effect on hover */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity"
                          animate={{
                            x: ['-100%', '100%'],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear"
                          }}
                        />
                        
                        <CardContent className="p-6 relative z-10">
                          <div className="flex items-start gap-3">
                            <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                              isChecked 
                                ? 'bg-green-500/20 text-green-400' 
                                : 'bg-cyan-500/20 text-cyan-400'
                            }`}>
                              {isChecked ? (
                                <CheckCircle2 className="h-5 w-5" />
                              ) : (
                                <ArrowRight className="h-5 w-5" />
                              )}
                            </div>
                            <p className={`text-sm leading-relaxed ${
                              isChecked ? 'line-through text-muted-foreground' : ''
                            }`}>
                              {insight}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress Indicator */}
          {checkedItems.size > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 pt-6 border-t border-white/10"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Progress: {checkedItems.size} of {insights.length} completed
                </span>
                <span className="font-semibold text-green-400">
                  {Math.round((checkedItems.size / insights.length) * 100)}%
                </span>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
