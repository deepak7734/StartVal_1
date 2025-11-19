"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Brain,
  Users,
  Share2,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Copy,
  TrendingUp,
  MessageSquare,
  ThumbsUp,
  Zap,
  Target,
  BarChart3,
  Twitter,
  Linkedin,
  Mail
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import UnicornStudioEmbed from "@/components/UnicornStudioEmbed";

// Form step types
type FormStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

interface FormData {
  ideaOverview: string;
  motivation: string;
  problem: string;
  problemImportance: string;
  targetUser: string;
  potentialUsers: string;
  solution: string;
  uniqueness: string;
  stage: string;
  validationGoal: string[];
  industry: string;
  tone: string;
  depth: string;
  anonymous: boolean;
  comments: boolean;
}

const stages = ["Concept", "Prototype", "MVP", "Scaling"];
const goals = [
  "Validate idea/problem",
  "Understand user interest", 
  "Test pricing/features",
  "Get early adopters"
];
const industries = [
  "FinTech", "HealthTech", "EdTech", "AI/ML", 
  "Sustainability", "E-commerce", "SaaS", "Other"
];
const tones = ["Friendly", "Formal", "Analytical"];
const depths = ["Quick 5-Q", "Standard 10-Q", "Detailed 20-Q"];

const features = [
  {
    icon: Brain,
    title: "AI-Generated Surveys",
    description: "Our AI analyzes your idea and creates perfectly tailored validation questions in seconds.",
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    icon: Share2,
    title: "Frictionless Sharing",
    description: "Share survey links instantly. No sign-ups required for respondents. Maximum completion rates.",
    gradient: "from-purple-500 to-pink-600"
  },
  {
    icon: Users,
    title: "Founder Community",
    description: "Connect with fellow entrepreneurs, share insights, and get mentorship from experienced founders.",
    gradient: "from-blue-500 to-purple-600"
  }
];

const communityPosts = [
  {
    id: 1,
    author: "Sarah Chen",
    avatar: "SC",
    idea: "AI-Powered Meal Planning App",
    description: "An app that creates personalized meal plans based on dietary restrictions, budget, and local ingredient availability.",
    tags: ["HealthTech", "AI", "Consumer"],
    upvotes: 127,
    comments: 34
  },
  {
    id: 2,
    author: "Michael Rodriguez",
    avatar: "MR",
    idea: "Sustainable Fashion Marketplace",
    description: "A platform connecting eco-conscious consumers with verified sustainable fashion brands and second-hand sellers.",
    tags: ["Sustainability", "E-commerce"],
    upvotes: 94,
    comments: 28
  },
  {
    id: 3,
    author: "Priya Patel",
    avatar: "PP",
    idea: "Remote Team Collaboration Tool",
    description: "Next-gen collaboration platform with AI-powered meeting summaries and async communication features.",
    tags: ["SaaS", "AI", "Productivity"],
    upvotes: 156,
    comments: 42
  }
];

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [currentStep, setCurrentStep] = useState<FormStep>(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const [formData, setFormData] = useState<FormData>({
    ideaOverview: "",
    motivation: "",
    problem: "",
    problemImportance: "",
    targetUser: "",
    potentialUsers: "",
    solution: "",
    uniqueness: "",
    stage: "",
    validationGoal: [],
    industry: "",
    tone: "",
    depth: "",
    anonymous: false,
    comments: true
  });

  // Mouse trail effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleStartNow = () => {
    setShowForm(true);
    setTimeout(() => {
      document.getElementById("form-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.ideaOverview && formData.motivation;
      case 2:
        return formData.problem && formData.problemImportance;
      case 3:
        return formData.targetUser;
      case 4:
        return formData.solution && formData.uniqueness;
      case 5:
        return formData.stage;
      case 6:
        return formData.validationGoal.length > 0;
      case 7:
        return formData.industry && formData.tone && formData.depth;
      case 8:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < 8) {
      setCurrentStep((currentStep + 1) as FormStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as FormStep);
    }
  };

  const handleGenerate = async () => {
    // Validate required fields
    const requiredFields = [
      { field: formData.ideaOverview, name: "Idea Overview" },
      { field: formData.motivation, name: "Motivation" },
      { field: formData.problem, name: "Problem" },
      { field: formData.problemImportance, name: "Problem Importance" },
      { field: formData.targetUser, name: "Target User" },
      { field: formData.solution, name: "Solution" },
      { field: formData.uniqueness, name: "Uniqueness" },
      { field: formData.stage, name: "Development Stage" },
      { field: formData.validationGoal.length > 0, name: "Validation Goal" },
      { field: formData.industry, name: "Industry" },
      { field: formData.tone, name: "Survey Tone" },
      { field: formData.depth, name: "Survey Depth" },
    ];

    const missingField = requiredFields.find(({ field }) => !field);
    if (missingField) {
      alert(`Please fill in: ${missingField.name}`);
      return;
    }

    setIsGenerating(true);
    
    try {
      // Call Gemini API to generate questions
      console.log('Sending request to generate questions with data:', formData);
      
      const response = await fetch("/api/generate-questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      console.log('Response status:', response.status, response.statusText);
      
      // Get response as text first to handle HTML error pages
      const responseText = await response.text();
      console.log('Response text (first 200 chars):', responseText.substring(0, 200));
      
      let data;
      try {
        data = JSON.parse(responseText);
        console.log('Response data:', data);
      } catch (parseError) {
        console.error('❌ Failed to parse response as JSON. Response was:', responseText.substring(0, 500));
        throw new Error('Server returned invalid response. Please check server logs.');
      }
      console.log('Questions in response:', data.questions?.length || 0);
      console.log('Is fallback:', data.isFallback);
      
      // ALWAYS check for questions first - use them if they exist, regardless of errors
      if (data.questions && Array.isArray(data.questions) && data.questions.length > 0) {
        console.log('✅ Successfully received questions:', data.questions.length);
        console.log('Questions:', data.questions);
        setGeneratedQuestions(data.questions);
        setShowResults(true);
        
        // Log info about fallback status
        if (data.isFallback) {
          console.warn('⚠️ Using fallback questions (AI generation may have failed)');
        } else {
          console.log('✅ AI-generated questions received successfully!');
        }
        
        // Log warning if there was an error message but we still got questions
        if (data.error) {
          console.warn('⚠️ API warning (but questions received):', data.error);
        }
        return; // Exit early - we have questions!
      }
      
      // Only throw error if we have NO questions at all
      console.error('❌ No questions received in response');
      throw new Error(data.error || data.message || "No questions received from server");
    } catch (error: any) {
      console.error("Error generating questions:", error);
      console.error("Error details:", {
        message: error.message,
        stack: error.stack,
        name: error.name
      });
      // Use fallback questions if there's an error
      setGeneratedQuestions([
        "How often do you currently face the problem that this solution addresses?",
        "What is your biggest pain point when dealing with this issue?",
        "How much time or money do you currently spend solving this problem?",
        "What existing solutions have you tried, and why didn't they work for you?",
        "On a scale of 1-10, how likely are you to recommend this solution to others?"
      ]);
      setShowResults(true);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://startval.app/survey/abc123");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleGoal = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      validationGoal: prev.validationGoal.includes(goal)
        ? prev.validationGoal.filter(g => g !== goal)
        : [...prev.validationGoal, goal]
    }));
  };

  // Render form step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Describe your startup idea in one line</label>
              <Input
                className="input-glass"
                placeholder="e.g., AI-powered meal planning for busy professionals"
                value={formData.ideaOverview}
                onChange={(e) => setFormData({...formData, ideaOverview: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Why do you want to work on this idea?</label>
              <Textarea
                className="input-glass min-h-[120px]"
                placeholder="Share your motivation and passion..."
                value={formData.motivation}
                onChange={(e) => setFormData({...formData, motivation: e.target.value})}
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">What main problem are you solving?</label>
              <Textarea
                className="input-glass min-h-[120px]"
                placeholder="Describe the core problem..."
                value={formData.problem}
                onChange={(e) => setFormData({...formData, problem: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Why does it matter right now?</label>
              <Textarea
                className="input-glass min-h-[120px]"
                placeholder="Why is this problem urgent or important?"
                value={formData.problemImportance}
                onChange={(e) => setFormData({...formData, problemImportance: e.target.value})}
              />
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Who is your target user?</label>
              <Input
                className="input-glass"
                placeholder="e.g., Working professionals aged 25-40"
                value={formData.targetUser}
                onChange={(e) => setFormData({...formData, targetUser: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Do you already have some potential users in mind?</label>
              <Textarea
                className="input-glass min-h-[100px]"
                placeholder="Describe your potential users or early adopters..."
                value={formData.potentialUsers}
                onChange={(e) => setFormData({...formData, potentialUsers: e.target.value})}
              />
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Briefly explain your proposed solution</label>
              <Textarea
                className="input-glass min-h-[120px]"
                placeholder="How does your solution work?"
                value={formData.solution}
                onChange={(e) => setFormData({...formData, solution: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">What makes it different from others?</label>
              <Textarea
                className="input-glass min-h-[100px]"
                placeholder="Your unique value proposition..."
                value={formData.uniqueness}
                onChange={(e) => setFormData({...formData, uniqueness: e.target.value})}
              />
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-4">Stage of Development</label>
            <div className="flex flex-wrap gap-3">
              {stages.map((stage) => (
                <button
                  key={stage}
                  onClick={() => setFormData({...formData, stage})}
                  className={`chip ${formData.stage === stage ? 'chip-selected' : ''}`}
                >
                  {stage}
                </button>
              ))}
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-4">Goal of Validation (Select all that apply)</label>
            <div className="flex flex-wrap gap-3">
              {goals.map((goal) => (
                <button
                  key={goal}
                  onClick={() => toggleGoal(goal)}
                  className={`chip ${formData.validationGoal.includes(goal) ? 'chip-selected' : ''}`}
                >
                  {goal}
                </button>
              ))}
            </div>
          </div>
        );
      case 7:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-4">Industry / Domain</label>
              <select
                className="input-glass w-full px-4 py-3"
                value={formData.industry}
                onChange={(e) => setFormData({...formData, industry: e.target.value})}
              >
                <option value="">Select industry...</option>
                {industries.map((industry) => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-4">Survey Tone</label>
              <div className="flex flex-wrap gap-3">
                {tones.map((tone) => (
                  <button
                    key={tone}
                    onClick={() => setFormData({...formData, tone})}
                    className={`chip ${formData.tone === tone ? 'chip-selected' : ''}`}
                  >
                    {tone}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-4">Survey Depth</label>
              <div className="flex flex-wrap gap-3">
                {depths.map((depth) => (
                  <button
                    key={depth}
                    onClick={() => setFormData({...formData, depth})}
                    className={`chip ${formData.depth === depth ? 'chip-selected' : ''}`}
                  >
                    {depth}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 8:
        return (
          <div className="space-y-6">
            <label className="block text-sm font-medium mb-4">Privacy & Delivery Options</label>
            <div className="space-y-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.anonymous}
                  onChange={(e) => setFormData({...formData, anonymous: e.target.checked})}
                  className="w-5 h-5 rounded border-white/10 bg-white/5 text-cyan-500 focus:ring-cyan-500/20"
                />
                <span>Should respondents remain anonymous?</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.comments}
                  onChange={(e) => setFormData({...formData, comments: e.target.checked})}
                  className="w-5 h-5 rounded border-white/10 bg-white/5 text-cyan-500 focus:ring-cyan-500/20"
                />
                <span>Include optional comment boxes?</span>
              </label>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="btn-glow w-full py-6 text-lg font-semibold"
              >
                {isGenerating ? (
                  <>
                    <div className="loader-ring w-5 h-5 mr-3" />
                    AI is analyzing your idea...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate Questionnaire
                  </>
                )}
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen animated-bg relative">
      {/* Mouse trail effect */}
      <div
        className="blur-trail"
        style={{
          left: mousePosition.x - 150,
          top: mousePosition.y - 150,
        }}
      />

      {/* Floating particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              background: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 10 + 10}s`
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <UnicornStudioEmbed height="100vh" className="h-full w-full" />
        </div>

        {/* Floating orb */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl floating-orb" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl floating-orb" style={{ animationDelay: '3s' }} />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10 rounded-full px-6 py-2">
                <span className="text-sm font-medium text-cyan-400">✨ AI-Powered Validation Platform</span>
              </div>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient leading-tight">
              Validate your startup idea with AI — frictionless, fast, and smart
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto">
              Join a community of founders validating ideas and shaping the future
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button
                onClick={handleStartNow}
                className="btn-glow text-lg px-10 py-7 text-white font-semibold"
              >
                Start Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Scroll to explore</p>
            <div className="w-6 h-10 border-2 border-cyan-500/30 rounded-full flex justify-center mx-auto">
              <motion.div
                className="w-1 h-3 bg-cyan-500 rounded-full mt-2"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* AI Form Section */}
      {showForm && (
        <section id="form-section" className="relative py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              {!showResults ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-8 md:p-12"
                >
                  {/* Progress bar */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-cyan-400">Step {currentStep} of 8</span>
                      <span className="text-sm text-muted-foreground">{Math.round((currentStep / 8) * 100)}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${(currentStep / 8) * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  {/* Step title */}
                  <motion.h2
                    key={`title-${currentStep}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl md:text-3xl font-bold mb-8"
                  >
                    {currentStep === 1 && "Idea Overview"}
                    {currentStep === 2 && "Problem & Motivation"}
                    {currentStep === 3 && "Target Audience"}
                    {currentStep === 4 && "Solution & Uniqueness"}
                    {currentStep === 5 && "Development Stage"}
                    {currentStep === 6 && "Validation Goals"}
                    {currentStep === 7 && "Survey Preferences"}
                    {currentStep === 8 && "Final Settings"}
                  </motion.h2>

                  {/* Step content */}
                  <motion.div
                    key={`content-${currentStep}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {renderStepContent()}
                  </motion.div>

                  {/* Navigation buttons */}
                  {currentStep < 8 && (
                    <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
                      <Button
                        onClick={handleBack}
                        disabled={currentStep === 1}
                        variant="outline"
                        className="glass-card-hover"
                      >
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Back
                      </Button>
                      <Button
                        onClick={handleNext}
                        disabled={!isStepValid()}
                        className="btn-glow"
                      >
                        Next
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card p-8 md:p-12"
                >
                  {/* Success animation */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="flex justify-center mb-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                  </motion.div>

                  <h2 className="text-3xl font-bold text-center mb-4">
                    Your Questionnaire is Ready! 🎉
                  </h2>
                  <p className="text-center text-muted-foreground mb-8">
                    AI has generated {generatedQuestions.length} tailored questions for your idea validation
                  </p>

                  {/* Generated questions */}
                  <div className="space-y-4 mb-8">
                    {generatedQuestions.map((question, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card p-4 hover:bg-white/10 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </span>
                          <p className="text-sm pt-1">{question}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      onClick={handleCopyLink}
                      className="btn-glow flex-1"
                    >
                      {copied ? (
                        <>
                          <CheckCircle2 className="mr-2 h-5 w-5" />
                          Link Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="mr-2 h-5 w-5" />
                          Copy Survey Link
                        </>
                      )}
                    </Button>
                    <Button
                      className="btn-glow-secondary flex-1"
                    >
                      <Share2 className="mr-2 h-5 w-5" />
                      Share Form
                    </Button>
                  </div>

                  <div className="mt-6 text-center">
                    <button
                      onClick={() => {
                        setShowResults(false);
                        setCurrentStep(1);
                        setFormData({
                          ideaOverview: "",
                          motivation: "",
                          problem: "",
                          problemImportance: "",
                          targetUser: "",
                          potentialUsers: "",
                          solution: "",
                          uniqueness: "",
                          stage: "",
                          validationGoal: [],
                          industry: "",
                          tone: "",
                          depth: "",
                          anonymous: false,
                          comments: true
                        });
                      }}
                      className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Create Another Survey
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section id="features" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="text-gradient">StartVal</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to validate your startup idea and connect with fellow founders
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <Card className="glass-card-hover h-full p-6 text-center">
                    <CardContent className="p-0">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} mb-4`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Founder <span className="text-gradient">Community</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover trending ideas, share insights, and connect with fellow entrepreneurs
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-8">
            {["Trending Ideas", "New Posts", "Mentor Insights"].map((tab) => (
              <button
                key={tab}
                className="chip chip-selected"
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Community posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communityPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="glass-card-hover h-full">
                  <CardContent className="p-6">
                    {/* Author */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">
                        {post.avatar}
                      </div>
                      <div>
                        <p className="font-semibold">{post.author}</p>
                        <p className="text-xs text-muted-foreground">2 hours ago</p>
                      </div>
                    </div>

                    {/* Idea */}
                    <h3 className="text-lg font-bold mb-2">{post.idea}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                      {post.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <button className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{post.upvotes}</span>
                      </button>
                      <button className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
                        <MessageSquare className="h-4 w-4" />
                        <span>{post.comments}</span>
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8 glass-card">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-gradient mb-2">StartVal</h3>
              <p className="text-sm text-muted-foreground">
                AI-powered idea validation & founder community platform
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
                <a href="#" className="hover:text-cyan-400 transition-colors">Our Story</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">How It Works</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Pricing</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
                <a href="#" className="hover:text-cyan-400 transition-colors">Founders</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Mentors</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Success Stories</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 StartVal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
