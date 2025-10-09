"use client";

import { motion } from "framer-motion";
import { Trophy, Award, Star, Zap, Target, Users, Brain, Rocket, Crown, Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface AchievementsProps {
  achievements: Achievement[];
}

const iconMap: Record<string, any> = {
  trophy: Trophy,
  award: Award,
  star: Star,
  zap: Zap,
  target: Target,
  users: Users,
  brain: Brain,
  rocket: Rocket,
  crown: Crown,
  flame: Flame
};

export function Achievements({ achievements }: AchievementsProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  const getRarityConfig = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return {
          gradient: 'from-yellow-400 via-orange-500 to-red-500',
          glow: 'shadow-[0_0_30px_rgba(251,191,36,0.5)]',
          border: 'border-yellow-500',
          bg: 'bg-yellow-500/10'
        };
      case 'epic':
        return {
          gradient: 'from-purple-400 via-pink-500 to-purple-600',
          glow: 'shadow-[0_0_20px_rgba(168,85,247,0.5)]',
          border: 'border-purple-500',
          bg: 'bg-purple-500/10'
        };
      case 'rare':
        return {
          gradient: 'from-blue-400 to-cyan-500',
          glow: 'shadow-[0_0_15px_rgba(59,130,246,0.5)]',
          border: 'border-blue-500',
          bg: 'bg-blue-500/10'
        };
      default:
        return {
          gradient: 'from-gray-400 to-gray-500',
          glow: 'shadow-[0_0_10px_rgba(156,163,175,0.3)]',
          border: 'border-gray-500',
          bg: 'bg-gray-500/10'
        };
    }
  };

  const earnedCount = achievements.filter(a => a.earned).length;
  const totalCount = achievements.length;
  const completionPercentage = (earnedCount / totalCount) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold mb-1">Achievements & Badges</h2>
        <p className="text-muted-foreground">Unlock badges as you grow on StartVal</p>
      </div>

      {/* Progress Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="glass-card relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10" />
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold mb-1">Achievement Progress</h3>
                <p className="text-sm text-muted-foreground">
                  {earnedCount} of {totalCount} badges earned
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-gradient">{Math.round(completionPercentage)}%</div>
                <p className="text-xs text-muted-foreground">Complete</p>
              </div>
            </div>
            <div className="h-3 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-500 to-purple-600"
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {achievements.map((achievement, index) => {
          const Icon = iconMap[achievement.icon] || Trophy;
          const rarityConfig = getRarityConfig(achievement.rarity);
          
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: achievement.earned ? 1.05 : 1 }}
            >
              <Card className={`glass-card-hover h-full relative overflow-hidden ${
                achievement.earned ? rarityConfig.glow : 'opacity-50'
              }`}>
                <CardContent className="p-6 text-center">
                  {/* Rarity Badge */}
                  {achievement.earned && (
                    <Badge
                      className={`absolute top-2 right-2 text-xs ${rarityConfig.bg} ${rarityConfig.border}`}
                    >
                      {achievement.rarity}
                    </Badge>
                  )}

                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${rarityConfig.gradient} flex items-center justify-center ${
                      achievement.earned ? '' : 'grayscale'
                    }`}
                    animate={achievement.earned ? {
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.1, 1]
                    } : {}}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </motion.div>

                  {/* Title */}
                  <h3 className={`font-bold mb-2 ${
                    achievement.earned ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {achievement.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                    {achievement.description}
                  </p>

                  {/* Status */}
                  {achievement.earned ? (
                    <div className="text-xs text-cyan-400 font-medium">
                      Earned {achievement.earnedDate}
                    </div>
                  ) : (
                    <div className="text-xs text-muted-foreground">
                      🔒 Locked
                    </div>
                  )}

                  {/* Glow effect for earned badges */}
                  {achievement.earned && (
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${rarityConfig.gradient} opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none`}
                      animate={{
                        opacity: [0, 0.1, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 1
                      }}
                    />
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Confetti Animation (Mock) */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                backgroundColor: `hsl(${Math.random() * 360}, 70%, 60%)`
              }}
              animate={{
                y: ['0vh', '110vh'],
                x: [0, (Math.random() - 0.5) * 200],
                rotate: [0, Math.random() * 720],
                opacity: [1, 0]
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                ease: 'easeOut'
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
