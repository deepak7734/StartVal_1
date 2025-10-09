"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Users, ThumbsUp, Star, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import DiscussionRooms from "@/components/community/DiscussionRooms";
import MentorConnect from "@/components/community/MentorConnect";
import PeerFeedback from "@/components/community/PeerFeedback";
import FounderSpotlight from "@/components/community/FounderSpotlight";

type TabType = "discussions" | "mentors" | "feedback" | "spotlight";

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<TabType>("discussions");
  const [showNewPostModal, setShowNewPostModal] = useState(false);

  const tabs = [
    { id: "discussions" as TabType, label: "Discussion Rooms", icon: MessageSquare },
    { id: "mentors" as TabType, label: "Mentor Connect", icon: Users },
    { id: "feedback" as TabType, label: "Peer Feedback", icon: ThumbsUp },
    { id: "spotlight" as TabType, label: "Founder Spotlight", icon: Star },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "discussions":
        return <DiscussionRooms />;
      case "mentors":
        return <MentorConnect />;
      case "feedback":
        return <PeerFeedback />;
      case "spotlight":
        return <FounderSpotlight />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen animated-bg relative">
      {/* Floating particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              background: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 10 + 10}s`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Community <span className="text-gradient">Hub</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect, collaborate, and grow with fellow founders and mentors
            </p>
          </motion.div>

          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-xl font-medium
                    transition-all duration-300
                    ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(0,224,255,0.5)]"
                        : "glass-card hover:bg-white/10"
                    }
                  `}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Action Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
        className="fixed bottom-8 right-8 z-50"
      >
        <Button
          onClick={() => setShowNewPostModal(true)}
          className="btn-glow w-16 h-16 rounded-full shadow-2xl"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </motion.div>
    </div>
  );
}
