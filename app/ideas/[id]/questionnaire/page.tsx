"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Brain, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft, 
  Loader2, 
  Sparkles,
  Target,
  Users,
  DollarSign,
  Clock,
  BarChart3,
  Lightbulb,
  RefreshCw,
  Download,
  Share2
} from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuthStore } from "@/lib/store";
import Link from 'next/link';

interface Question {
  id: string;
  type: 'text' | 'textarea' | 'radio' | 'checkbox' | 'select' | 'scale';
  question: string;
  description?: string;
  required: boolean;
  options?: string[];
  scaleMin?: number;
  scaleMax?: number;
  scaleLabels?: { min: string; max: string };
  category: 'market' | 'product' | 'business' | 'technical' | 'financial';
  aiGenerated: boolean;
}

interface QuestionnaireResponse {
  questionId: string;
  answer: string | string[] | number;
}

interface ValidationResult {
  score: number;
  category: string;
  insights: string[];
  recommendations: string[];
  strengths: string[];
  weaknesses: string[];
}

export default function AIQuestionnaire() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [responses, setResponses] = useState<QuestionnaireResponse[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [validationResults, setValidationResults] = useState<ValidationResult | null>(null);
  const [ideaData, setIdeaData] = useState<any>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isAuthenticated) {
      loadIdeaAndGenerateQuestionnaire();
    }
  }, [isAuthenticated, params.id]);

  useEffect(() => {
    if (questions.length > 0) {
      const computed = ((currentQuestionIndex + 1) / questions.length) * 100;
      setProgress(Number.isFinite(computed) ? computed : 0);
    } else {
      setProgress(0);
    }
  }, [currentQuestionIndex, questions.length]);

  const loadIdeaAndGenerateQuestionnaire = async () => {
    setIsGenerating(true);
    try {
      // Simulate loading idea data
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock idea data
      const mockIdea = {
        id: params.id,
        title: "AI-Powered Fitness Coach",
        description: "A personalized fitness app that uses AI to create custom workout plans",
        category: "Health & Fitness",
        tags: ["AI", "Fitness", "Health", "Mobile App"]
      };
      
      setIdeaData(mockIdea);
      
      // Generate AI questionnaire based on idea
      await generateAIQuestionnaire(mockIdea);
      
    } catch (error) {
      toast.error("Failed to load idea data");
    } finally {
      setIsGenerating(false);
    }
  };

  const generateAIQuestionnaire = async (idea: any) => {
    try {
      // Simulate AI API call to generate questions
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate category-specific questions based on idea
      const generatedQuestions: Question[] = [
        // Market Validation Questions
        {
          id: 'market-1',
          type: 'scale',
          question: 'How well do you understand your target market?',
          description: 'Rate your knowledge of customer needs, behaviors, and market size',
          required: true,
          scaleMin: 1,
          scaleMax: 10,
          scaleLabels: { min: 'Very Limited', max: 'Expert Level' },
          category: 'market',
          aiGenerated: true
        },
        {
          id: 'market-2',
          type: 'radio',
          question: 'Have you validated this problem with potential customers?',
          required: true,
          options: [
            'Yes, extensively through surveys and interviews',
            'Yes, through informal conversations',
            'Partially, some research done',
            'No, but planning to',
            'No validation yet'
          ],
          category: 'market',
          aiGenerated: true
        },
        {
          id: 'market-3',
          type: 'textarea',
          question: 'Describe your ideal customer in detail',
          description: 'Include demographics, psychographics, pain points, and current solutions they use',
          required: true,
          category: 'market',
          aiGenerated: true
        },
        
        // Product Questions
        {
          id: 'product-1',
          type: 'radio',
          question: 'What stage is your product development in?',
          required: true,
          options: [
            'Just an idea',
            'Concept with wireframes/mockups',
            'Prototype/MVP in development',
            'Beta version available',
            'Fully launched product'
          ],
          category: 'product',
          aiGenerated: true
        },
        {
          id: 'product-2',
          type: 'checkbox',
          question: 'Which features are most critical for your MVP?',
          description: 'Select all that apply based on your idea',
          required: true,
          options: [
            'User authentication and profiles',
            'AI-powered recommendations',
            'Real-time data processing',
            'Mobile app functionality',
            'Social features and sharing',
            'Payment processing',
            'Analytics and reporting',
            'Third-party integrations'
          ],
          category: 'product',
          aiGenerated: true
        },
        
        // Business Model Questions
        {
          id: 'business-1',
          type: 'radio',
          question: 'What is your primary revenue model?',
          required: true,
          options: [
            'Subscription (monthly/yearly)',
            'One-time purchase',
            'Freemium with premium features',
            'Advertising revenue',
            'Commission/marketplace fees',
            'Enterprise licensing',
            'Still deciding'
          ],
          category: 'business',
          aiGenerated: true
        },
        {
          id: 'business-2',
          type: 'text',
          question: 'What would you charge for your core offering?',
          description: 'Provide your pricing strategy or range',
          required: true,
          category: 'business',
          aiGenerated: true
        },
        
        // Technical Questions
        {
          id: 'technical-1',
          type: 'scale',
          question: 'How would you rate your technical expertise for this project?',
          description: 'Consider the technical requirements of your idea',
          required: true,
          scaleMin: 1,
          scaleMax: 10,
          scaleLabels: { min: 'Non-technical', max: 'Expert Developer' },
          category: 'technical',
          aiGenerated: true
        },
        {
          id: 'technical-2',
          type: 'checkbox',
          question: 'What technical challenges do you anticipate?',
          description: 'Select all potential challenges',
          required: false,
          options: [
            'AI/ML model development',
            'Scalability and performance',
            'Data privacy and security',
            'Mobile app development',
            'Real-time processing',
            'Third-party API integrations',
            'Database design and management',
            'User interface/experience design'
          ],
          category: 'technical',
          aiGenerated: true
        },
        
        // Financial Questions
        {
          id: 'financial-1',
          type: 'select',
          question: 'How much funding do you need to reach MVP?',
          required: true,
          options: [
            'Less than $10,000',
            '$10,000 - $50,000',
            '$50,000 - $100,000',
            '$100,000 - $500,000',
            '$500,000 - $1,000,000',
            'More than $1,000,000'
          ],
          category: 'financial',
          aiGenerated: true
        },
        {
          id: 'financial-2',
          type: 'radio',
          question: 'What is your funding strategy?',
          required: true,
          options: [
            'Self-funded/bootstrapped',
            'Friends and family',
            'Angel investors',
            'Venture capital',
            'Crowdfunding',
            'Government grants',
            'Bank loans',
            'Still exploring options'
          ],
          category: 'financial',
          aiGenerated: true
        }
      ];
      
      setQuestions(generatedQuestions);
      toast.success(`Generated ${generatedQuestions.length} AI-powered validation questions!`);
      
    } catch (error) {
      toast.error("Failed to generate questionnaire");
    }
  };

  const handleAnswerChange = (questionId: string, answer: string | string[] | number) => {
    setResponses(prev => {
      const existing = prev.find(r => r.questionId === questionId);
      if (existing) {
        return prev.map(r => r.questionId === questionId ? { ...r, answer } : r);
      } else {
        return [...prev, { questionId, answer }];
      }
    });
  };

  const getCurrentAnswer = (questionId: string) => {
    return responses.find(r => r.questionId === questionId)?.answer;
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const analyzeResponses = async () => {
    setIsAnalyzing(true);
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Generate validation results based on responses
      const results: ValidationResult = {
        score: 78,
        category: 'Promising with Areas for Improvement',
        insights: [
          'Strong market understanding and customer validation',
          'Clear value proposition for target audience',
          'Realistic technical approach for MVP development',
          'Well-defined revenue model with market precedent'
        ],
        recommendations: [
          'Conduct more extensive customer interviews to validate pricing',
          'Consider starting with a simpler MVP to test core assumptions',
          'Develop a more detailed go-to-market strategy',
          'Build strategic partnerships early for user acquisition'
        ],
        strengths: [
          'Clear problem-solution fit',
          'Experienced team with relevant skills',
          'Reasonable funding requirements',
          'Scalable business model'
        ],
        weaknesses: [
          'Limited competitive analysis',
          'Uncertain customer acquisition strategy',
          'Technical complexity may delay launch',
          'Pricing strategy needs validation'
        ]
      };
      
      setValidationResults(results);
      toast.success("AI validation analysis completed!");
      
    } catch (error) {
      toast.error("Analysis failed");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const regenerateQuestionnaire = async () => {
    if (ideaData) {
      setQuestions([]);
      setResponses([]);
      setCurrentQuestionIndex(0);
      setValidationResults(null);
      await generateAIQuestionnaire(ideaData);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="text-center py-8">
            <h2 className="text-2xl font-bold mb-2">Access Required</h2>
            <p className="text-muted-foreground mb-4">
              Please sign in to access the AI questionnaire
            </p>
            <Button asChild className="button-gradient">
              <Link href="/login">Sign In</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isGenerating) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="text-center py-8">
            <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin text-primary" />
            <h2 className="text-2xl font-bold mb-2">Generating AI Questionnaire</h2>
            <p className="text-muted-foreground">
              Our AI is creating personalized validation questions for your idea...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (validationResults) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="mb-8">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold text-gradient mb-2">
                  AI Validation Results
                </CardTitle>
                <p className="text-muted-foreground">
                  Comprehensive analysis of your startup idea
                </p>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-4">
                    <span className="text-3xl font-bold text-primary">{validationResults.score}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{validationResults.category}</h3>
                  <Progress value={validationResults.score} className="max-w-md mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        Strengths
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {validationResults.strengths.map((strength, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-orange-600">
                        <Target className="h-5 w-5" />
                        Areas for Improvement
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {validationResults.weaknesses.map((weakness, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Target className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{weakness}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5" />
                      AI Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {validationResults.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Badge variant="outline" className="mt-0.5">
                            {index + 1}
                          </Badge>
                          <span className="text-sm">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <div className="flex flex-wrap gap-4 mt-8 justify-center">
                  <Button onClick={regenerateQuestionnaire} variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Retake Questionnaire
                  </Button>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                  <Button variant="outline">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Results
                  </Button>
                  <Button asChild className="button-gradient">
                    <Link href="/ideas">
                      Back to Ideas
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const currentAnswer = getCurrentAnswer(currentQuestion?.id);
  const canProceed = !currentQuestion?.required || currentAnswer !== undefined;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">
              AI Validation Questionnaire
            </h1>
            <p className="text-muted-foreground mb-4">
              Answer these AI-generated questions to validate your startup idea
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
              <Badge variant="secondary">{Math.round(progress)}% Complete</Badge>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <Progress value={Number.isFinite(progress) ? progress : 0} className="h-2" />
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="capitalize">
                      {currentQuestion?.category}
                    </Badge>
                    {currentQuestion?.aiGenerated && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        AI Generated
                      </Badge>
                    )}
                    {currentQuestion?.required && (
                      <Badge variant="destructive">Required</Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl">
                    {currentQuestion?.question}
                  </CardTitle>
                  {currentQuestion?.description && (
                    <p className="text-muted-foreground">
                      {currentQuestion.description}
                    </p>
                  )}
                </CardHeader>
                <CardContent>
                  {/* Render different input types based on question type */}
                  {currentQuestion?.type === 'text' && (
                    <Input
                      value={currentAnswer as string || ''}
                      onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                      placeholder="Enter your answer..."
                    />
                  )}

                  {currentQuestion?.type === 'textarea' && (
                    <Textarea
                      value={currentAnswer as string || ''}
                      onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                      placeholder="Enter your detailed answer..."
                      className="min-h-[120px]"
                    />
                  )}

                  {currentQuestion?.type === 'radio' && (
                    <RadioGroup
                      value={currentAnswer as string || ''}
                      onValueChange={(value) => handleAnswerChange(currentQuestion.id, value)}
                    >
                      {currentQuestion.options?.map((option) => (
                        <div key={option} className="flex items-center space-x-2">
                          <RadioGroupItem value={option} id={option} />
                          <Label htmlFor={option} className="cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  )}

                  {currentQuestion?.type === 'checkbox' && (
                    <div className="space-y-3">
                      {currentQuestion.options?.map((option) => {
                        const selectedOptions = (currentAnswer as string[]) || [];
                        return (
                          <div key={option} className="flex items-center space-x-2">
                            <Checkbox
                              id={option}
                              checked={selectedOptions.includes(option)}
                              onCheckedChange={(checked) => {
                                const current = (currentAnswer as string[]) || [];
                                if (checked) {
                                  handleAnswerChange(currentQuestion.id, [...current, option]);
                                } else {
                                  handleAnswerChange(currentQuestion.id, current.filter(o => o !== option));
                                }
                              }}
                            />
                            <Label htmlFor={option} className="cursor-pointer">
                              {option}
                            </Label>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {currentQuestion?.type === 'select' && (
                    <Select
                      value={currentAnswer as string || ''}
                      onValueChange={(value) => handleAnswerChange(currentQuestion.id, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select an option..." />
                      </SelectTrigger>
                      <SelectContent>
                        {currentQuestion.options?.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}

                  {currentQuestion?.type === 'scale' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{currentQuestion.scaleLabels?.min}</span>
                        <span>{currentQuestion.scaleLabels?.max}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        {Array.from({ length: (currentQuestion.scaleMax || 10) - (currentQuestion.scaleMin || 1) + 1 }, (_, i) => {
                          const value = (currentQuestion.scaleMin || 1) + i;
                          return (
                            <button
                              key={value}
                              type="button"
                              onClick={() => handleAnswerChange(currentQuestion.id, value)}
                              className={`w-8 h-8 rounded-full border-2 transition-all ${
                                currentAnswer === value
                                  ? 'border-primary bg-primary text-primary-foreground'
                                  : 'border-muted-foreground hover:border-primary'
                              }`}
                            >
                              {value}
                            </button>
                          );
                        })}
                      </div>
                      <div className="text-center">
                        <span className="text-sm text-muted-foreground">
                          Selected: {currentAnswer || 'None'}
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevQuestion}
              disabled={currentQuestionIndex === 0}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </Button>

            {isLastQuestion ? (
              <Button
                onClick={analyzeResponses}
                disabled={!canProceed || isAnalyzing}
                className="button-gradient flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Brain className="h-4 w-4" />
                )}
                {isAnalyzing ? 'Analyzing...' : 'Get AI Analysis'}
              </Button>
            ) : (
              <Button
                onClick={nextQuestion}
                disabled={!canProceed}
                className="button-gradient flex items-center gap-2"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}