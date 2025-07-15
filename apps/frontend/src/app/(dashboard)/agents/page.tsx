'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Bot, 
  MoreHorizontal, 
  Play, 
  Pause, 
  Settings, 
  Trash2,
  Search,
  Filter
} from 'lucide-react'
import { Agent } from '@/types'
import { formatDate, getStatusColor } from '@/lib/utils'

// Mock data for development
const mockAgents: Agent[] = [
  {
    id: '1',
    name: 'Customer Support Bot',
    description: 'Handles general customer inquiries and support requests',
    systemPrompt: 'You are a helpful customer support assistant...',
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
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
    status: 'active'
  },
  {
    id: '2',
    name: 'Sales Assistant',
    description: 'Qualified leads and provides product information',
    systemPrompt: 'You are a knowledgeable sales assistant...',
    voiceSettings: {
      voice: 'en-US-Wavenet-F',
      language: 'en-US',
      speechRate: 1.1,
      pitch: 2.0,
      volume: 0.9
    },
    behaviorConfig: {
      responseDelay: 300,
      maxTurnDuration: 600,
      escalationRules: [],
      contextDuration: 7200,
      toolIntegrations: []
    },
    createdAt: '2024-01-08T15:20:00Z',
    updatedAt: '2024-01-14T11:45:00Z',
    status: 'active'
  },
  {
    id: '3',
    name: 'Technical Support',
    description: 'Provides technical assistance and troubleshooting',
    systemPrompt: 'You are a technical support specialist...',
    voiceSettings: {
      voice: 'en-US-Wavenet-A',
      language: 'en-US',
      speechRate: 0.9,
      pitch: -1.0,
      volume: 0.8
    },
    behaviorConfig: {
      responseDelay: 800,
      maxTurnDuration: 900,
      escalationRules: [],
      contextDuration: 5400,
      toolIntegrations: []
    },
    createdAt: '2024-01-05T09:15:00Z',
    updatedAt: '2024-01-12T16:20:00Z',
    status: 'draft'
  }
]

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>(mockAgents)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.description?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || agent.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleStatusToggle = (agentId: string) => {
    setAgents(prev => prev.map(agent =>
      agent.id === agentId
        ? { ...agent, status: agent.status === 'active' ? 'inactive' : 'active' as Agent['status'] }
        : agent
    ))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agents</h1>
          <p className="text-gray-600">Manage your voicebot agents and configurations</p>
        </div>
        <Link href="/agents/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Agent
          </Button>
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center justify-between space-x-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search agents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64 rounded-md border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        <div className="text-sm text-gray-500">
          {filteredAgents.length} of {agents.length} agents
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredAgents.map((agent) => (
          <Card key={agent.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <Bot className="h-5 w-5 text-blue-600" />
                  <div>
                    <CardTitle className="text-lg">{agent.name}</CardTitle>
                    <Badge 
                      variant={agent.status === 'active' ? 'success' : 
                              agent.status === 'draft' ? 'warning' : 'secondary'}
                      className="mt-1"
                    >
                      {agent.status}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleStatusToggle(agent.id)}
                  >
                    {agent.status === 'active' ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <CardDescription className="line-clamp-2">
                {agent.description}
              </CardDescription>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Voice:</span>
                  <span className="font-medium">{agent.voiceSettings.voice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Language:</span>
                  <span className="font-medium">{agent.voiceSettings.language}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Updated:</span>
                  <span className="font-medium">{formatDate(agent.updatedAt)}</span>
                </div>
              </div>
              
              <div className="flex space-x-2 pt-2">
                <Link href={`/agents/${agent.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    <Settings className="mr-2 h-4 w-4" />
                    Configure
                  </Button>
                </Link>
                <Button variant="outline" size="icon">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredAgents.length === 0 && (
        <Card className="py-12 text-center">
          <CardContent>
            <Bot className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-lg font-semibold text-gray-900">No agents found</h3>
            <p className="mt-2 text-gray-600">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Get started by creating your first voicebot agent'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <Link href="/agents/new">
                <Button className="mt-4">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Agent
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}