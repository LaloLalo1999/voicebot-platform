'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Bot, 
  Phone, 
  MessageSquare, 
  Clock, 
  TrendingUp, 
  Users,
  Activity,
  AlertCircle,
  Plus
} from 'lucide-react'
import { AnalyticsData } from '@/types'
import { formatDuration } from '@/lib/utils'

// Mock data for development
const mockAnalytics: AnalyticsData['overview'] = {
  totalAgents: 12,
  activeConversations: 8,
  totalConversations: 1247,
  averageResponseTime: 0.85,
  successRate: 94.2
}

const mockRecentConversations = [
  {
    id: '1',
    agentName: 'Customer Support Bot',
    phoneNumber: '+1 (555) 123-4567',
    duration: 142,
    status: 'completed' as const,
    timestamp: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    agentName: 'Sales Assistant',
    phoneNumber: '+1 (555) 987-6543',
    duration: 89,
    status: 'active' as const,
    timestamp: '2024-01-15T10:25:00Z'
  },
  {
    id: '3',
    agentName: 'Technical Support',
    phoneNumber: '+1 (555) 456-7890',
    duration: 234,
    status: 'completed' as const,
    timestamp: '2024-01-15T10:15:00Z'
  }
]

const mockAlerts = [
  {
    id: '1',
    type: 'warning',
    message: 'High response time detected for Customer Support Bot',
    timestamp: '2024-01-15T10:35:00Z'
  },
  {
    id: '2',
    type: 'info',
    message: 'New agent "Product Demo Bot" deployed successfully',
    timestamp: '2024-01-15T10:20:00Z'
  },
  {
    id: '3',
    type: 'error',
    message: 'Failed conversation due to API timeout',
    timestamp: '2024-01-15T10:10:00Z'
  }
]

export default function DashboardPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData['overview']>(mockAnalytics)
  const [recentConversations, setRecentConversations] = useState(mockRecentConversations)
  const [alerts, setAlerts] = useState(mockAlerts)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome to your voicebot management platform</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Agent
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Agents</CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalAgents}</div>
            <p className="text-xs text-muted-foreground">
              +2 from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Calls</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.activeConversations}</div>
            <p className="text-xs text-muted-foreground">
              Currently in progress
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Conversations</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalConversations.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.successRate}%</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="mr-2 h-5 w-5" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Average Response Time</span>
              <span className="text-sm text-muted-foreground">{analytics.averageResponseTime}s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Uptime</span>
              <Badge variant="success">99.9%</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Error Rate</span>
              <span className="text-sm text-muted-foreground">0.3%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertCircle className="mr-2 h-5 w-5" />
              Recent Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3">
                  <div className={`mt-1 h-2 w-2 rounded-full ${
                    alert.type === 'error' ? 'bg-red-500' :
                    alert.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-900">{alert.message}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Conversations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MessageSquare className="mr-2 h-5 w-5" />
            Recent Conversations
          </CardTitle>
          <CardDescription>
            Latest voicebot interactions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-gray-200">
            {recentConversations.map((conversation) => (
              <div key={conversation.id} className="flex items-center justify-between py-4">
                <div className="flex items-center space-x-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{conversation.agentName}</span>
                    <span className="text-sm text-gray-500">{conversation.phoneNumber}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="mr-1 h-4 w-4" />
                    {formatDuration(conversation.duration)}
                  </div>
                  <Badge 
                    variant={conversation.status === 'completed' ? 'success' : 'default'}
                  >
                    {conversation.status}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    {new Date(conversation.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}