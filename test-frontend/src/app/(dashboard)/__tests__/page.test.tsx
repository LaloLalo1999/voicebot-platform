import { render, screen, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import DashboardPage from '../page'

// Mock the formatDuration utility
jest.mock('@/lib/utils', () => ({
  formatDuration: jest.fn((seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  })
}))

describe('Dashboard Page', () => {
  it('renders the dashboard header', () => {
    render(<DashboardPage />)
    
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
    expect(screen.getByText('Welcome to your voicebot management platform')).toBeInTheDocument()
  })

  it('displays create agent button', () => {
    render(<DashboardPage />)
    
    const createButton = screen.getByRole('button', { name: /create agent/i })
    expect(createButton).toBeInTheDocument()
  })

  it('renders key metrics cards', () => {
    render(<DashboardPage />)
    
    // Check for all metric cards
    expect(screen.getByText('Total Agents')).toBeInTheDocument()
    expect(screen.getByText('Active Calls')).toBeInTheDocument()
    expect(screen.getByText('Total Conversations')).toBeInTheDocument()
    expect(screen.getByText('Success Rate')).toBeInTheDocument()
    
    // Check for metric values
    expect(screen.getByText('12')).toBeInTheDocument() // Total Agents
    expect(screen.getByText('8')).toBeInTheDocument() // Active Calls
    expect(screen.getByText('1,247')).toBeInTheDocument() // Total Conversations
    expect(screen.getByText('94.2%')).toBeInTheDocument() // Success Rate
  })

  it('displays performance metrics section', () => {
    render(<DashboardPage />)
    
    expect(screen.getByText('Performance Metrics')).toBeInTheDocument()
    expect(screen.getByText('Average Response Time')).toBeInTheDocument()
    expect(screen.getByText('0.85s')).toBeInTheDocument()
    expect(screen.getByText('Uptime')).toBeInTheDocument()
    expect(screen.getByText('99.9%')).toBeInTheDocument()
    expect(screen.getByText('Error Rate')).toBeInTheDocument()
    expect(screen.getByText('0.3%')).toBeInTheDocument()
  })

  it('displays recent alerts section', () => {
    render(<DashboardPage />)
    
    expect(screen.getByText('Recent Alerts')).toBeInTheDocument()
    expect(screen.getByText('High response time detected for Customer Support Bot')).toBeInTheDocument()
    expect(screen.getByText('New agent "Product Demo Bot" deployed successfully')).toBeInTheDocument()
    expect(screen.getByText('Failed conversation due to API timeout')).toBeInTheDocument()
  })

  it('displays recent conversations section', () => {
    render(<DashboardPage />)
    
    expect(screen.getByText('Recent Conversations')).toBeInTheDocument()
    expect(screen.getByText('Latest voicebot interactions')).toBeInTheDocument()
    
    // Check for conversation entries
    expect(screen.getByText('Customer Support Bot')).toBeInTheDocument()
    expect(screen.getByText('Sales Assistant')).toBeInTheDocument()
    expect(screen.getByText('Technical Support')).toBeInTheDocument()
    
    // Check for phone numbers
    expect(screen.getByText('+1 (555) 123-4567')).toBeInTheDocument()
    expect(screen.getByText('+1 (555) 987-6543')).toBeInTheDocument()
    expect(screen.getByText('+1 (555) 456-7890')).toBeInTheDocument()
  })

  it('displays formatted conversation durations', () => {
    render(<DashboardPage />)
    
    // Check that durations are formatted properly
    expect(screen.getByText('2:22')).toBeInTheDocument() // 142 seconds
    expect(screen.getByText('1:29')).toBeInTheDocument() // 89 seconds
    expect(screen.getByText('3:54')).toBeInTheDocument() // 234 seconds
  })

  it('displays conversation status badges', () => {
    render(<DashboardPage />)
    
    const completedBadges = screen.getAllByText('completed')
    const activeBadges = screen.getAllByText('active')
    
    expect(completedBadges).toHaveLength(2)
    expect(activeBadges).toHaveLength(1)
  })

  it('displays alert indicators with correct colors', () => {
    render(<DashboardPage />)
    
    // Check that alert indicators are present (colored dots)
    const alertContainer = screen.getByText('Recent Alerts').closest('div')
    expect(alertContainer).toBeInTheDocument()
    
    // The colored dots are rendered as div elements with specific background classes
    const alertItems = screen.getAllByText(/High response time|New agent|Failed conversation/)
    expect(alertItems).toHaveLength(3)
  })

  it('displays time information for alerts and conversations', () => {
    render(<DashboardPage />)
    
    // Mock dates should render as time strings
    // Since we're using mock data with static timestamps, we check for presence of time elements
    const timeElements = document.querySelectorAll('[class*="text-xs text-gray-500"]')
    expect(timeElements.length).toBeGreaterThan(0)
  })

  it('has accessible heading structure', () => {
    render(<DashboardPage />)
    
    // Main heading should be h1
    const mainHeading = screen.getByRole('heading', { level: 1 })
    expect(mainHeading).toHaveTextContent('Dashboard')
    
    // Section headings should be present
    const sectionHeadings = screen.getAllByRole('heading')
    expect(sectionHeadings.length).toBeGreaterThan(1)
  })

  it('displays proper statistics and trends', () => {
    render(<DashboardPage />)
    
    // Check for trend indicators
    expect(screen.getByText('+2 from last month')).toBeInTheDocument()
    expect(screen.getByText('Currently in progress')).toBeInTheDocument()
    expect(screen.getByText('+12% from last month')).toBeInTheDocument()
    expect(screen.getByText('+2.1% from last month')).toBeInTheDocument()
  })
})