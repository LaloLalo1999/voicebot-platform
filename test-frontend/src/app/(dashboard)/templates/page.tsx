'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  FileText, 
  MoreHorizontal, 
  Copy, 
  Edit, 
  Trash2,
  Search,
  Filter,
  Star,
  Eye
} from 'lucide-react'
import { PromptTemplate } from '@/types'
import { formatDate } from '@/lib/utils'

// Mock data for development
const mockTemplates: PromptTemplate[] = [
  {
    id: '1',
    name: 'Customer Support Greeting',
    category: 'Customer Service',
    description: 'Standard greeting template for customer support interactions',
    templateContent: `Hello! Thank you for calling {company_name}. My name is {agent_name} and I'm here to help you today. 

How can I assist you with your {service_type} needs?`,
    variables: [
      { name: 'company_name', type: 'string', description: 'Company name', defaultValue: 'Your Company', required: true },
      { name: 'agent_name', type: 'string', description: 'Agent name', defaultValue: 'Sarah', required: true },
      { name: 'service_type', type: 'string', description: 'Type of service', defaultValue: 'customer service', required: false }
    ],
    usageCount: 45,
    createdAt: '2024-01-10T10:00:00Z'
  },
  {
    id: '2',
    name: 'Sales Product Demo',
    category: 'Sales',
    description: 'Template for introducing product demos to potential customers',
    templateContent: `Hi there! I'm excited to share information about {product_name} with you today. 

This solution can help {customer_type} achieve {benefit} through our innovative {feature_highlight} technology.

Would you like to hear about our current {offer_type} promotion?`,
    variables: [
      { name: 'product_name', type: 'string', description: 'Product name', required: true },
      { name: 'customer_type', type: 'string', description: 'Target customer type', required: true },
      { name: 'benefit', type: 'string', description: 'Key benefit', required: true },
      { name: 'feature_highlight', type: 'string', description: 'Featured capability', required: false },
      { name: 'offer_type', type: 'string', description: 'Promotion type', defaultValue: 'limited-time', required: false }
    ],
    usageCount: 23,
    createdAt: '2024-01-08T15:20:00Z'
  },
  {
    id: '3',
    name: 'Technical Troubleshooting',
    category: 'Technical Support',
    description: 'Initial template for technical support conversations',
    templateContent: `Thank you for contacting {company_name} technical support. I'm here to help resolve your {issue_type} issue.

To better assist you, could you please describe:
1. What you were trying to do when the problem occurred
2. Any error messages you've seen
3. When this issue first started

I have access to your account information and our knowledge base to provide the best solution.`,
    variables: [
      { name: 'company_name', type: 'string', description: 'Company name', required: true },
      { name: 'issue_type', type: 'string', description: 'Type of technical issue', defaultValue: 'technical', required: false }
    ],
    usageCount: 67,
    createdAt: '2024-01-05T09:15:00Z'
  },
  {
    id: '4',
    name: 'Appointment Scheduling',
    category: 'Scheduling',
    description: 'Template for scheduling appointments and meetings',
    templateContent: `I'd be happy to help you schedule an appointment with {provider_type}.

We have availability for {service_type} appointments:
- {time_slot_1}
- {time_slot_2} 
- {time_slot_3}

Which time works best for you? I'll also need to confirm your contact information and any specific requirements.`,
    variables: [
      { name: 'provider_type', type: 'string', description: 'Type of service provider', required: true },
      { name: 'service_type', type: 'string', description: 'Type of appointment', required: true },
      { name: 'time_slot_1', type: 'string', description: 'First available time', required: true },
      { name: 'time_slot_2', type: 'string', description: 'Second available time', required: true },
      { name: 'time_slot_3', type: 'string', description: 'Third available time', required: true }
    ],
    usageCount: 12,
    createdAt: '2024-01-12T14:45:00Z'
  }
]

const categories = ['All', 'Customer Service', 'Sales', 'Technical Support', 'Scheduling']

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<PromptTemplate[]>(mockTemplates)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('All')

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.templateContent.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'All' || template.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleCopyTemplate = (templateId: string) => {
    // Copy template to clipboard logic
    console.log('Copying template:', templateId)
  }

  const handleDeleteTemplate = (templateId: string) => {
    setTemplates(prev => prev.filter(template => template.id !== templateId))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Prompt Templates</h1>
          <p className="text-gray-600">Manage reusable prompt templates for your voicebot agents</p>
        </div>
        <Link href="/templates/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Template
          </Button>
        </Link>
      </div>

      {/* Template Statistics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Templates</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{templates.length}</div>
            <p className="text-xs text-muted-foreground">
              Across {categories.length - 1} categories
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Most Used</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold">Technical Troubleshooting</div>
            <p className="text-xs text-muted-foreground">
              {Math.max(...templates.map(t => t.usageCount))} uses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <Filter className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{categories.length - 1}</div>
            <p className="text-xs text-muted-foreground">
              Template categories
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usage</CardTitle>
            <Copy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {templates.reduce((acc, t) => acc + t.usageCount, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total template uses
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center justify-between space-x-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64 rounded-md border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex space-x-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={categoryFilter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setCategoryFilter(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="text-sm text-gray-500">
          {filteredTemplates.length} of {templates.length} templates
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{template.name}</CardTitle>
                  <Badge variant="outline" className="mt-1">
                    {template.category}
                  </Badge>
                </div>
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCopyTemplate(template.id)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <CardDescription className="line-clamp-2">
                {template.description}
              </CardDescription>
              
              <div className="rounded-md bg-gray-50 p-3">
                <div className="text-xs font-medium text-gray-500 mb-2">PREVIEW</div>
                <div className="text-sm text-gray-700 line-clamp-3">
                  {template.templateContent}
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Variables:</span>
                  <span className="font-medium">{template.variables.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Used:</span>
                  <span className="font-medium">{template.usageCount} times</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Created:</span>
                  <span className="font-medium">{formatDate(template.createdAt)}</span>
                </div>
              </div>
              
              <div className="flex space-x-2 pt-2">
                <Link href={`/templates/${template.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    <Eye className="mr-2 h-4 w-4" />
                    View
                  </Button>
                </Link>
                <Link href={`/templates/${template.id}/edit`}>
                  <Button variant="outline" size="icon">
                    <Edit className="h-4 w-4" />
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => handleDeleteTemplate(template.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredTemplates.length === 0 && (
        <Card className="py-12 text-center">
          <CardContent>
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-lg font-semibold text-gray-900">No templates found</h3>
            <p className="mt-2 text-gray-600">
              {searchTerm || categoryFilter !== 'All'
                ? 'Try adjusting your search or filter criteria'
                : 'Get started by creating your first prompt template'
              }
            </p>
            {!searchTerm && categoryFilter === 'All' && (
              <Link href="/templates/new">
                <Button className="mt-4">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Template
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}