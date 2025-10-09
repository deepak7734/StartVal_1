"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Users, Send, Sparkles, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface DiscussionRoom {
  id: string;
  topic: string;
  icon: string;
  users: number;
  lastMessage: string;
  color: string;
}

interface Message {
  id: string;
  user: string;
  avatar: string;
  message: string;
  timestamp: string;
}

const discussionRooms: DiscussionRoom[] = [
  {
    id: "1",
    topic: "AI Tools",
    icon: "🤖",
    users: 58,
    lastMessage: "How to validate AI startup ideas?",
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "2",
    topic: "FinTech",
    icon: "💰",
    users: 43,
    lastMessage: "Best APIs for payment integration?",
    color: "from-green-500 to-emerald-600",
  },
  {
    id: "3",
    topic: "HealthTech",
    icon: "🏥",
    users: 37,
    lastMessage: "HIPAA compliance for health apps",
    color: "from-red-500 to-pink-600",
  },
  {
    id: "4",
    topic: "EdTech",
    icon: "📚",
    users: 52,
    lastMessage: "Gamification strategies for learning",
    color: "from-purple-500 to-violet-600",
  },
  {
    id: "5",
    topic: "Sustainability",
    icon: "🌱",
    users: 29,
    lastMessage: "Carbon credit marketplace ideas",
    color: "from-lime-500 to-green-600",
  },
  {
    id: "6",
    topic: "E-commerce",
    icon: "🛒",
    users: 64,
    lastMessage: "D2C vs marketplace approach?",
    color: "from-orange-500 to-red-600",
  },
];

const mockMessages: Message[] = [
  {
    id: "1",
    user: "Sarah Chen",
    avatar: "SC",
    message: "Has anyone tried using GPT-4 for idea validation surveys?",
    timestamp: "2 min ago",
  },
  {
    id: "2",
    user: "Michael Rodriguez",
    avatar: "MR",
    message: "Yes! I've been using it for generating user personas. Works great!",
    timestamp: "1 min ago",
  },
  {
    id: "3",
    user: "Priya Patel",
    avatar: "PP",
    message: "What prompts are you using? I'd love to try this approach.",
    timestamp: "30 sec ago",
  },
];

export default function DiscussionRooms() {
  const [selectedRoom, setSelectedRoom] = useState<DiscussionRoom | null>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [showAISummary, setShowAISummary] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      user: "You",
      avatar: "YO",
      message: message,
      timestamp: "Just now",
    };

    setMessages([...messages, newMessage]);
    setMessage("");

    // Simulate typing indicator
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 2000);
  };

  const handleAISummary = () => {
    setShowAISummary(true);
    setTimeout(() => setShowAISummary(false), 5000);
  };

  return (
    <div>
      {!selectedRoom ? (
        // Room Grid View
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {discussionRooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className="glass-card-hover cursor-pointer h-full"
                onClick={() => setSelectedRoom(room)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${room.color} flex items-center justify-center text-3xl shadow-lg`}
                    >
                      {room.icon}
                    </div>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {room.users}
                    </Badge>
                  </div>

                  <h3 className="text-xl font-bold mb-2">{room.topic}</h3>

                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MessageSquare className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <p className="line-clamp-2">{room.lastMessage}</p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <span className="text-xs text-cyan-400">Click to join discussion</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        // Chat Interface
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-6 max-w-4xl mx-auto"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-r ${selectedRoom.color} flex items-center justify-center text-2xl`}
              >
                {selectedRoom.icon}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{selectedRoom.topic}</h2>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {selectedRoom.users} active members
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSelectedRoom(null)}
              className="glass-card"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* AI Summary Chip */}
          <div className="mb-4">
            <Button
              onClick={handleAISummary}
              variant="outline"
              className="glass-card hover:bg-cyan-500/10 border-cyan-500/30"
            >
              <Sparkles className="h-4 w-4 mr-2 text-cyan-400" />
              Ask AI to summarize this discussion
            </Button>
          </div>

          {/* AI Summary Display */}
          <AnimatePresence>
            {showAISummary && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30"
              >
                <div className="flex items-start gap-3">
                  <Sparkles className="h-5 w-5 text-cyan-400 mt-0.5" />
                  <div>
                    <p className="font-semibold text-cyan-400 mb-2">AI Summary</p>
                    <p className="text-sm text-muted-foreground">
                      The discussion focuses on using GPT-4 for startup validation. Members are
                      sharing experiences with AI-generated user personas and seeking effective
                      prompting strategies. Overall sentiment is positive with high engagement.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Messages */}
          <div className="space-y-4 mb-6 max-h-96 overflow-y-auto hide-scrollbar">
            {messages.map((msg, index) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {msg.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm">{msg.user}</span>
                    <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                  </div>
                  <div className="glass-card p-3 rounded-2xl rounded-tl-sm shadow-[0_0_15px_rgba(0,224,255,0.1)]">
                    <p className="text-sm">{msg.message}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold text-sm">
                  AI
                </div>
                <div className="glass-card p-3 rounded-2xl">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <div
                      className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Message Input */}
          <div className="flex gap-3">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Type your message..."
              className="input-glass flex-1"
            />
            <Button onClick={handleSendMessage} className="btn-glow">
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
