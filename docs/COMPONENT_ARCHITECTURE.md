# Component Architecture & Integration Guide

## 🏗️ **Component Hierarchy**

```
app/
├── layout.tsx (Root Layout)
│   ├── Header.tsx (Navigation)
│   │   ├── ThemeToggle
│   │   ├── UserDropdown
│   │   └── MobileMenu
│   └── main (Page Content)
│       └── Toaster (Notifications)

pages/
├── page.tsx (Homepage)
│   ├── HeroSection
│   ├── ConversationalIntelligence
│   ├── FeaturedIdeas
│   ├── Features
│   └── Footer
├── login/page.tsx
│   └── AuthTabs (Login/Signup)
├── dashboard/page.tsx
│   ├── StatsGrid
│   ├── QuickActions
│   └── RecentIdeas
├── ideas/
│   ├── page.tsx (Ideas List)
│   ├── new/page.tsx (AI Form)
│   │   ├── StepNavigation
│   │   ├── ProgressBar
│   │   ├── BasicInfoStep
│   │   ├── DetailsStep
│   │   ├── MarketAnalysisStep
│   │   └── AIInsightsStep
│   └── [id]/
│       ├── page.tsx (Idea Detail)
│       └── questionnaire/page.tsx
│           ├── QuestionCard
│           ├── ProgressBar
│           └── ResultsDisplay
├── discover/page.tsx
│   ├── FilterBar
│   └── IdeasGrid
├── analytics/page.tsx
│   ├── OverviewStats
│   ├── TopPerforming
│   └── RecentActivity
├── profile/page.tsx
│   ├── ProfileCard
│   ├── AccountSettings
│   └── DangerZone
└── support/page.tsx
    ├── ContactOptions
    ├── ContactForm
    └── FAQ
```

## 🎯 **Key Component Details**

### **Header Component (`components/Header.tsx`)**
**Features:**
- Responsive navigation with mobile drawer
- Authentication state management
- Theme toggle (dark/light)
- User dropdown with profile actions
- Active route highlighting

**Props Interface:**
```typescript
// No props - uses global state
```

**State Dependencies:**
- `useAppStore()` for user authentication
- `usePathname()` for active route
- Local state for mobile menu toggle

### **AI Idea Form (`app/ideas/new/page.tsx`)**
**Features:**
- 4-step wizard with progress tracking
- Real-time AI suggestions
- Dynamic field generation
- Form validation and error handling
- Auto-save functionality (ready for implementation)

**Form Data Structure:**
```typescript
interface FormData {
  // Step 1: Basic Info
  title: string;
  description: string;
  category: string;
  tags: string[];
  
  // Step 2: Details
  targetAudience: string;
  problemStatement: string;
  solution: string;
  businessModel: string;
  
  // Step 3: Market Analysis
  marketSize: string;
  competitiveAdvantage: string;
  timeline: string;
  budget: string;
  
  // Dynamic fields (AI-generated)
  [key: string]: any;
}
```

**AI Integration Points:**
```typescript
// Category suggestions
suggestCategory() → calls /api/ai/suggest-categories

// Tag suggestions  
suggestTags() → calls /api/ai/suggest-tags

// Dynamic fields
generateDynamicFields(category) → calls /api/ai/generate-form

// Final analysis
performAIAnalysis() → calls /api/ai/analyze-idea
```

### **AI Questionnaire (`app/ideas/[id]/questionnaire/page.tsx`)**
**Features:**
- Dynamic question generation based on idea
- Multiple question types (text, radio, checkbox, scale)
- Progress tracking
- AI-powered validation analysis
- Results visualization

**Question Types:**
```typescript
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
```

**Analysis Flow:**
1. Load idea data
2. Generate AI questionnaire → `/api/ai/generate-questionnaire`
3. User answers questions
4. Submit responses → `/api/ai/analyze-responses`
5. Display validation results

## 🔄 **State Management Flow**

### **Zustand Store Structure (`lib/store.ts`)**
```typescript
interface AppState {
  // User State
  user: User | null;
  isAuthenticated: boolean;
  
  // Ideas State
  ideas: Idea[];           // All public ideas
  userIdeas: Idea[];       // User's ideas
  
  // UI State
  loading: boolean;
  error: string | null;
  
  // Actions (Ready for API integration)
  login: (email, password) => Promise<boolean>;
  signup: (name, email, password) => Promise<boolean>;
  logout: () => void;
  fetchIdeas: () => Promise<void>;
  addIdea: (ideaData) => Promise<boolean>;
  // ... more actions
}
```

### **Data Flow Examples**

**Idea Submission Flow:**
```
1. User fills AI form → FormData state
2. AI suggestions → API calls → Update suggestions state
3. Form submission → addIdea() → API call → Update userIdeas
4. Success → Navigate to ideas list
5. Optional: Generate questionnaire → Navigate to questionnaire
```

**Authentication Flow:**
```
1. User submits login form → login() action
2. API call to /api/auth/login
3. Success → Store user + token → Update isAuthenticated
4. Persist to localStorage → Redirect to dashboard
```

## 🎨 **Styling Architecture**

### **Design System**
- **Base**: Tailwind CSS with custom configuration
- **Components**: Shadcn/ui component library (40+ components)
- **Theme**: CSS variables for light/dark mode
- **Typography**: Inter font with custom line heights
- **Colors**: 6 color ramps (primary, secondary, accent, success, warning, error)
- **Spacing**: 8px grid system

### **Custom Utility Classes**
```css
.text-gradient {
  @apply bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent;
}

.button-gradient {
  @apply bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700;
}

.card-hover {
  @apply hover:shadow-lg transition-all duration-300 hover:-translate-y-1;
}
```

### **Animation System**
- **Library**: Framer Motion for complex animations
- **Page Transitions**: Fade + slide animations
- **Micro-interactions**: Hover states, button presses
- **Loading States**: Skeleton loaders, spinners
- **Scroll Animations**: Intersection Observer based

**Key Animation Patterns:**
```typescript
// Page enter animation
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}

// Staggered list animation
transition={{ duration: 0.8, delay: index * 0.1 }}

// Hover effects
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

## 📱 **Responsive Design**

### **Breakpoints**
```typescript
// Tailwind breakpoints
sm: '640px'   // Mobile landscape
md: '768px'   // Tablet
lg: '1024px'  // Desktop
xl: '1280px'  // Large desktop
2xl: '1536px' // Extra large
```

### **Mobile-First Approach**
- All components designed mobile-first
- Progressive enhancement for larger screens
- Touch-friendly interactions
- Optimized for thumb navigation

### **Grid Systems**
```typescript
// Common patterns
"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"  // Responsive grid
"flex flex-col lg:flex-row"                       // Stack to row
"hidden md:flex"                                  // Hide on mobile
```

## 🔌 **API Integration Points**

### **Ready for Backend Integration**
All components use the centralized API client (`lib/api.ts`) with these methods:

```typescript
// Authentication
apiClient.login(email, password)
apiClient.register(name, email, password)
apiClient.logout()

// Ideas
apiClient.getIdeas(params?)
apiClient.createIdea(ideaData)
apiClient.updateIdea(id, updates)
apiClient.deleteIdea(id)
apiClient.likeIdea(id)

// AI Services
apiClient.suggestCategories(text)
apiClient.suggestTags(text, category?)
apiClient.generateQuestionnaire(ideaData)
apiClient.analyzeResponses(responses)

// Analytics
apiClient.getUserAnalytics()
apiClient.getIdeaAnalytics(id)
```

### **Error Handling Pattern**
```typescript
try {
  setLoading(true);
  const result = await apiClient.someMethod();
  if (result.success) {
    // Handle success
    toast.success("Operation successful!");
  } else {
    // Handle API error
    toast.error(result.message || "Operation failed");
  }
} catch (error) {
  // Handle network error
  toast.error("Network error occurred");
} finally {
  setLoading(false);
}
```

## 🧪 **Testing Architecture (Ready for Implementation)**

### **Component Testing Structure**
```typescript
// Example test structure
describe('AIIdeaForm', () => {
  it('should render all form steps', () => {});
  it('should validate required fields', () => {});
  it('should call AI suggestions API', () => {});
  it('should submit form data correctly', () => {});
});
```

### **API Testing**
```typescript
// Mock API responses for testing
const mockApiClient = {
  login: jest.fn().mockResolvedValue({ success: true }),
  createIdea: jest.fn().mockResolvedValue({ success: true }),
  // ... other mocked methods
};
```

## 🔧 **Development Workflow**

### **Local Development Setup**
1. Clone repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local`
4. Start development server: `npm run dev`
5. Access at `http://localhost:3000`

### **Build Process**
```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint checking
```

### **Deployment Ready**
- Static export configuration
- Optimized images and fonts
- Environment variable validation
- Error boundary implementation
- Performance monitoring hooks

The frontend is completely ready for backend integration with comprehensive error handling, loading states, and a production-ready user experience!