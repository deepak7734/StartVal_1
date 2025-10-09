"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  createdAt?: string | Date;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setToken: (token) => set({ token }),
      setLoading: (isLoading) => set({ isLoading }),
      
      login: (user, token) => set({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
      }),
      
      logout: () => set({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);

// Ideas store for managing idea state
interface Idea {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  problem: string;
  solution: string;
  businessModel: string;
  marketSize: string;
  competitiveEdge: string;
  budget: string;
  timeline: string;
  likes: number;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: string;
    name?: string;
    email: string;
    avatar?: string;
  };

  author?: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  };
  views?: number;
  isLiked?: boolean;
}

interface IdeasState {
  ideas: Idea[];
  currentIdea: Idea | null;
  isLoading: boolean;
  
  // Actions
  setIdeas: (ideas: Idea[]) => void;
  addIdea: (idea: Idea) => void;
  updateIdea: (id: string, updates: Partial<Idea>) => void;
  deleteIdea: (id: string) => void;
  setCurrentIdea: (idea: Idea | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useIdeasStore = create<IdeasState>((set) => ({
  ideas: [],
  currentIdea: null,
  isLoading: false,

  setIdeas: (ideas) => set({ ideas }),
  addIdea: (idea) => set((state) => ({ ideas: [idea, ...state.ideas] })),
  updateIdea: (id, updates) => set((state) => ({
    ideas: state.ideas.map(idea => 
      idea.id === id ? { ...idea, ...updates } : idea
    ),
    currentIdea: state.currentIdea?.id === id 
      ? { ...state.currentIdea, ...updates } 
      : state.currentIdea,
  })),
  deleteIdea: (id) => set((state) => ({
    ideas: state.ideas.filter(idea => idea.id !== id),
    currentIdea: state.currentIdea?.id === id ? null : state.currentIdea,
  })),
  setCurrentIdea: (idea) => set({ currentIdea: idea }),
  setLoading: (loading) => set({ isLoading: loading }),
}));