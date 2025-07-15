'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  MessageSquare, 
  Phone, 
  Clock, 
  User, 
  Search, 
  Filter,
  Download,
  Play,
  Eye
} from 'lucide-react'
import { Conversation } from '@/types'
import { formatDate, formatDuration, formatPhoneNumber } from '@/lib/utils'

// Mock data for development
const mockConversations: Conversation[] = [
  {
    id: '1',
    agentId: '1',
    phoneNumber: '+15551234567',
    status: 'completed',
    startedAt: '2024-01-15T10:30:00Z',
    endedAt: '2024-01-15T10:32:22Z',
    durationSeconds: 142,
    transcript: [
      {
        id: '1',
        conversationId: '1',
        role: 'assistant',
        content: 'Hello! How can I help you today?',
        timestamp: '2024-01-15T10:30:00Z',
        metadata: {}
      },
      {
        id: '2',
        conversationId: '1',
        role: 'user',
        content: 'I need help with my account',
        timestamp: '2024-01-15T10:30:15Z',
        metadata: {}
      }
    ],
    metadata: {
      agentName: 'Customer Support Bot',
      satisfaction: 4.5,
      resolution: 'resolved'
    }
  },
  {
    id: '2',
    agentId: '2',
    phoneNumber: '+15559876543',
    status: 'active',
    startedAt: '2024-01-15T10:35:00Z',
    durationSeconds: 89,
    transcript: [
      {
        id: '3',
        conversationId: '2',
        role: 'assistant',
        content: 'Hi! I\'m here to help you learn about our products.',
        timestamp: '2024-01-15T10:35:00Z',
        metadata: {}
      }
    ],
    metadata: {
      agentName: 'Sales Assistant',
      intent: 'product_inquiry'
    }
  },
  {
    id: '3',
    agentId: '3',
    phoneNumber: '+15554567890',
    status: 'failed',
    startedAt: '2024-01-15T10:20:00Z',
    endedAt: '2024-01-15T10:22:15Z',
    durationSeconds: 135,
    transcript: [],
    metadata: {
      agentName: 'Technical Support',
      errorReason: 'API timeout',
      escalated: true
    }
  },
  {
    id: '4',
    agentId: '1',
    phoneNumber: '+15553456789',
    status: 'completed',
    startedAt: '2024-01-15T09:45:00Z',
    endedAt: '2024-01-15T09:49:30Z',
    durationSeconds: 270,
    transcript: [],
    metadata: {
      agentName: 'Customer Support Bot',
      satisfaction: 5.0,
      resolution: 'resolved'
    }
  }
]

export default function ConversationsPage() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [agentFilter, setAgentFilter] = useState<string>('all')

  const filteredConversations = conversations.filter(conversation => {
    const matchesSearch = conversation.phoneNumber.includes(searchTerm) ||
                         conversation.metadata.agentName?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || conversation.status === statusFilter
    const matchesAgent = agentFilter === 'all' || conversation.agentId === agentFilter
    return matchesSearch && matchesStatus && matchesAgent
  })

  const getStatusBadgeVariant = (status: Conversation['status']) => {
    switch (status) {
      case 'completed':
        return 'success'
      case 'active':
        return 'default'
      case 'failed':
        return 'destructive'
      default:
        return 'secondary'
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Conversations</h1>
          <p className="text-gray-600">Monitor and analyze voicebot interactions</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Conversations</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{conversations.length}</div>
            <p className="text-xs text-muted-foreground">
              +12% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Calls</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {conversations.filter(c => c.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently in progress
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatDuration(Math.round(conversations.reduce((acc, c) => acc + (c.durationSeconds || 0), 0) / conversations.length))}
            </div>
            <p className="text-xs text-muted-foreground">
              -8% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((conversations.filter(c => c.status === 'completed').length / conversations.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              +2% from yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between space-x-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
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
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>

          <select
            value={agentFilter}
            onChange={(e) => setAgentFilter(e.target.value)}
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="all">All Agents</option>
            <option value="1">Customer Support Bot</option>
            <option value="2">Sales Assistant</option>
            <option value="3">Technical Support</option>
          </select>
        </div>

        <div className="text-sm text-gray-500">
          {filteredConversations.length} of {conversations.length} conversations
        </div>
      </div>

      {/* Conversations Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Conversations</CardTitle>
          <CardDescription>
            A list of all voicebot conversations with details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 font-medium text-gray-500">Agent</th>
                  <th className="pb-3 font-medium text-gray-500">Phone Number</th>
                  <th className="pb-3 font-medium text-gray-500">Status</th>
                  <th className="pb-3 font-medium text-gray-500">Duration</th>
                  <th className="pb-3 font-medium text-gray-500">Started</th>
                  <th className="pb-3 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredConversations.map((conversation) => (
                  <tr key={conversation.id} className="hover:bg-gray-50">
                    <td className="py-4">
                      <div className="flex items-center space-x-2">
                        <MessageSquare className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">
                          {conversation.metadata.agentName}
                        </span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span>{formatPhoneNumber(conversation.phoneNumber)}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <Badge variant={getStatusBadgeVariant(conversation.status)}>
                        {conversation.status}
                      </Badge>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span>
                          {conversation.durationSeconds 
                            ? formatDuration(conversation.durationSeconds)
                            : '-'
                          }
                        </span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="text-sm text-gray-500">
                        {formatDate(conversation.startedAt)}
                      </span>
                    </td>
                    <td className="py-4">
                      <div className="flex space-x-2">
                        <Link href={`/conversations/${conversation.id}`}>
                          <Button variant="outline" size="sm">
                            <Eye className="mr-1 h-3 w-3" />
                            View
                          </Button>
                        </Link>
                        {conversation.status === 'completed' && (
                          <Button variant="outline" size="sm">
                            <Play className="mr-1 h-3 w-3" />
                            Play
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Empty State */}
      {filteredConversations.length === 0 && (
        <Card className="py-12 text-center">
          <CardContent>
            <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-lg font-semibold text-gray-900">No conversations found</h3>
            <p className="mt-2 text-gray-600">
              {searchTerm || statusFilter !== 'all' || agentFilter !== 'all'
                ? 'Try adjusting your search or filter criteria'
                : 'Conversations will appear here once your agents start receiving calls'
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}