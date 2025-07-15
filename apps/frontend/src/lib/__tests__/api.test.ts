import { APIClient } from '../api'
import { Agent, Conversation, PromptTemplate } from '@/types'

// Mock fetch globally
const mockFetch = jest.fn()
global.fetch = mockFetch

describe('APIClient', () => {
  let apiClient: APIClient

  beforeEach(() => {
    apiClient = new APIClient('https://api.test.com', 'test-token')
    mockFetch.mockClear()
  })

  afterEach(() => {
    jest.resetAllMocks()
  })

  describe('constructor', () => {
    it('initializes with correct base URL and token', () => {
      expect(apiClient).toBeInstanceOf(APIClient)
    })

    it('uses default base URL when not provided', () => {
      const client = new APIClient()
      expect(client).toBeInstanceOf(APIClient)
    })
  })

  describe('request method', () => {
    it('makes GET requests correctly', async () => {
      const mockResponse = { data: 'test' }
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce(mockResponse)
      })

      const result = await apiClient.request('/test')

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/test', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer test-token'
        }
      })
      expect(result).toEqual(mockResponse)
    })

    it('makes POST requests with body correctly', async () => {
      const mockResponse = { id: '1' }
      const requestBody = { name: 'test' }
      
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce(mockResponse)
      })

      const result = await apiClient.request('/test', {
        method: 'POST',
        body: requestBody
      })

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer test-token'
        },
        body: JSON.stringify(requestBody)
      })
      expect(result).toEqual(mockResponse)
    })

    it('handles non-ok responses', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found'
      })

      await expect(apiClient.request('/test')).rejects.toThrow('Request failed: 404 Not Found')
    })

    it('handles network errors', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'))

      await expect(apiClient.request('/test')).rejects.toThrow('Network error')
    })
  })

  describe('agent methods', () => {
    const mockAgent: Agent = {
      id: '1',
      name: 'Test Agent',
      description: 'Test description',
      systemPrompt: 'You are a test agent',
      voiceSettings: {
        voice: 'en-US-Wavenet-D',
        language: 'en-US',
        speechRate: 1.0,
        pitch: 0.0,
        volume: 0.8
      },
      behaviorConfig: {
        responseDelay: 500,
        maxTurnDuration: 300,
        escalationRules: [],
        contextDuration: 3600,
        toolIntegrations: []
      },
      status: 'active',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }

    it('gets agents list', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce([mockAgent])
      })

      const result = await apiClient.getAgents()

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/agents', expect.any(Object))
      expect(result).toEqual([mockAgent])
    })

    it('gets agent by id', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce(mockAgent)
      })

      const result = await apiClient.getAgent('1')

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/agents/1', expect.any(Object))
      expect(result).toEqual(mockAgent)
    })

    it('creates new agent', async () => {
      const newAgent = { ...mockAgent }
      delete (newAgent as any).id
      delete (newAgent as any).createdAt
      delete (newAgent as any).updatedAt

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce(mockAgent)
      })

      const result = await apiClient.createAgent(newAgent)

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/agents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer test-token'
        },
        body: JSON.stringify(newAgent)
      })
      expect(result).toEqual(mockAgent)
    })

    it('updates existing agent', async () => {
      const updates = { name: 'Updated Agent' }

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce({ ...mockAgent, ...updates })
      })

      const result = await apiClient.updateAgent('1', updates)

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/agents/1', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer test-token'
        },
        body: JSON.stringify(updates)
      })
      expect(result).toEqual({ ...mockAgent, ...updates })
    })

    it('deletes agent', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce({})
      })

      await apiClient.deleteAgent('1')

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/agents/1', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer test-token'
        }
      })
    })
  })

  describe('conversation methods', () => {
    const mockConversation: Conversation = {
      id: '1',
      agentId: '1',
      phoneNumber: '+15551234567',
      status: 'completed',
      startedAt: '2024-01-01T00:00:00Z',
      endedAt: '2024-01-01T00:05:00Z',
      durationSeconds: 300,
      transcript: [],
      metadata: {}
    }

    it('gets conversations list', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce([mockConversation])
      })

      const result = await apiClient.getConversations()

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/conversations', expect.any(Object))
      expect(result).toEqual([mockConversation])
    })

    it('gets conversation by id', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce(mockConversation)
      })

      const result = await apiClient.getConversation('1')

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/conversations/1', expect.any(Object))
      expect(result).toEqual(mockConversation)
    })
  })

  describe('template methods', () => {
    const mockTemplate: PromptTemplate = {
      id: '1',
      name: 'Test Template',
      category: 'Test',
      description: 'Test description',
      templateContent: 'Hello {name}',
      variables: [
        { name: 'name', type: 'string', description: 'Name', required: true }
      ],
      usageCount: 0,
      createdAt: '2024-01-01T00:00:00Z'
    }

    it('gets templates list', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce([mockTemplate])
      })

      const result = await apiClient.getTemplates()

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/templates', expect.any(Object))
      expect(result).toEqual([mockTemplate])
    })

    it('gets template by id', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce(mockTemplate)
      })

      const result = await apiClient.getTemplate('1')

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/templates/1', expect.any(Object))
      expect(result).toEqual(mockTemplate)
    })

    it('creates new template', async () => {
      const newTemplate = { ...mockTemplate }
      delete (newTemplate as any).id
      delete (newTemplate as any).usageCount
      delete (newTemplate as any).createdAt

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce(mockTemplate)
      })

      const result = await apiClient.createTemplate(newTemplate)

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/templates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer test-token'
        },
        body: JSON.stringify(newTemplate)
      })
      expect(result).toEqual(mockTemplate)
    })
  })

  describe('analytics methods', () => {
    it('gets analytics data', async () => {
      const mockAnalytics = {
        overview: {
          totalAgents: 5,
          activeConversations: 2,
          totalConversations: 100,
          averageResponseTime: 1.2,
          successRate: 95.5
        }
      }

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValueOnce(mockAnalytics)
      })

      const result = await apiClient.getAnalytics()

      expect(mockFetch).toHaveBeenCalledWith('https://api.test.com/analytics', expect.any(Object))
      expect(result).toEqual(mockAnalytics)
    })
  })
})