# Complete API Endpoints Documentation

## 🔗 **Authentication Endpoints**

### POST `/api/auth/login`
**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "name": "John Doe",
      "email": "user@example.com",
      "avatar": "https://...",
      "createdAt": "2024-01-01T00:00:00Z"
    },
    "token": "jwt_token_here",
    "refreshToken": "refresh_token_here"
  }
}
```

### POST `/api/auth/register`
**Request Body:**
```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password123"
}
```

### POST `/api/auth/refresh`
**Request Body:**
```json
{
  "refreshToken": "refresh_token_here"
}
```

## 💡 **Ideas Management Endpoints**

### GET `/api/ideas`
**Query Parameters:**
- `page` (number): Page number for pagination
- `limit` (number): Items per page
- `category` (string): Filter by category
- `search` (string): Search in title/description
- `sort` (string): 'recent', 'popular', 'views'

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "idea_123",
      "title": "AI-Powered Fitness Coach",
      "description": "A personalized fitness app...",
      "category": "Health & Fitness",
      "tags": ["AI", "Fitness", "Health"],
      "author": {
        "id": "user_123",
        "name": "Sarah Johnson",
        "avatar": "https://..."
      },
      "likes": 47,
      "views": 234,
      "isLiked": false,
      "createdAt": "2024-01-15T00:00:00Z",
      "updatedAt": "2024-01-15T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

### POST `/api/ideas`
**Request Body:**
```json
{
  "title": "AI-Powered Fitness Coach",
  "description": "A personalized fitness app that uses AI...",
  "category": "Health & Fitness",
  "tags": ["AI", "Fitness", "Health", "Mobile App"],
  "targetAudience": "Fitness enthusiasts aged 25-45",
  "problemStatement": "Many people struggle with proper form...",
  "solution": "AI-powered app that provides real-time...",
  "businessModel": "Freemium model with premium features",
  "marketSize": "Global fitness app market valued at $4.4B",
  "competitiveAdvantage": "Advanced computer vision technology",
  "timeline": "6 months to MVP",
  "budget": "$50,000 for development"
}
```

### GET `/api/ideas/:id`
**Response:** Single idea object with full details

### PUT `/api/ideas/:id`
**Request Body:** Partial idea object with updates

### DELETE `/api/ideas/:id`
**Response:**
```json
{
  "success": true,
  "message": "Idea deleted successfully"
}
```

### POST `/api/ideas/:id/like`
**Response:**
```json
{
  "success": true,
  "data": {
    "likes": 48,
    "isLiked": true
  }
}
```

## 🤖 **AI Service Endpoints**

### POST `/api/ai/suggest-categories`
**Request Body:**
```json
{
  "text": "AI-powered fitness app that provides personalized workouts"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "suggestions": ["Health & Fitness", "AI & ML", "Mobile Apps"],
    "confidence": [0.95, 0.87, 0.72]
  }
}
```

### POST `/api/ai/suggest-tags`
**Request Body:**
```json
{
  "text": "AI-powered fitness app",
  "category": "Health & Fitness"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "suggestions": ["AI", "Fitness", "Health", "Mobile App", "Personalization"]
  }
}
```

### POST `/api/ai/generate-form`
**Request Body:**
```json
{
  "category": "Health & Fitness",
  "title": "AI-Powered Fitness Coach",
  "description": "A personalized fitness app..."
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "fields": [
      {
        "id": "targetDemographic",
        "type": "select",
        "label": "Target Demographic",
        "placeholder": "Select target demographic",
        "required": true,
        "options": ["18-25", "26-35", "36-45", "46-55", "55+"],
        "aiGenerated": true
      }
    ]
  }
}
```

### POST `/api/ai/analyze-idea`
**Request Body:**
```json
{
  "title": "AI-Powered Fitness Coach",
  "description": "A personalized fitness app...",
  "category": "Health & Fitness",
  "targetAudience": "Fitness enthusiasts",
  "problemStatement": "People struggle with form",
  "solution": "AI provides real-time feedback"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "insights": [
      {
        "type": "market",
        "title": "Market Potential",
        "content": "Strong market potential with growing demand",
        "score": 85,
        "color": "text-green-500"
      }
    ],
    "overallScore": 78,
    "recommendations": [
      "Consider mobile-first approach",
      "Focus on user experience"
    ]
  }
}
```

### POST `/api/ai/generate-questionnaire`
**Request Body:**
```json
{
  "ideaId": "idea_123",
  "ideaData": {
    "title": "AI-Powered Fitness Coach",
    "category": "Health & Fitness",
    "description": "..."
  }
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "questions": [
      {
        "id": "market-1",
        "type": "scale",
        "question": "How well do you understand your target market?",
        "description": "Rate your knowledge of customer needs",
        "required": true,
        "scaleMin": 1,
        "scaleMax": 10,
        "scaleLabels": {
          "min": "Very Limited",
          "max": "Expert Level"
        },
        "category": "market",
        "aiGenerated": true
      }
    ]
  }
}
```

### POST `/api/ai/analyze-responses`
**Request Body:**
```json
{
  "ideaId": "idea_123",
  "responses": [
    {
      "questionId": "market-1",
      "answer": 7
    },
    {
      "questionId": "product-1",
      "answer": "Prototype/MVP in development"
    }
  ]
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "score": 78,
    "category": "Promising with Areas for Improvement",
    "insights": [
      "Strong market understanding",
      "Clear value proposition"
    ],
    "recommendations": [
      "Conduct more customer interviews",
      "Validate pricing strategy"
    ],
    "strengths": [
      "Clear problem-solution fit",
      "Experienced team"
    ],
    "weaknesses": [
      "Limited competitive analysis",
      "Uncertain acquisition strategy"
    ]
  }
}
```

## 📊 **Analytics Endpoints**

### GET `/api/analytics/user`
**Response:**
```json
{
  "success": true,
  "data": {
    "totalIdeas": 12,
    "totalLikes": 147,
    "totalViews": 1234,
    "totalComments": 89,
    "avgEngagement": 12.5,
    "topPerforming": [
      {
        "id": "idea_123",
        "title": "AI-Powered Fitness Coach",
        "views": 456,
        "likes": 67,
        "category": "Health & Fitness"
      }
    ],
    "recentActivity": [
      {
        "type": "view",
        "idea": "AI-Powered Fitness Coach",
        "count": 12,
        "time": "2 hours ago"
      }
    ]
  }
}
```

### GET `/api/analytics/ideas/:id`
**Response:**
```json
{
  "success": true,
  "data": {
    "views": 234,
    "likes": 47,
    "comments": 12,
    "shares": 5,
    "viewsOverTime": [
      { "date": "2024-01-01", "views": 10 },
      { "date": "2024-01-02", "views": 15 }
    ],
    "demographics": {
      "ageGroups": {
        "18-25": 30,
        "26-35": 45,
        "36-45": 25
      },
      "locations": {
        "US": 60,
        "EU": 25,
        "Asia": 15
      }
    }
  }
}
```

## 💬 **Comments Endpoints**

### GET `/api/comments/idea/:ideaId`
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "comment_123",
      "content": "Great idea! I would definitely use this.",
      "author": {
        "id": "user_456",
        "name": "Mike Chen",
        "avatar": "https://..."
      },
      "likes": 5,
      "isLiked": false,
      "createdAt": "2024-01-15T10:30:00Z",
      "replies": [
        {
          "id": "reply_123",
          "content": "Thanks for the feedback!",
          "author": {
            "id": "user_123",
            "name": "Sarah Johnson"
          },
          "createdAt": "2024-01-15T11:00:00Z"
        }
      ]
    }
  ]
}
```

### POST `/api/comments`
**Request Body:**
```json
{
  "ideaId": "idea_123",
  "content": "This is a fantastic idea!",
  "parentId": null // or comment_id for replies
}
```

## 📁 **File Upload Endpoints**

### POST `/api/upload/image`
**Request:** FormData with image file
**Response:**
```json
{
  "success": true,
  "data": {
    "url": "https://cloudinary.com/image/upload/v123/image.jpg",
    "publicId": "image_123",
    "width": 1920,
    "height": 1080,
    "format": "jpg",
    "size": 245760
  }
}
```

## 🔔 **Notifications Endpoints**

### GET `/api/notifications`
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "notif_123",
      "type": "like",
      "title": "Someone liked your idea",
      "message": "Mike Chen liked your idea 'AI-Powered Fitness Coach'",
      "read": false,
      "createdAt": "2024-01-15T10:30:00Z",
      "data": {
        "ideaId": "idea_123",
        "userId": "user_456"
      }
    }
  ]
}
```

## 🆘 **Support Endpoints**

### POST `/api/support/contact`
**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Feature Request",
  "message": "I would like to suggest a new feature..."
}
```

### GET `/api/support/faq`
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "faq_1",
      "question": "How do I submit a new idea?",
      "answer": "You can submit a new idea by clicking...",
      "category": "general",
      "order": 1
    }
  ]
}
```

## 🔐 **Error Response Format**

All endpoints return errors in this format:
```json
{
  "success": false,
  "error": "Validation failed",
  "message": "Please check your input",
  "errors": {
    "email": ["Email is required"],
    "password": ["Password must be at least 8 characters"]
  },
  "code": "VALIDATION_ERROR",
  "status": 400
}
```

## 🔑 **Authentication Headers**

All authenticated requests should include:
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
X-API-Key: <api_key>
```

## 📝 **Rate Limiting**

- **General endpoints**: 100 requests per 15 minutes
- **AI endpoints**: 20 requests per 15 minutes
- **Upload endpoints**: 10 requests per 15 minutes

## 🔄 **Webhook Endpoints (Optional)**

### POST `/api/webhooks/ai-analysis-complete`
For async AI processing completion notifications

### POST `/api/webhooks/email-status`
For email delivery status updates