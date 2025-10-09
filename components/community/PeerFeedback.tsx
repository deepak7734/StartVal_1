"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThumbsUp, MessageSquare, Share2, Sparkles, X, Send } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

interface FeedbackPost {
  id: string;
  idea: string;
  summary: string;
  author: string;
  avatar: string;
  likes: number;
  comments: number;
  aiSummary: string;
  tags: string[];
  color: string;
  liked?: boolean;
}

interface Comment {
  id: string;
  user: string;
  avatar: string;
  text: string;
  timestamp: string;
  reaction?: string;
}

const feedbackPosts: FeedbackPost[] = [
  {
    id: "1",
    idea: "AI Tutor App",
    summary:
      "An AI-powered personalized tutoring platform that adapts to each student's learning style and pace. Uses GPT-4 for explanations and tracks progress.",
    author: "Sarah Chen",
    avatar: "SC",
    likes: 34,
    comments: 12,
    aiSummary: "Strong engagement but pricing feedback mixed. Users love the adaptive learning.",
    tags: ["EdTech", "AI", "B2C"],
    color: "from-purple-500 to-violet-600",
  },
  {
    id: "2",
    idea: "Eco Packaging Platform",
    summary:
      "B2B marketplace connecting businesses with sustainable packaging suppliers. Includes carbon footprint calculator and bulk ordering system.",
    author: "Michael Rodriguez",
    avatar: "MR",
    likes: 52,
    comments: 19,
    aiSummary: "Highly promising for B2B segment. Strong interest from e-commerce businesses.",
    tags: ["Sustainability", "B2B", "E-commerce"],
    color: "from-green-500 to-emerald-600",
  },
  {
    id: "3",
    idea: "Freelancer Finance Manager",
    summary:
      "Financial management tool specifically for freelancers. Handles invoicing, expense tracking, tax calculations, and payment reminders.",
    author: "Priya Patel",
    avatar: "PP",
    likes: 41,
    comments: 15,
    aiSummary: "Great product-market fit. Users want mobile app and integration with accounting software.",
    tags: ["FinTech", "SaaS", "Productivity"],
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "4",
    idea: "Remote Team Wellness",
    summary:
      "Platform for remote teams to track and improve mental health. Includes daily check-ins, mood tracking, and virtual wellness activities.",
    author: "Lisa Wang",
    avatar: "LW",
    likes: 28,
    comments: 9,
    aiSummary: "Timely idea with growing remote work trend. Needs clearer monetization strategy.",
    tags: ["HealthTech", "HR Tech", "B2B"],
    color: "from-pink-500 to-rose-600",
  },
  {
    id: "5",
    idea: "Local Food Discovery",
    summary:
      "App that helps users discover local, sustainable food sources. Connects with farmers markets, local farms, and artisan food producers.",
    author: "Raj Kumar",
    avatar: "RK",
    likes: 37,
    comments: 14,
    aiSummary: "Strong community interest. Consider partnerships with existing food delivery platforms.",
    tags: ["Food Tech", "Sustainability", "Mobile"],
    color: "from-orange-500 to-red-600",
  },
  {
    id: "6",
    idea: "Code Review AI Assistant",
    summary:
      "AI tool that reviews code for bugs, security issues, and best practices. Integrates with GitHub and provides real-time suggestions.",
    author: "Vikram Patel",
    avatar: "VP",
    likes: 63,
    comments: 22,
    aiSummary: "High developer interest. Focus on accuracy and reducing false positives.",
    tags: ["Dev Tools", "AI", "B2B"],
    color: "from-indigo-500 to-purple-600",
  },
];

const quickReactions = ["🔥 Promising", "💡 Innovative", "🤔 Needs Work", "⭐ Love It"];

export default function PeerFeedback() {
  const [posts, setPosts] = useState<FeedbackPost[]>(feedbackPosts);
  const [selectedPost, setSelectedPost] = useState<FeedbackPost | null>(null);
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      user: "Alex Johnson",
      avatar: "AJ",
      text: "This is a great idea! Have you considered adding gamification elements?",
      timestamp: "2 hours ago",
      reaction: "🔥 Promising",
    },
    {
      id: "2",
      user: "Maya Singh",
      avatar: "MS",
      text: "I'd definitely use this. What's your pricing model?",
      timestamp: "1 hour ago",
      reaction: "⭐ Love It",
    },
  ]);
  const [newComment, setNewComment] = useState("");
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);

  const handleLike = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, likes: post.liked ? post.likes - 1 : post.likes + 1, liked: !post.liked }
          : post
      )
    );
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      user: "You",
      avatar: "YO",
      text: newComment,
      timestamp: "Just now",
      reaction: selectedReaction || undefined,
    };

    setComments([...comments, comment]);
    setNewComment("");
    setSelectedReaction(null);

    if (selectedPost) {
      setPosts(
        posts.map((post) =>
          post.id === selectedPost.id ? { ...post, comments: post.comments + 1 } : post
        )
      );
    }
  };

  return (
    <div>
      {!selectedPost ? (
        // Feedback Posts Grid
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card-hover cursor-pointer h-full flex flex-col">
                <CardContent className="p-6 flex-1 flex flex-col">
                  {/* Author */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-r ${post.color} flex items-center justify-center text-white font-bold text-sm`}
                    >
                      {post.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{post.author}</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>

                  {/* Idea Title */}
                  <h3 className="text-xl font-bold mb-2">{post.idea}</h3>

                  {/* Summary */}
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                    {post.summary}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* AI Summary */}
                  <div className="mb-4 p-3 rounded-lg bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                    <div className="flex items-start gap-2">
                      <Sparkles className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-cyan-400 mb-1">AI Summary</p>
                        <p className="text-xs text-muted-foreground">{post.aiSummary}</p>
                      </div>
                    </div>
                  </div>

                  {/* Stats & Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLike(post.id);
                        }}
                        className={`flex items-center gap-1 transition-colors ${
                          post.liked ? "text-cyan-400" : "text-muted-foreground hover:text-cyan-400"
                        }`}
                      >
                        <ThumbsUp className={`h-4 w-4 ${post.liked ? "fill-current" : ""}`} />
                        <span className="text-sm">{post.likes}</span>
                      </button>
                      <button
                        onClick={() => setSelectedPost(post)}
                        className="flex items-center gap-1 text-muted-foreground hover:text-cyan-400 transition-colors"
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span className="text-sm">{post.comments}</span>
                      </button>
                    </div>
                    <button className="text-muted-foreground hover:text-cyan-400 transition-colors">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        // Detailed View with Comments
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-6 max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-r ${selectedPost.color} flex items-center justify-center text-white font-bold`}
              >
                {selectedPost.avatar}
              </div>
              <div>
                <p className="font-semibold">{selectedPost.author}</p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSelectedPost(null)}
              className="glass-card"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Idea Details */}
          <div className="mb-6">
            <h2 className="text-3xl font-bold mb-4">{selectedPost.idea}</h2>
            <p className="text-muted-foreground mb-4">{selectedPost.summary}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedPost.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* AI Summary */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30">
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-cyan-400 mt-0.5" />
                <div>
                  <p className="font-semibold text-cyan-400 mb-2">AI Summary</p>
                  <p className="text-sm text-muted-foreground">{selectedPost.aiSummary}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Reactions */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Quick Feedback</label>
            <div className="flex flex-wrap gap-2">
              {quickReactions.map((reaction) => (
                <button
                  key={reaction}
                  onClick={() => setSelectedReaction(reaction)}
                  className={`chip ${selectedReaction === reaction ? "chip-selected" : ""}`}
                >
                  {reaction}
                </button>
              ))}
            </div>
          </div>

          {/* Comments Section */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">
              Comments ({selectedPost.comments})
            </h3>
            <div className="space-y-4 mb-4 max-h-96 overflow-y-auto hide-scrollbar">
              {comments.map((comment, index) => (
                <motion.div
                  key={comment.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {comment.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">{comment.user}</span>
                      <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                      {comment.reaction && (
                        <Badge variant="outline" className="text-xs">
                          {comment.reaction}
                        </Badge>
                      )}
                    </div>
                    <div className="glass-card p-3 rounded-2xl rounded-tl-sm">
                      <p className="text-sm">{comment.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Add Comment */}
            <div className="space-y-3">
              <Textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your feedback..."
                className="input-glass min-h-[100px]"
              />
              <Button onClick={handleAddComment} className="btn-glow w-full">
                <Send className="h-4 w-4 mr-2" />
                Post Comment
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 pt-4 border-t border-white/10">
            <button
              onClick={() => handleLike(selectedPost.id)}
              className={`flex items-center gap-2 transition-colors ${
                selectedPost.liked ? "text-cyan-400" : "text-muted-foreground hover:text-cyan-400"
              }`}
            >
              <ThumbsUp className={`h-5 w-5 ${selectedPost.liked ? "fill-current" : ""}`} />
              <span>{selectedPost.likes} likes</span>
            </button>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MessageSquare className="h-5 w-5" />
              <span>{selectedPost.comments} comments</span>
            </div>
            <button className="flex items-center gap-2 text-muted-foreground hover:text-cyan-400 transition-colors ml-auto">
              <Share2 className="h-5 w-5" />
              <span>Share</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
