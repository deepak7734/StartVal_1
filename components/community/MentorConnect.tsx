"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, MessageCircle, X, Send, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

interface Mentor {
  id: string;
  name: string;
  role: string;
  avatar: string;
  expertise: string[];
  badge?: string;
  color: string;
  bio: string;
  sessions: number;
}

interface QAThread {
  question: string;
  answer: string;
  timestamp: string;
}

const mentors: Mentor[] = [
  {
    id: "1",
    name: "Dr. Rhea Sharma",
    role: "Serial Entrepreneur",
    avatar: "RS",
    expertise: ["Fundraising", "Go-to-Market", "SaaS"],
    badge: "Top Mentor",
    color: "from-yellow-500 to-orange-600",
    bio: "Founded 3 successful startups. Raised $50M+ in funding. Passionate about helping early-stage founders.",
    sessions: 127,
  },
  {
    id: "2",
    name: "Arjun Mehta",
    role: "Product Design Lead",
    avatar: "AM",
    expertise: ["Product Design", "AI Strategy", "UX"],
    color: "from-purple-500 to-pink-600",
    bio: "15 years in product design. Led design at 2 unicorns. Love building user-centric products.",
    sessions: 94,
  },
  {
    id: "3",
    name: "Lisa Wang",
    role: "Growth Marketing Expert",
    avatar: "LW",
    expertise: ["Marketing", "Growth Hacking", "Analytics"],
    badge: "Top Mentor",
    color: "from-cyan-500 to-blue-600",
    bio: "Scaled 5 startups from 0 to 1M users. Expert in viral growth strategies.",
    sessions: 156,
  },
  {
    id: "4",
    name: "Vikram Patel",
    role: "Tech Architect",
    avatar: "VP",
    expertise: ["Tech Stack", "Scalability", "Cloud"],
    color: "from-green-500 to-emerald-600",
    bio: "Built systems handling 100M+ users. Former CTO at 2 successful startups.",
    sessions: 83,
  },
  {
    id: "5",
    name: "Maya Johnson",
    role: "Legal & Compliance",
    avatar: "MJ",
    expertise: ["Legal", "IP", "Compliance"],
    color: "from-red-500 to-pink-600",
    bio: "Startup lawyer with 10+ years experience. Helped 50+ startups with legal matters.",
    sessions: 71,
  },
  {
    id: "6",
    name: "Raj Kumar",
    role: "Sales & BD Expert",
    avatar: "RK",
    expertise: ["Sales", "Business Dev", "Partnerships"],
    color: "from-indigo-500 to-purple-600",
    bio: "Closed $100M+ in enterprise deals. Expert in B2B sales strategies.",
    sessions: 102,
  },
];

export default function MentorConnect() {
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [question, setQuestion] = useState("");
  const [qaThreads, setQaThreads] = useState<QAThread[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAskQuestion = () => {
    if (!question.trim()) return;

    setIsSubmitting(true);

    // Simulate AI response
    setTimeout(() => {
      const newThread: QAThread = {
        question: question,
        answer: `Thank you for your question! Based on my experience, I'd recommend starting with a clear value proposition and validating it with your target users. Let's schedule a detailed session to discuss this further.`,
        timestamp: "Just now",
      };

      setQaThreads([newThread, ...qaThreads]);
      setQuestion("");
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div>
      {!selectedMentor ? (
        // Mentor Grid View
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors.map((mentor, index) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card-hover cursor-pointer h-full relative overflow-hidden">
                {mentor.badge && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-600 border-0 shadow-[0_0_15px_rgba(234,179,8,0.5)]">
                      <Award className="h-3 w-3 mr-1" />
                      {mentor.badge}
                    </Badge>
                  </div>
                )}

                <CardContent className="p-6" onClick={() => setSelectedMentor(mentor)}>
                  {/* Avatar with glow ring */}
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${mentor.color} rounded-full blur-xl opacity-50`}
                      />
                      <div
                        className={`relative w-24 h-24 rounded-full bg-gradient-to-r ${mentor.color} flex items-center justify-center text-white text-2xl font-bold shadow-2xl`}
                      >
                        {mentor.avatar}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-center mb-1">{mentor.name}</h3>
                  <p className="text-sm text-muted-foreground text-center mb-4">{mentor.role}</p>

                  {/* Expertise Tags */}
                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {mentor.expertise.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-4">
                    <MessageCircle className="h-4 w-4" />
                    <span>{mentor.sessions} sessions completed</span>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-muted-foreground text-center line-clamp-2 mb-4">
                    {mentor.bio}
                  </p>

                  <Button className="btn-glow w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Ask Me Anything
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        // Q&A Modal
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-6 max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${selectedMentor.color} rounded-full blur-lg opacity-50`}
                />
                <div
                  className={`relative w-16 h-16 rounded-full bg-gradient-to-r ${selectedMentor.color} flex items-center justify-center text-white text-xl font-bold`}
                >
                  {selectedMentor.avatar}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold">{selectedMentor.name}</h2>
                  {selectedMentor.badge && (
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-600 border-0">
                      <Award className="h-3 w-3 mr-1" />
                      {selectedMentor.badge}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{selectedMentor.role}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedMentor.expertise.map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSelectedMentor(null)}
              className="glass-card"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Bio */}
          <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-sm text-muted-foreground">{selectedMentor.bio}</p>
          </div>

          {/* Ask Question Section */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Ask a Question</label>
            <Textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="What would you like to ask this mentor?"
              className="input-glass min-h-[120px] mb-3"
            />
            <Button
              onClick={handleAskQuestion}
              disabled={isSubmitting || !question.trim()}
              className="btn-glow w-full"
            >
              {isSubmitting ? (
                <>
                  <div className="loader-ring w-5 h-5 mr-2" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Send Question
                </>
              )}
            </Button>
          </div>

          {/* Q&A Threads */}
          {qaThreads.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">Previous Q&A</h3>
              {qaThreads.map((thread, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  {/* Question */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      YO
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm">You</span>
                        <span className="text-xs text-muted-foreground">{thread.timestamp}</span>
                      </div>
                      <div className="glass-card p-3 rounded-2xl rounded-tl-sm">
                        <p className="text-sm">{thread.question}</p>
                      </div>
                    </div>
                  </div>

                  {/* Answer */}
                  <div className="flex items-start gap-3 ml-8">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-r ${selectedMentor.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                    >
                      {selectedMentor.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm">{selectedMentor.name}</span>
                        <Badge variant="outline" className="text-xs">
                          Mentor
                        </Badge>
                      </div>
                      <div className="glass-card p-3 rounded-2xl rounded-tl-sm shadow-[0_0_15px_rgba(0,224,255,0.1)]">
                        <p className="text-sm">{thread.answer}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* AI Suggestion */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30"
          >
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-purple-400 mt-0.5" />
              <div>
                <p className="font-semibold text-purple-400 mb-1">AI Suggestion</p>
                <p className="text-sm text-muted-foreground">
                  Based on {selectedMentor.name}'s expertise, you might also want to ask about{" "}
                  {selectedMentor.expertise[0].toLowerCase()} strategies for early-stage startups.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
