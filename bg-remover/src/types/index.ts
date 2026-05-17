// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  plan: 'free' | 'pro' | 'enterprise';
  credits: number;
  totalProcessed: number;
  createdAt: Date;
  updatedAt: Date;
}

// Image processing types
export interface ProcessedImage {
  id: string;
  userId: string;
  originalUrl: string;
  processedUrl: string;
  thumbnailUrl?: string;
  fileName: string;
  fileSize: number;
  width: number;
  height: number;
  backgroundType: BackgroundType;
  backgroundColor?: string;
  status: 'processing' | 'completed' | 'failed';
  createdAt: Date;
}

export type BackgroundType = 'transparent' | 'solid' | 'gradient' | 'custom' | 'blur';

export interface BackgroundOption {
  type: BackgroundType;
  value?: string;
  label: string;
  preview?: string;
}

// Subscription & Payment types
export interface Subscription {
  id: string;
  userId: string;
  stripeSubscriptionId: string;
  plan: 'pro' | 'enterprise';
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: {
    monthly: number;
    yearly: number;
  };
  features: string[];
  limits: {
    imagesPerMonth: number;
    maxResolution: string;
    batchProcessing: boolean;
    apiAccess: boolean;
    prioritySupport: boolean;
  };
  popular?: boolean;
  stripePriceId?: {
    monthly: string;
    yearly: string;
  };
}

// API Key types
export interface ApiKey {
  id: string;
  userId: string;
  name: string;
  key: string;
  lastUsed?: Date;
  requestCount: number;
  createdAt: Date;
  isActive: boolean;
}

// Dashboard types
export interface DashboardStats {
  totalProcessed: number;
  creditsRemaining: number;
  creditsUsedThisMonth: number;
  savedImages: number;
  plan: string;
  nextBillingDate?: Date;
}

export interface UploadHistoryItem {
  id: string;
  fileName: string;
  originalUrl: string;
  processedUrl: string;
  createdAt: Date;
  fileSize: number;
  status: 'completed' | 'failed';
}

// Component props
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  description?: string;
}
