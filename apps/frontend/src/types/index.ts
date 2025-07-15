export interface Agent {
  id: string
  name: string
  description?: string
  systemPrompt: string
  voiceSettings: VoiceSettings
  behaviorConfig: BehaviorConfig
  createdAt: string
  updatedAt: string
  status: 'active' | 'inactive' | 'draft'
}

export interface VoiceSettings {
  voice: string
  language: string
  speechRate: number
  pitch: number
  volume: number
}

export interface BehaviorConfig {
  responseDelay: number
  maxTurnDuration: number
  escalationRules: EscalationRule[]
  contextDuration: number
  toolIntegrations: ToolIntegration[]
}

export interface EscalationRule {
  id: string
  trigger: 'timeout' | 'keyword' | 'sentiment' | 'error_count'
  threshold: string | number
  action: 'transfer' | 'end_call' | 'fallback_prompt'
  metadata?: Record<string, any>
}

export interface ToolIntegration {
  id: string
  name: string
  endpoint: string
  enabled: boolean
  config: Record<string, any>
}

export interface Conversation {
  id: string
  agentId: string
  phoneNumber: string
  status: 'active' | 'completed' | 'failed'
  startedAt: string
  endedAt?: string
  durationSeconds?: number
  transcript: Message[]
  metadata: Record<string, any>
}

export interface Message {
  id: string
  conversationId: string
  role: 'user' | 'assistant'
  content: string
  audioUrl?: string
  timestamp: string
  metadata: Record<string, any>
}

export interface PromptTemplate {
  id: string
  name: string
  category: string
  description: string
  templateContent: string
  variables: TemplateVariable[]
  usageCount: number
  createdAt: string
}

export interface TemplateVariable {
  name: string
  type: 'string' | 'number' | 'boolean' | 'array'
  description: string
  defaultValue?: any
  required: boolean
}

export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'user' | 'viewer'
  apiKeyHash?: string
  createdAt: string
  lastLogin?: string
}

export interface AnalyticsData {
  overview: {
    totalAgents: number
    activeConversations: number
    totalConversations: number
    averageResponseTime: number
    successRate: number
  }
  conversations: {
    daily: Array<{ date: string; count: number }>
    byAgent: Array<{ agentId: string; agentName: string; count: number }>
    avgDuration: number
    completionRate: number
  }
  performance: {
    responseTime: Array<{ timestamp: string; value: number }>
    errorRate: Array<{ timestamp: string; value: number }>
    uptime: number
  }
  usage: {
    apiCalls: number
    storageUsed: number
    bandwidthUsed: number
    costs: {
      twilio: number
      googleAI: number
      cloudflare: number
      total: number
    }
  }
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  errors?: string[]
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export type ConversationStatus = 'active' | 'completed' | 'failed'
export type AgentStatus = 'active' | 'inactive' | 'draft'
export type UserRole = 'admin' | 'user' | 'viewer'