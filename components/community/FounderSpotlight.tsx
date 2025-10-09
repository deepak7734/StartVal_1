"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, ExternalLink, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Founder {
  id: string;
  name: string;
  startup: string;
  tagline: string;
  avatar: string;
  color: string;
  bio: string;
  achievements: string[];
  industry: string;
  funding: string;
  featured: boolean;
}

const founders: Founder[] = [
  {
    id: "1",
    name: "Ishita Verma",
    startup: "GrowGenAI",
    tagline: "AI-driven startup growth assistant",
    avatar: "IV",
    color: "from-cyan-500 to-blue-600",
    bio: "Building the future of AI-powered business intelligence. Former ML engineer at Google. Passionate about democratizing AI for startups.",
    achievements: ["Raised $2M seed round", "10K+ active users", "Featured in TechCrunch"],
    industry: "AI/ML",
    funding: "Seed",
    featured: true,
  },
  {
    id: "2",
    name: "Kunal Rao",
    startup: "FinSync",
    tagline: "Smart finance management for small businesses",
    avatar: "KR",
    color: "from-green-500 to-emerald-600",
    bio: "Simplifying financial operations for SMBs. Ex-Goldman Sachs. On a mission to make finance accessible to every entrepreneur.",
    achievements: ["500+ business clients", "Profitable in Year 1", "Y Combinator W23"],
    industry: "FinTech",
    funding: "Series A",
    featured: true,
  },
  {
    id: "3",
    name: "Maya Johnson",
    startup: "EduFlow",
    tagline: "Personalized learning paths powered by AI",
    avatar: "MJ",
    color: "from-purple-500 to-pink-600",
    bio: "Revolutionizing education with adaptive learning. Former educator turned founder. Believe every student deserves personalized attention.",
    achievements: ["50K+ students", "Partnership with 100+ schools", "EdTech Innovation Award"],
    industry: "EdTech",
    funding: "Seed",
    featured: true,
  },
  {
    id: "4",
    name: "Arjun Mehta",
    startup: "GreenChain",
    tagline: "Blockchain for sustainable supply chains",
    avatar: "AM",
    color: "from-lime-500 to-green-600",
    bio: "Making supply chains transparent and sustainable. Blockchain enthusiast. Working towards a greener future for commerce.",
    achievements: ["20+ enterprise clients", "$5M ARR", "UN Climate Award"],
    industry: "Sustainability",
    funding: "Series A",
    featured: false,
  },
  {
    id: "5",
    name: "Priya Singh",
    startup: "HealthHub",
    tagline: "Telemedicine platform for rural India",
    avatar: "PS",
    color: "from-red-500 to-pink-600",
    bio: "Bridging healthcare gaps in underserved communities. Doctor turned entrepreneur. Mission-driven to provide quality healthcare for all.",
    achievements: ["1M+ consultations", "500+ doctors", "Social Impact Award"],
    industry: "HealthTech",
    funding: "Series B",
    featured: false,
  },
  {
    id: "6",
    name: "Vikram Patel",
    startup: "CodeMentor AI",
    tagline: "AI pair programmer for developers",
    avatar: "VP",
    color: "from-indigo-500 to-purple-600",
    bio: "Empowering developers with AI assistance. Ex-Microsoft engineer. Building tools that make coding more accessible and efficient.",
    achievements: ["100K+ developers", "GitHub integration", "Product Hunt #1"],
    industry: "Dev Tools",
    funding: "Seed",
    featured: false,
  },
];

export default function FounderSpotlight() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const featuredFounders = founders.filter((f) => f.featured);
  const allFounders = founders;

  // Auto-scroll carousel
  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, autoPlay]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % featuredFounders.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + featuredFounders.length) % featuredFounders.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div className="space-y-12">
      {/* Featured Carousel */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">
              <Star className="inline h-8 w-8 text-yellow-500 mr-2" />
              Featured This Week
            </h2>
            <p className="text-muted-foreground">Meet the founders making waves in the startup ecosystem</p>
          </div>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div
            className="relative h-[500px] overflow-hidden rounded-2xl"
            onMouseEnter={() => setAutoPlay(false)}
            onMouseLeave={() => setAutoPlay(true)}
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute inset-0"
              >
                <Card className="glass-card h-full relative overflow-hidden">
                  {/* Glow Effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${featuredFounders[currentIndex].color} opacity-10 blur-3xl`}
                  />

                  {/* Featured Badge */}
                  <div className="absolute top-6 right-6 z-10">
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-600 border-0 shadow-[0_0_20px_rgba(234,179,8,0.5)] text-base px-4 py-2">
                      <Star className="h-4 w-4 mr-1 fill-current" />
                      Featured This Week
                    </Badge>
                  </div>

                  <CardContent className="p-8 h-full flex flex-col md:flex-row items-center gap-8 relative z-10">
                    {/* Avatar */}
                    <div className="flex-shrink-0">
                      <div className="relative">
                        {/* Animated ring */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-r ${featuredFounders[currentIndex].color} rounded-full blur-2xl opacity-50 animate-pulse`}
                        />
                        <div
                          className={`absolute -inset-2 bg-gradient-to-r ${featuredFounders[currentIndex].color} rounded-full animate-spin`}
                          style={{ animationDuration: "3s" }}
                        />
                        <div
                          className={`relative w-48 h-48 rounded-full bg-gradient-to-r ${featuredFounders[currentIndex].color} flex items-center justify-center text-white text-5xl font-bold shadow-2xl`}
                        >
                          {featuredFounders[currentIndex].avatar}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-4xl font-bold mb-2">
                        {featuredFounders[currentIndex].name}
                      </h3>
                      <p className="text-2xl text-gradient mb-2">
                        {featuredFounders[currentIndex].startup}
                      </p>
                      <p className="text-lg text-muted-foreground mb-6">
                        {featuredFounders[currentIndex].tagline}
                      </p>

                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {featuredFounders[currentIndex].bio}
                      </p>

                      {/* Achievements */}
                      <div className="space-y-2 mb-6">
                        {featuredFounders[currentIndex].achievements.map((achievement, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <Award className="h-4 w-4 text-cyan-400" />
                            <span>{achievement}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        <Badge variant="outline">{featuredFounders[currentIndex].industry}</Badge>
                        <Badge variant="outline">{featuredFounders[currentIndex].funding}</Badge>
                      </div>

                      <Button className="btn-glow">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <Button
            onClick={handlePrev}
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 glass-card w-12 h-12 z-20"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <Button
            onClick={handleNext}
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 glass-card w-12 h-12 z-20"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {featuredFounders.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-8 bg-gradient-to-r from-cyan-500 to-blue-600"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* All Founders Grid */}
      <div>
        <h2 className="text-2xl font-bold mb-6">All Founders</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allFounders.map((founder, index) => (
            <motion.div
              key={founder.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card-hover h-full">
                <CardContent className="p-6">
                  {/* Avatar */}
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${founder.color} rounded-full blur-lg opacity-50`}
                      />
                      <div
                        className={`relative w-20 h-20 rounded-full bg-gradient-to-r ${founder.color} flex items-center justify-center text-white text-xl font-bold shadow-xl`}
                      >
                        {founder.avatar}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-center mb-1">{founder.name}</h3>
                  <p className="text-sm text-gradient-cyan text-center font-semibold mb-1">
                    {founder.startup}
                  </p>
                  <p className="text-xs text-muted-foreground text-center mb-4">
                    {founder.tagline}
                  </p>

                  {/* Achievements */}
                  <div className="space-y-1 mb-4">
                    {founder.achievements.slice(0, 2).map((achievement, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Award className="h-3 w-3 text-cyan-400 flex-shrink-0" />
                        <span className="line-clamp-1">{achievement}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    <Badge variant="outline" className="text-xs">
                      {founder.industry}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {founder.funding}
                    </Badge>
                  </div>

                  <Button variant="outline" className="w-full glass-card-hover">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
