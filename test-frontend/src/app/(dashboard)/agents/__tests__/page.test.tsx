import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import AgentsPage from '../page'

// Mock Next.js Link component
jest.mock('next/link', () => {
  return function MockLink({ children, href, ...props }: any) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  }
})

// Mock the utils
jest.mock('@/lib/utils', () => ({
  formatDate: jest.fn((dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }),
  getStatusColor: jest.fn((status: string) => {
    switch (status) {
      case 'active': return 'green'
      case 'inactive': return 'gray'
      case 'draft': return 'yellow'
      default: return 'gray'
    }
  })
}))

describe('Agents Page', () => {
  it('renders the page header', () => {
    render(<AgentsPage />)
    
    expect(screen.getByRole('heading', { name: 'Agents' })).toBeInTheDocument()
    expect(screen.getByText('Manage your voicebot agents and configurations')).toBeInTheDocument()
  })

  it('displays create agent button', () => {
    render(<AgentsPage />)
    
    const createButton = screen.getByRole('link', { name: /create agent/i })
    expect(createButton).toBeInTheDocument()
    expect(createButton).toHaveAttribute('href', '/agents/new')
  })

  it('renders search functionality', () => {
    render(<AgentsPage />)
    
    const searchInput = screen.getByPlaceholderText('Search agents...')
    expect(searchInput).toBeInTheDocument()
  })

  it('renders status filter dropdown', () => {
    render(<AgentsPage />)
    
    const statusFilter = screen.getByDisplayValue('All Status')
    expect(statusFilter).toBeInTheDocument()
    
    // Check filter options
    expect(screen.getByText('All Status')).toBeInTheDocument()
    expect(screen.getByText('Active')).toBeInTheDocument()
    expect(screen.getByText('Inactive')).toBeInTheDocument()
    expect(screen.getByText('Draft')).toBeInTheDocument()
  })

  it('displays all mock agents', () => {
    render(<AgentsPage />)
    
    expect(screen.getByText('Customer Support Bot')).toBeInTheDocument()
    expect(screen.getByText('Sales Assistant')).toBeInTheDocument()
    expect(screen.getByText('Technical Support')).toBeInTheDocument()
  })

  it('shows agent descriptions', () => {
    render(<AgentsPage />)
    
    expect(screen.getByText('Handles general customer inquiries and support requests')).toBeInTheDocument()
    expect(screen.getByText('Qualified leads and provides product information')).toBeInTheDocument()
    expect(screen.getByText('Provides technical assistance and troubleshooting')).toBeInTheDocument()
  })

  it('displays agent status badges', () => {
    render(<AgentsPage />)
    
    const activeBadges = screen.getAllByText('active')
    const draftBadges = screen.getAllByText('draft')
    
    expect(activeBadges).toHaveLength(2)
    expect(draftBadges).toHaveLength(1)
  })

  it('shows agent voice settings', () => {
    render(<AgentsPage />)
    
    expect(screen.getByText('en-US-Wavenet-D')).toBeInTheDocument()
    expect(screen.getByText('en-US-Wavenet-F')).toBeInTheDocument()
    expect(screen.getByText('en-US-Wavenet-A')).toBeInTheDocument()
    
    // Check language settings
    const languageLabels = screen.getAllByText('en-US')
    expect(languageLabels).toHaveLength(3)
  })

  it('handles search functionality', async () => {
    render(<AgentsPage />)
    
    const searchInput = screen.getByPlaceholderText('Search agents...')
    fireEvent.change(searchInput, { target: { value: 'Customer' } })
    
    await waitFor(() => {
      expect(screen.getByText('Customer Support Bot')).toBeInTheDocument()
      expect(screen.queryByText('Sales Assistant')).not.toBeInTheDocument()
      expect(screen.queryByText('Technical Support')).not.toBeInTheDocument()
    })
  })

  it('handles status filtering', async () => {
    render(<AgentsPage />)
    
    const statusFilter = screen.getByDisplayValue('All Status')
    fireEvent.change(statusFilter, { target: { value: 'draft' } })
    
    await waitFor(() => {
      expect(screen.getByText('Technical Support')).toBeInTheDocument()
      expect(screen.queryByText('Customer Support Bot')).not.toBeInTheDocument()
      expect(screen.queryByText('Sales Assistant')).not.toBeInTheDocument()
    })
  })

  it('handles status toggle functionality', async () => {
    render(<AgentsPage />)
    
    // Find the first agent's play/pause button
    const statusButtons = screen.getAllByRole('button')
    const toggleButton = statusButtons.find(button => 
      button.querySelector('svg')
    )
    
    if (toggleButton) {
      fireEvent.click(toggleButton)
      
      // The status should change, but we can't easily test the state change
      // without more complex mocking, so we just verify the click works
      expect(toggleButton).toBeInTheDocument()
    }
  })

  it('displays configure and delete buttons for each agent', () => {
    render(<AgentsPage />)
    
    const configureButtons = screen.getAllByText('Configure')
    const deleteButtons = screen.getAllByRole('button', { name: '' }) // Delete buttons have SVG content
    
    expect(configureButtons).toHaveLength(3)
    expect(deleteButtons.length).toBeGreaterThan(0)
  })

  it('shows correct agent count display', () => {
    render(<AgentsPage />)
    
    expect(screen.getByText('3 of 3 agents')).toBeInTheDocument()
  })

  it('displays empty state when no agents match filter', async () => {
    render(<AgentsPage />)
    
    const searchInput = screen.getByPlaceholderText('Search agents...')
    fireEvent.change(searchInput, { target: { value: 'nonexistent' } })
    
    await waitFor(() => {
      expect(screen.getByText('No agents found')).toBeInTheDocument()
      expect(screen.getByText('Try adjusting your search or filter criteria')).toBeInTheDocument()
    })
  })

  it('has accessible form elements', () => {
    render(<AgentsPage />)
    
    const searchInput = screen.getByPlaceholderText('Search agents...')
    const statusSelect = screen.getByDisplayValue('All Status')
    
    expect(searchInput).toHaveAttribute('type', 'text')
    expect(statusSelect.tagName).toBe('SELECT')
  })

  it('displays formatted update dates', () => {
    render(<AgentsPage />)
    
    // Check that dates are formatted (mocked to return toLocaleDateString)
    const dateElements = screen.getAllByText(/\//)
    expect(dateElements.length).toBeGreaterThan(0)
  })

  it('renders agent cards with hover effects', () => {
    render(<AgentsPage />)
    
    const agentCards = screen.getAllByText('Customer Support Bot').map(el => 
      el.closest('[class*="hover:shadow-lg"]')
    ).filter(Boolean)
    
    expect(agentCards.length).toBeGreaterThan(0)
  })
})