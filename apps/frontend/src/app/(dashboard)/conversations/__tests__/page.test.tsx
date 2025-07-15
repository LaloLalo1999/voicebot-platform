import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import ConversationsPage from '../page'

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
  formatDuration: jest.fn((seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }),
  formatPhoneNumber: jest.fn((phone: string) => {
    return phone.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, '+1 ($1) $2-$3')
  })
}))

describe('Conversations Page', () => {
  it('renders the page header', () => {
    render(<ConversationsPage />)
    
    expect(screen.getByRole('heading', { name: 'Conversations' })).toBeInTheDocument()
    expect(screen.getByText('Monitor and analyze voicebot interactions')).toBeInTheDocument()
  })

  it('displays export button', () => {
    render(<ConversationsPage />)
    
    const exportButton = screen.getByRole('button', { name: /export/i })
    expect(exportButton).toBeInTheDocument()
  })

  it('renders summary cards with correct metrics', () => {
    render(<ConversationsPage />)
    
    // Check summary cards
    expect(screen.getByText('Total Conversations')).toBeInTheDocument()
    expect(screen.getByText('Active Calls')).toBeInTheDocument()
    expect(screen.getByText('Avg Duration')).toBeInTheDocument()
    expect(screen.getByText('Success Rate')).toBeInTheDocument()
    
    // Check calculated values
    expect(screen.getByText('4')).toBeInTheDocument() // Total conversations
    expect(screen.getByText('1')).toBeInTheDocument() // Active calls
    expect(screen.getByText('50%')).toBeInTheDocument() // Success rate (2 completed out of 4)
  })

  it('renders search functionality', () => {
    render(<ConversationsPage />)
    
    const searchInput = screen.getByPlaceholderText('Search conversations...')
    expect(searchInput).toBeInTheDocument()
  })

  it('renders filter dropdowns', () => {
    render(<ConversationsPage />)
    
    const statusFilter = screen.getByDisplayValue('All Status')
    const agentFilter = screen.getByDisplayValue('All Agents')
    
    expect(statusFilter).toBeInTheDocument()
    expect(agentFilter).toBeInTheDocument()
    
    // Check filter options
    expect(screen.getByRole('option', { name: 'Active' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Completed' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Failed' })).toBeInTheDocument()
  })

  it('displays conversations table with correct data', () => {
    render(<ConversationsPage />)
    
    // Check table headers
    expect(screen.getByText('Agent')).toBeInTheDocument()
    expect(screen.getByText('Phone Number')).toBeInTheDocument()
    expect(screen.getByText('Status')).toBeInTheDocument()
    expect(screen.getByText('Duration')).toBeInTheDocument()
    expect(screen.getByText('Started')).toBeInTheDocument()
    expect(screen.getByText('Actions')).toBeInTheDocument()
    
    // Check conversation data
    expect(screen.getByText('Customer Support Bot')).toBeInTheDocument()
    expect(screen.getByText('Sales Assistant')).toBeInTheDocument()
    expect(screen.getByText('Technical Support')).toBeInTheDocument()
  })

  it('displays formatted phone numbers', () => {
    render(<ConversationsPage />)
    
    // Phone numbers should be formatted by the mock function
    expect(screen.getByText('+1 (555) 123-4567')).toBeInTheDocument()
    expect(screen.getByText('+1 (555) 987-6543')).toBeInTheDocument()
    expect(screen.getByText('+1 (555) 456-7890')).toBeInTheDocument()
  })

  it('displays conversation status badges', () => {
    render(<ConversationsPage />)
    
    const completedBadges = screen.getAllByText('completed')
    const activeBadges = screen.getAllByText('active')
    const failedBadges = screen.getAllByText('failed')
    
    expect(completedBadges).toHaveLength(2)
    expect(activeBadges).toHaveLength(1)
    expect(failedBadges).toHaveLength(1)
  })

  it('displays formatted durations', () => {
    render(<ConversationsPage />)
    
    expect(screen.getByText('2:22')).toBeInTheDocument() // 142 seconds
    expect(screen.getByText('1:29')).toBeInTheDocument() // 89 seconds
    expect(screen.getByText('2:15')).toBeInTheDocument() // 135 seconds
  })

  it('shows view and play action buttons', () => {
    render(<ConversationsPage />)
    
    const viewButtons = screen.getAllByText('View')
    const playButtons = screen.getAllByText('Play')
    
    expect(viewButtons).toHaveLength(4) // All conversations have view buttons
    expect(playButtons).toHaveLength(2) // Only completed conversations have play buttons
  })

  it('handles search functionality', async () => {
    render(<ConversationsPage />)
    
    const searchInput = screen.getByPlaceholderText('Search conversations...')
    fireEvent.change(searchInput, { target: { value: 'Customer' } })
    
    await waitFor(() => {
      expect(screen.getByText('Customer Support Bot')).toBeInTheDocument()
      // Other agents should still be visible since search also matches phone numbers
    })
  })

  it('handles status filtering', async () => {
    render(<ConversationsPage />)
    
    const statusFilter = screen.getByDisplayValue('All Status')
    fireEvent.change(statusFilter, { target: { value: 'completed' } })
    
    await waitFor(() => {
      const completedBadges = screen.getAllByText('completed')
      expect(completedBadges).toHaveLength(2)
      expect(screen.queryByText('active')).not.toBeInTheDocument()
      expect(screen.queryByText('failed')).not.toBeInTheDocument()
    })
  })

  it('handles agent filtering', async () => {
    render(<ConversationsPage />)
    
    const agentFilter = screen.getByDisplayValue('All Agents')
    fireEvent.change(agentFilter, { target: { value: '1' } })
    
    await waitFor(() => {
      // Should show only conversations for agent ID 1 (Customer Support Bot)
      const customerSupportRows = screen.getAllByText('Customer Support Bot')
      expect(customerSupportRows).toHaveLength(2) // Agent 1 has 2 conversations
    })
  })

  it('displays conversation count', () => {
    render(<ConversationsPage />)
    
    expect(screen.getByText('4 of 4 conversations')).toBeInTheDocument()
  })

  it('displays empty state when no conversations match filters', async () => {
    render(<ConversationsPage />)
    
    const searchInput = screen.getByPlaceholderText('Search conversations...')
    fireEvent.change(searchInput, { target: { value: 'nonexistent' } })
    
    await waitFor(() => {
      expect(screen.getByText('No conversations found')).toBeInTheDocument()
      expect(screen.getByText('Try adjusting your search or filter criteria')).toBeInTheDocument()
    })
  })

  it('calculates and displays average duration correctly', () => {
    render(<ConversationsPage />)
    
    // Mock conversations: 142, 89, 135, 270 seconds
    // Average: (142 + 89 + 135 + 270) / 4 = 159 seconds = 2:39
    expect(screen.getByText('2:39')).toBeInTheDocument()
  })

  it('has accessible table structure', () => {
    render(<ConversationsPage />)
    
    const table = screen.getByRole('table')
    expect(table).toBeInTheDocument()
    
    const columnHeaders = screen.getAllByRole('columnheader')
    expect(columnHeaders).toHaveLength(6)
    
    const rows = screen.getAllByRole('row')
    expect(rows.length).toBeGreaterThan(1) // Header + data rows
  })

  it('displays trend indicators in summary cards', () => {
    render(<ConversationsPage />)
    
    expect(screen.getByText('+12% from yesterday')).toBeInTheDocument()
    expect(screen.getByText('Currently in progress')).toBeInTheDocument()
    expect(screen.getByText('-8% from yesterday')).toBeInTheDocument()
    expect(screen.getByText('+2% from yesterday')).toBeInTheDocument()
  })
})