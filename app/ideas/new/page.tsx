"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Plus, 
  Sparkles, 
  Brain, 
  Lightbulb, 
  Target, 
  TrendingUp, 
  Users,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  Wand2,
  RefreshCw
} from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore, useIdeasStore } from "@/lib/store";
import Link from "next/link";

const categories = [
  "Health & Fitness",
  "Smart Home",
  "Marketplace",
  "FinTech",
  "EdTech",
  "AI & ML",
  "Sustainability",
  "Entertainment",
  "B2B Tools",
  "Social Media",
  "Gaming",
  "Travel",
  "Food & Beverage",
  "Fashion",
  "Real Estate"
];

interface AIInsight {
  type: 'market' | 'competition' | 'viability' | 'suggestion';
  title: string;
  content: string;
  score?: number;
  icon: any;
  color: string;
}

interface DynamicField {
  id: string;
  type: 'text' | 'textarea' | 'select' | 'number' | 'date';
  label: string;
  placeholder: string;
  required: boolean;
  options?: string[];
  aiGenerated: boolean;
}

export default function NewIdea() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    tags: [] as string[],
    targetAudience: "",
    problem: "",
    solution: "",
    businessModel: "",
    marketSize: "",
    competitiveEdge: "",
    timeline: "",
    budget: ""
  });
  
  const [newTag, setNewTag] = useState("");
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);
  const [dynamicFields, setDynamicFields] = useState<DynamicField[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [completionScore, setCompletionScore] = useState(0);
  const [aiSuggestions, setAiSuggestions] = useState({
    categories: [] as string[],
    tags: [] as string[],
    improvements: [] as string[]
  });
  
  const { isAuthenticated } = useAuthStore();
  const { addIdea, isLoading } = useIdeasStore();
  const router = useRouter();

  const steps = [
    { id: 'basic', title: 'Basic Info', icon: Lightbulb },
    { id: 'details', title: 'Details', icon: Target },
    { id: 'market', title: 'Market Analysis', icon: TrendingUp },
    { id: 'ai-insights', title: 'AI Insights', icon: Brain }
  ];

  // Calculate completion score
  useEffect(() => {
    const requiredFields = ['title', 'description', 'category'];
    const optionalFields = ['targetAudience', 'problemStatement', 'solution', 'businessModel'];
    
    const requiredComplete = requiredFields.filter(field => formData[field as keyof typeof formData]).length;
    const optionalComplete = optionalFields.filter(field => formData[field as keyof typeof formData]).length;
    const tagsComplete = formData.tags.length > 0 ? 1 : 0;
    
    const score = ((requiredComplete / requiredFields.length) * 60) + 
                  ((optionalComplete / optionalFields.length) * 30) + 
                  (tagsComplete * 10);
    
    setCompletionScore(Math.round(score));
  }, [formData]);

  // AI-powered category suggestion
  const suggestCategory = async () => {
    if (!formData.title && !formData.description) return;
    
    setAiLoading(true);
    try {
      // Simulate AI API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock AI category suggestions based on keywords
      const text = (formData.title + " " + formData.description).toLowerCase();
      let suggestedCategories: string[] = [];
      
      if (text.includes('health') || text.includes('fitness') || text.includes('medical')) {
        suggestedCategories = ['Health & Fitness', 'AI & ML'];
      } else if (text.includes('smart') || text.includes('iot') || text.includes('home')) {
        suggestedCategories = ['Smart Home', 'AI & ML'];
      } else if (text.includes('finance') || text.includes('payment') || text.includes('money')) {
        suggestedCategories = ['FinTech', 'B2B Tools'];
      } else if (text.includes('education') || text.includes('learning') || text.includes('teach')) {
        suggestedCategories = ['EdTech', 'AI & ML'];
      } else {
        suggestedCategories = ['AI & ML', 'B2B Tools', 'Social Media'];
      }
      
      setAiSuggestions(prev => ({ ...prev, categories: suggestedCategories }));
      toast.success("AI category suggestions generated!");
    } catch (error) {
      toast.error("Failed to generate suggestions");
    } finally {
      setAiLoading(false);
    }
  };

  // AI-powered tag suggestions
  const suggestTags = async () => {
    if (!formData.title && !formData.description) return;
    
    setAiLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const text = (formData.title + " " + formData.description).toLowerCase();
      let suggestedTags: string[] = [];
      
      if (text.includes('ai') || text.includes('artificial intelligence')) {
        suggestedTags.push('AI', 'Machine Learning', 'Automation');
      }
      if (text.includes('mobile') || text.includes('app')) {
        suggestedTags.push('Mobile App', 'iOS', 'Android');
      }
      if (text.includes('web') || text.includes('website')) {
        suggestedTags.push('Web App', 'SaaS', 'Cloud');
      }
      if (text.includes('social') || text.includes('community')) {
        suggestedTags.push('Social Media', 'Community', 'Networking');
      }
      
      // Add category-based tags
      if (formData.category) {
        switch (formData.category) {
          case 'Health & Fitness':
            suggestedTags.push('Healthcare', 'Wellness', 'Fitness');
            break;
          case 'FinTech':
            suggestedTags.push('Finance', 'Payments', 'Banking');
            break;
          case 'EdTech':
            suggestedTags.push('Education', 'E-learning', 'Students');
            break;
        }
      }
      
      setAiSuggestions(prev => ({ ...prev, tags: Array.from(new Set(suggestedTags)) }));
      toast.success("AI tag suggestions generated!");
    } catch (error) {
      toast.error("Failed to generate tag suggestions");
    } finally {
      setAiLoading(false);
    }
  };

  // Generate dynamic fields based on category
  const generateDynamicFields = async (category: string) => {
    setAiLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      let fields: DynamicField[] = [];
      
      switch (category) {
        case 'Health & Fitness':
          fields = [
            {
              id: 'targetDemographic',
              type: 'select',
              label: 'Target Demographic',
              placeholder: 'Select target demographic',
              required: true,
              options: ['18-25', '26-35', '36-45', '46-55', '55+', 'All Ages'],
              aiGenerated: true
            },
            {
              id: 'healthFocus',
              type: 'select',
              label: 'Health Focus Area',
              placeholder: 'Select focus area',
              required: true,
              options: ['Physical Fitness', 'Mental Health', 'Nutrition', 'Chronic Disease', 'Preventive Care'],
              aiGenerated: true
            }
          ];
          break;
        case 'FinTech':
          fields = [
            {
              id: 'financialService',
              type: 'select',
              label: 'Financial Service Type',
              placeholder: 'Select service type',
              required: true,
              options: ['Payments', 'Lending', 'Investment', 'Insurance', 'Banking', 'Cryptocurrency'],
              aiGenerated: true
            },
            {
              id: 'regulatoryCompliance',
              type: 'textarea',
              label: 'Regulatory Considerations',
              placeholder: 'Describe regulatory compliance requirements...',
              required: false,
              aiGenerated: true
            }
          ];
          break;
        case 'AI & ML':
          fields = [
            {
              id: 'aiTechnology',
              type: 'select',
              label: 'AI Technology',
              placeholder: 'Select AI technology',
              required: true,
              options: ['Natural Language Processing', 'Computer Vision', 'Machine Learning', 'Deep Learning', 'Robotics'],
              aiGenerated: true
            },
            {
              id: 'dataRequirements',
              type: 'textarea',
              label: 'Data Requirements',
              placeholder: 'Describe data needs and sources...',
              required: false,
              aiGenerated: true
            }
          ];
          break;
        default:
          fields = [
            {
              id: 'uniqueValue',
              type: 'textarea',
              label: 'Unique Value Proposition',
              placeholder: 'What makes your idea unique?',
              required: true,
              aiGenerated: true
            }
          ];
      }
      
      setDynamicFields(fields);
      toast.success(`Generated ${fields.length} specialized fields for ${category}!`);
    } catch (error) {
      toast.error("Failed to generate dynamic fields");
    } finally {
      setAiLoading(false);
    }
  };

  // AI Analysis
  const performAIAnalysis = async () => {
    setAiAnalyzing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const insights: AIInsight[] = [
        {
          type: 'market',
          title: 'Market Potential',
          content: 'Based on current trends, this idea has strong market potential with growing demand in the target sector.',
          score: 85,
          icon: TrendingUp,
          color: 'text-green-500'
        },
        {
          type: 'competition',
          title: 'Competitive Landscape',
          content: 'Moderate competition exists, but there are opportunities for differentiation through unique features.',
          score: 70,
          icon: Users,
          color: 'text-yellow-500'
        },
        {
          type: 'viability',
          title: 'Technical Viability',
          content: 'The technical requirements are achievable with current technology and reasonable development timeline.',
          score: 90,
          icon: CheckCircle,
          color: 'text-blue-500'
        },
        {
          type: 'suggestion',
          title: 'AI Recommendations',
          content: 'Consider adding mobile-first approach and focusing on user experience to increase adoption rates.',
          icon: Lightbulb,
          color: 'text-purple-500'
        }
      ];
      
      setAiInsights(insights);
      toast.success("AI analysis completed!");
    } catch (error) {
      toast.error("AI analysis failed");
    } finally {
      setAiAnalyzing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.category) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (formData.tags.length === 0) {
      toast.error("Please add at least one tag");
      return;
    }

    // Patch: add dummy fields to match Idea type
    const ideaToSubmit = {
      ...formData,
      id: '',
      likes: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await addIdea(ideaToSubmit);
    toast.success("Idea submitted successfully!");
    router.push("/ideas");
  };

  const addTag = (tag?: string) => {
    const tagToAdd = tag || newTag.trim();
    if (tagToAdd && !formData.tags.includes(tagToAdd)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagToAdd]
      }));
      if (!tag) setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="text-center py-8">
            <h2 className="text-2xl font-bold mb-2">Access Required</h2>
            <p className="text-muted-foreground mb-4">
              Please sign in to submit ideas
            </p>
            <Button asChild className="button-gradient">
              <Link href="/login">Sign In</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">
              AI-Powered Idea Generator
            </h1>
            <p className="text-muted-foreground">
              Let AI help you refine and validate your startup concept
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium">Completion Progress</span>
              <span className="text-sm text-muted-foreground">{completionScore}%</span>
            </div>
            <Progress value={completionScore} className="h-2" />
          </div>

          {/* Step Navigation */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === currentStep;
                const isCompleted = index < currentStep;
                
                return (
                  <div key={step.id} className="flex items-center">
                    <motion.div
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                        isActive 
                          ? 'border-primary bg-primary text-primary-foreground' 
                          : isCompleted
                          ? 'border-green-500 bg-green-500 text-white'
                          : 'border-muted-foreground bg-background'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <Icon className="h-5 w-5" />
                      )}
                    </motion.div>
                    <span className={`ml-2 text-sm font-medium ${
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    }`}>
                      {step.title}
                    </span>
                    {index < steps.length - 1 && (
                      <div className="w-8 h-px bg-border mx-4" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {/* Step 1: Basic Info */}
            {currentStep === 0 && (
              <motion.div
                key="basic"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5" />
                      Basic Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="title">Idea Title *</Label>
                      <Input
                        id="title"
                        placeholder="Enter a compelling title for your startup idea"
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description *</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe your idea in detail. What problem does it solve? How does it work?"
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        className="min-h-[120px]"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="category">Category *</Label>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={suggestCategory}
                          disabled={aiLoading || (!formData.title && !formData.description)}
                          className="flex items-center gap-2"
                        >
                          {aiLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Sparkles className="h-4 w-4" />
                          )}
                          AI Suggest
                        </Button>
                      </div>
                      <Select 
                        value={formData.category} 
                        onValueChange={(value) => {
                          setFormData(prev => ({ ...prev, category: value }));
                          generateDynamicFields(value);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      
                      {/* AI Category Suggestions */}
                      {aiSuggestions.categories.length > 0 && (
                        <div className="mt-2">
                          <p className="text-sm text-muted-foreground mb-2">AI Suggestions:</p>
                          <div className="flex flex-wrap gap-2">
                            {aiSuggestions.categories.map((category) => (
                              <Badge
                                key={category}
                                variant="outline"
                                className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                                onClick={() => {
                                  setFormData(prev => ({ ...prev, category }));
                                  generateDynamicFields(category);
                                }}
                              >
                                <Sparkles className="h-3 w-3 mr-1" />
                                {category}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Tags *</Label>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={suggestTags}
                          disabled={aiLoading || (!formData.title && !formData.description)}
                          className="flex items-center gap-2"
                        >
                          {aiLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Wand2 className="h-4 w-4" />
                          )}
                          AI Tags
                        </Button>
                      </div>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Add a tag (e.g., AI, mobile, SaaS)"
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                        />
                        <Button type="button" variant="outline" onClick={() => addTag()}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {/* AI Tag Suggestions */}
                      {aiSuggestions.tags.length > 0 && (
                        <div className="mt-2">
                          <p className="text-sm text-muted-foreground mb-2">AI Tag Suggestions:</p>
                          <div className="flex flex-wrap gap-2">
                            {aiSuggestions.tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                                onClick={() => addTag(tag)}
                              >
                                <Sparkles className="h-3 w-3 mr-1" />
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {formData.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {formData.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="cursor-pointer">
                              {tag}
                              <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                className="ml-1 hover:bg-destructive/20 rounded-full p-0.5"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 2: Details */}
            {currentStep === 1 && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Detailed Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="targetAudience">Target Audience</Label>
                        <Textarea
                          id="targetAudience"
                          placeholder="Who is your target audience? Demographics, needs, behaviors..."
                          value={formData.targetAudience}
                          onChange={(e) => setFormData(prev => ({ ...prev, targetAudience: e.target.value }))}
                          className="min-h-[100px]"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label>Tags *</Label>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={suggestTags}
                            disabled={aiLoading || (!formData.title && !formData.description)}
                            className="flex items-center gap-2"
                          >
                            {aiLoading ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Wand2 className="h-4 w-4" />
                            )}
                            AI Tags
                          </Button>
                        </div>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add a tag (e.g., AI, mobile, SaaS)"
                            value={newTag}
                            onChange={(e) => setNewTag(e.target.value)}
                            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                          />
                          <Button type="button" variant="outline" onClick={() => addTag()}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        {/* AI Tag Suggestions */}
                        {aiSuggestions.tags.length > 0 && (
                          <div className="mt-2">
                            <p className="text-sm text-muted-foreground mb-2">AI Tag Suggestions:</p>
                            <div className="flex flex-wrap gap-2">
                              {aiSuggestions.tags.map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="outline"
                                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                                  onClick={() => addTag(tag)}
                                >
                                  <Sparkles className="h-3 w-3 mr-1" />
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        {formData.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {formData.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="cursor-pointer">
                                {tag}
                                <button
                                  type="button"
                                  onClick={() => removeTag(tag)}
                                  className="ml-1 hover:bg-destructive/20 rounded-full p-0.5"
                                >
                                  &times;
                                </button>
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-center pt-6">
                      <Button
                        type="button"
                        onClick={performAIAnalysis}
                        disabled={aiAnalyzing}
                        className="button-gradient flex items-center gap-2"
                      >
                        {aiAnalyzing ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Brain className="h-4 w-4" />
                        )}
                        {aiAnalyzing ? "Analyzing..." : "Run AI Analysis"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 4: AI Insights */}
            {currentStep === 3 && (
              <motion.div
                key="ai-insights"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5" />
                      AI Insights & Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {aiInsights.length === 0 ? (
                      <div className="text-center py-12">
                        <Brain className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-semibold mb-2">No AI Analysis Yet</h3>
                        <p className="text-muted-foreground mb-4">
                          Go back to the Market Analysis step to run AI analysis
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setCurrentStep(2)}
                        >
                          Go to Market Analysis
                        </Button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {aiInsights.map((insight, index) => {
                          const Icon = insight.icon;
                          return (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                              className="p-6 rounded-lg border bg-card"
                            >
                              <div className="flex items-center gap-3 mb-3">
                                <div className={`p-2 rounded-full bg-muted ${insight.color}`}>
                                  <Icon className="h-5 w-5" />
                                </div>
                                <h3 className="font-semibold">{insight.title}</h3>
                                {insight.score && (
                                  <Badge variant="secondary" className="ml-auto">
                                    {insight.score}%
                                  </Badge>
                                )}
                              </div>
                              <p className="text-muted-foreground">{insight.content}</p>
                              {insight.score && (
                                <div className="mt-3">
                                  <Progress value={insight.score} className="h-2" />
                                </div>
                              )}
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 0}
              className="flex items-center gap-2"
            >
              Previous
            </Button>

            <div className="flex gap-4">
              {currentStep < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  className="button-gradient flex items-center gap-2"
                >
                  Next
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => router.back()}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    className="button-gradient flex items-center gap-2"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                    {isLoading ? "Submitting..." : "Submit Idea"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}