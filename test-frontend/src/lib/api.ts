import { Agent, Conversation, PromptTemplate, AnalyticsData, ApiResponse, PaginatedResponse } from '@/types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8787'

class ApiClient {
  private baseUrl: string
  private token: string | null = null

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  setToken(token: string) {
    this.token = token
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Agent Management
  async getAgents(): Promise<ApiResponse<Agent[]>> {
    return this.request<Agent[]>('/api/agents')
  }

  async getAgent(id: string): Promise<ApiResponse<Agent>> {
    return this.request<Agent>(`/api/agents/${id}`)
  }

  async createAgent(agent: Omit<Agent, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Agent>> {
    return this.request<Agent>('/api/agents', {
      method: 'POST',
      body: JSON.stringify(agent),
    })
  }

  async updateAgent(id: string, agent: Partial<Agent>): Promise<ApiResponse<Agent>> {
    return this.request<Agent>(`/api/agents/${id}`, {
      method: 'PUT',
      body: JSON.stringify(agent),
    })
  }

  async deleteAgent(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/api/agents/${id}`, {
      method: 'DELETE',
    })
  }

  // Conversation Management
  async getConversations(params?: {
    page?: number
    limit?: number
    agentId?: string
    status?: string
  }): Promise<ApiResponse<PaginatedResponse<Conversation>>> {
    const searchParams = new URLSearchParams()
    if (params?.page) searchParams.set('page', params.page.toString())
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    if (params?.agentId) searchParams.set('agentId', params.agentId)
    if (params?.status) searchParams.set('status', params.status)

    const queryString = searchParams.toString()
    return this.request<PaginatedResponse<Conversation>>(
      `/api/conversations${queryString ? `?${queryString}` : ''}`
    )
  }

  async getConversation(id: string): Promise<ApiResponse<Conversation>> {
    return this.request<Conversation>(`/api/conversations/${id}`)
  }

  async getConversationAnalytics(id: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/api/conversations/${id}/analytics`)
  }

  // Template Management
  async getPromptTemplates(): Promise<ApiResponse<PromptTemplate[]>> {
    return this.request<PromptTemplate[]>('/api/templates')
  }

  async getPromptTemplate(id: string): Promise<ApiResponse<PromptTemplate>> {
    return this.request<PromptTemplate>(`/api/templates/${id}`)
  }

  async createPromptTemplate(template: Omit<PromptTemplate, 'id' | 'usageCount' | 'createdAt'>): Promise<ApiResponse<PromptTemplate>> {
    return this.request<PromptTemplate>('/api/templates', {
      method: 'POST',
      body: JSON.stringify(template),
    })
  }

  async updatePromptTemplate(id: string, template: Partial<PromptTemplate>): Promise<ApiResponse<PromptTemplate>> {
    return this.request<PromptTemplate>(`/api/templates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(template),
    })
  }

  async deletePromptTemplate(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/api/templates/${id}`, {
      method: 'DELETE',
    })
  }

  // Analytics
  async getAnalyticsOverview(): Promise<ApiResponse<AnalyticsData['overview']>> {
    return this.request<AnalyticsData['overview']>('/api/analytics/overview')
  }

  async getConversationAnalytics(): Promise<ApiResponse<AnalyticsData['conversations']>> {
    return this.request<AnalyticsData['conversations']>('/api/analytics/conversations')
  }

  async getPerformanceAnalytics(): Promise<ApiResponse<AnalyticsData['performance']>> {
    return this.request<AnalyticsData['performance']>('/api/analytics/performance')
  }

  async getUsageAnalytics(): Promise<ApiResponse<AnalyticsData['usage']>> {
    return this.request<AnalyticsData['usage']>('/api/analytics/usage')
  }

  // Authentication
  async login(email: string, password: string): Promise<ApiResponse<{ token: string; user: any }>> {
    return this.request<{ token: string; user: any }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  }

  async logout(): Promise<ApiResponse<void>> {
    return this.request<void>('/api/auth/logout', {
      method: 'POST',
    })
  }

  async getCurrentUser(): Promise<ApiResponse<any>> {
    return this.request<any>('/api/auth/me')
  }
}

export const apiClient = new ApiClient(API_BASE_URL)
export default apiClient