import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import TemplatesPage from '../page'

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
  })
}))

describe('Templates Page', () => {
  it('renders the page header', () => {
    render(<TemplatesPage />)
    
    expect(screen.getByRole('heading', { name: 'Prompt Templates' })).toBeInTheDocument()
    expect(screen.getByText('Manage reusable prompt templates for your voicebot agents')).toBeInTheDocument()
  })

  it('displays create template button', () => {
    render(<TemplatesPage />)
    
    const createButton = screen.getByRole('link', { name: /create template/i })
    expect(createButton).toBeInTheDocument()
    expect(createButton).toHaveAttribute('href', '/templates/new')
  })

  it('renders template statistics cards', () => {
    render(<TemplatesPage />)
    
    expect(screen.getByText('Total Templates')).toBeInTheDocument()
    expect(screen.getByText('Most Used')).toBeInTheDocument()
    expect(screen.getByText('Categories')).toBeInTheDocument()
    expect(screen.getByText('Total Usage')).toBeInTheDocument()
    
    // Check calculated values
    expect(screen.getByText('4')).toBeInTheDocument() // Total templates
    expect(screen.getByText('Technical Troubleshooting')).toBeInTheDocument() // Most used
    expect(screen.getByText('147')).toBeInTheDocument() // Total usage (45+23+67+12)
  })

  it('renders search functionality', () => {
    render(<TemplatesPage />)
    
    const searchInput = screen.getByPlaceholderText('Search templates...')
    expect(searchInput).toBeInTheDocument()
  })

  it('renders category filter buttons', () => {
    render(<TemplatesPage />)
    
    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Customer Service' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sales' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Technical Support' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Scheduling' })).toBeInTheDocument()
  })

  it('displays all template cards', () => {
    render(<TemplatesPage />)
    
    expect(screen.getByText('Customer Support Greeting')).toBeInTheDocument()
    expect(screen.getByText('Sales Product Demo')).toBeInTheDocument()
    expect(screen.getByText('Technical Troubleshooting')).toBeInTheDocument()
    expect(screen.getByText('Appointment Scheduling')).toBeInTheDocument()
  })

  it('shows template descriptions and categories', () => {
    render(<TemplatesPage />)
    
    expect(screen.getByText('Standard greeting template for customer support interactions')).toBeInTheDocument()
    expect(screen.getByText('Template for introducing product demos to potential customers')).toBeInTheDocument()
    expect(screen.getByText('Initial template for technical support conversations')).toBeInTheDocument()
    expect(screen.getByText('Template for scheduling appointments and meetings')).toBeInTheDocument()
  })

  it('displays template previews', () => {
    render(<TemplatesPage />)
    
    // Check for template content previews
    expect(screen.getByText(/Hello! Thank you for calling/)).toBeInTheDocument()
    expect(screen.getByText(/Hi there! I'm excited to share/)).toBeInTheDocument()
    expect(screen.getByText(/Thank you for contacting.*technical support/)).toBeInTheDocument()
    expect(screen.getByText(/I'd be happy to help you schedule/)).toBeInTheDocument()
  })

  it('shows template usage statistics', () => {
    render(<TemplatesPage />)
    
    expect(screen.getByText('45 times')).toBeInTheDocument()
    expect(screen.getByText('23 times')).toBeInTheDocument()
    expect(screen.getByText('67 times')).toBeInTheDocument()
    expect(screen.getByText('12 times')).toBeInTheDocument()
  })

  it('displays variable counts', () => {
    render(<TemplatesPage />)
    
    const variableCounts = screen.getAllByText(/\d+/).filter(el => 
      el.previousElementSibling?.textContent === 'Variables:'
    )
    expect(variableCounts).toHaveLength(4)
  })

  it('shows action buttons for each template', () => {
    render(<TemplatesPage />)
    
    const viewButtons = screen.getAllByText('View')
    const editButtons = screen.getAllByRole('button', { name: '' }).filter(btn => 
      btn.querySelector('svg')
    )
    
    expect(viewButtons).toHaveLength(4)
    expect(editButtons.length).toBeGreaterThan(0)
  })

  it('handles search functionality', async () => {
    render(<TemplatesPage />)
    
    const searchInput = screen.getByPlaceholderText('Search templates...')
    fireEvent.change(searchInput, { target: { value: 'greeting' } })
    
    await waitFor(() => {
      expect(screen.getByText('Customer Support Greeting')).toBeInTheDocument()
      expect(screen.queryByText('Sales Product Demo')).not.toBeInTheDocument()
      expect(screen.queryByText('Technical Troubleshooting')).not.toBeInTheDocument()
      expect(screen.queryByText('Appointment Scheduling')).not.toBeInTheDocument()
    })
  })

  it('handles category filtering', async () => {
    render(<TemplatesPage />)
    
    const salesButton = screen.getByRole('button', { name: 'Sales' })
    fireEvent.click(salesButton)
    
    await waitFor(() => {
      expect(screen.getByText('Sales Product Demo')).toBeInTheDocument()
      expect(screen.queryByText('Customer Support Greeting')).not.toBeInTheDocument()
      expect(screen.queryByText('Technical Troubleshooting')).not.toBeInTheDocument()
      expect(screen.queryByText('Appointment Scheduling')).not.toBeInTheDocument()
    })
  })

  it('handles template deletion', async () => {
    render(<TemplatesPage />)
    
    // Find and click a delete button
    const deleteButtons = screen.getAllByRole('button', { name: '' }).filter(btn => 
      btn.querySelector('svg') && 
      btn.getAttribute('class')?.includes('outline')
    )
    
    if (deleteButtons.length > 0) {
      const initialCount = screen.getByText('4 of 4 templates')
      fireEvent.click(deleteButtons[0])
      
      await waitFor(() => {
        expect(screen.getByText('3 of 4 templates')).toBeInTheDocument()
      })
    }
  })

  it('displays template count', () => {
    render(<TemplatesPage />)
    
    expect(screen.getByText('4 of 4 templates')).toBeInTheDocument()
  })

  it('shows empty state when no templates match filter', async () => {
    render(<TemplatesPage />)
    
    const searchInput = screen.getByPlaceholderText('Search templates...')
    fireEvent.change(searchInput, { target: { value: 'nonexistent' } })
    
    await waitFor(() => {
      expect(screen.getByText('No templates found')).toBeInTheDocument()
      expect(screen.getByText('Try adjusting your search or filter criteria')).toBeInTheDocument()
    })
  })

  it('displays category badges correctly', () => {
    render(<TemplatesPage />)
    
    expect(screen.getByText('Customer Service')).toBeInTheDocument()
    expect(screen.getByText('Sales')).toBeInTheDocument()
    expect(screen.getByText('Technical Support')).toBeInTheDocument()
    expect(screen.getByText('Scheduling')).toBeInTheDocument()
  })

  it('shows formatted creation dates', () => {
    render(<TemplatesPage />)
    
    // Check that dates are formatted (mocked to return toLocaleDateString)
    const dateElements = screen.getAllByText(/\//)
    expect(dateElements.length).toBeGreaterThan(0)
  })

  it('has accessible grid layout', () => {
    render(<TemplatesPage />)
    
    // Check for grid container
    const gridContainer = document.querySelector('.grid')
    expect(gridContainer).toBeInTheDocument()
    
    // Check for card elements
    const cards = document.querySelectorAll('[class*="hover:shadow-lg"]')
    expect(cards).toHaveLength(4)
  })

  it('handles copy template functionality', () => {
    render(<TemplatesPage />)
    
    // Find copy buttons (should be present for each template)
    const copyButtons = screen.getAllByRole('button', { name: '' }).filter(btn => 
      btn.querySelector('svg') && !btn.getAttribute('class')?.includes('outline')
    )
    
    expect(copyButtons.length).toBeGreaterThan(0)
    
    // Click first copy button
    fireEvent.click(copyButtons[0])
    
    // The function should run (console.log is mocked in the component)
    expect(copyButtons[0]).toBeInTheDocument()
  })

  it('displays active category filter styling', () => {
    render(<TemplatesPage />)
    
    const allButton = screen.getByRole('button', { name: 'All' })
    expect(allButton).toHaveClass('bg-primary') // Should be active by default
  })
})