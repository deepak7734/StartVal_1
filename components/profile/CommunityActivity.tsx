"use client";

import { motion } from "framer-motion";
import { MessageSquare, ThumbsUp, Users, Award, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

interface CommunityActivity {
  comments: Array<{
    id: string;
    ideaTitle: string;
    comment: string;
    date: string;
    likes: number;
  }>;
  upvotedIdeas: Array<{
    id: string;
    title: string;
    author: string;
    domain: string;
    date: string;
  }>;
  mentorship: Array<{
    id: string;
    founderName: string;
    founderAvatar?: string;
    ideaTitle: string;
    status: 'pending' | 'accepted' | 'completed';
    date: string;
  }>;
  stats: {
    followers: number;
    following: number;
    mentorshipRequests: number;
    ideasMentored: number;
  };
}

interface CommunityActivityProps {
  activity: CommunityActivity;
}

export function CommunityActivity({ activity }: CommunityActivityProps) {
  const stats = [
    {
      icon: Users,
      label: "Followers",
      value: activity.stats.followers,
      color: "text-cyan-400"
    },
    {
      icon: Users,
      label: "Following",
      value: activity.stats.following,
      color: "text-blue-400"
    },
    {
      icon: MessageSquare,
      label: "Mentorship Requests",
      value: activity.stats.mentorshipRequests,
      color: "text-purple-400"
    },
    {
      icon: Award,
      label: "Ideas Mentored",
      value: activity.stats.ideasMentored,
      color: "text-green-400"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 border-yellow-500 text-yellow-400';
      case 'accepted':
        return 'bg-blue-500/20 border-blue-500 text-blue-400';
      case 'completed':
        return 'bg-green-500/20 border-green-500 text-green-400';
      default:
        return 'bg-gray-500/20 border-gray-500 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold mb-1">Community Activity</h2>
        <p className="text-muted-foreground">Your interactions and contributions</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="glass-card-hover">
                <CardContent className="p-4 text-center">
                  <Icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Activity Tabs */}
      <Tabs defaultValue="comments" className="w-full">
        <TabsList className="glass-card w-full justify-start overflow-x-auto">
          <TabsTrigger value="comments" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
            <MessageSquare className="h-4 w-4 mr-2" />
            Comments
          </TabsTrigger>
          <TabsTrigger value="upvoted" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
            <ThumbsUp className="h-4 w-4 mr-2" />
            Upvoted
          </TabsTrigger>
          <TabsTrigger value="mentorship" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
            <Award className="h-4 w-4 mr-2" />
            Mentorship
          </TabsTrigger>
        </TabsList>

        {/* Comments Tab */}
        <TabsContent value="comments" className="space-y-4 mt-6">
          {activity.comments.length === 0 ? (
            <Card className="glass-card">
              <CardContent className="p-12 text-center">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">No comments yet</p>
              </CardContent>
            </Card>
          ) : (
            activity.comments.map((comment, index) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="glass-card-hover">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1 hover:text-cyan-400 transition-colors cursor-pointer">
                          {comment.ideaTitle}
                        </h4>
                        <p className="text-sm text-muted-foreground">{comment.comment}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{comment.date}</span>
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="h-3 w-3" />
                        <span>{comment.likes}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </TabsContent>

        {/* Upvoted Tab */}
        <TabsContent value="upvoted" className="space-y-4 mt-6">
          {activity.upvotedIdeas.length === 0 ? (
            <Card className="glass-card">
              <CardContent className="p-12 text-center">
                <ThumbsUp className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">No upvoted ideas yet</p>
              </CardContent>
            </Card>
          ) : (
            activity.upvotedIdeas.map((idea, index) => (
              <motion.div
                key={idea.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="glass-card-hover">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-2 hover:text-cyan-400 transition-colors cursor-pointer">
                          {idea.title}
                        </h4>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>by {idea.author}</span>
                          <Badge variant="outline" className="text-xs">{idea.domain}</Badge>
                          <span>{idea.date}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </TabsContent>

        {/* Mentorship Tab */}
        <TabsContent value="mentorship" className="space-y-4 mt-6">
          {activity.mentorship.length === 0 ? (
            <Card className="glass-card">
              <CardContent className="p-12 text-center">
                <Award className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">No mentorship activity yet</p>
              </CardContent>
            </Card>
          ) : (
            activity.mentorship.map((mentor, index) => (
              <motion.div
                key={mentor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="glass-card-hover">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12 border-2 border-cyan-500/30">
                        <AvatarImage src={mentor.founderAvatar} alt={mentor.founderName} />
                        <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                          {mentor.founderName.split(" ").map(n => n[0]).join("").toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <h4 className="font-semibold">{mentor.founderName}</h4>
                            <p className="text-sm text-muted-foreground">{mentor.ideaTitle}</p>
                          </div>
                          <Badge className={getStatusColor(mentor.status)}>
                            {mentor.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{mentor.date}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
