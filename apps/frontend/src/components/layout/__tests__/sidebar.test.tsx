import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { usePathname } from 'next/navigation'
import { Sidebar } from '../sidebar'

// Mock Next.js navigation
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}))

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

const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>

describe('Sidebar Component', () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue('/')
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('renders the sidebar with brand logo', () => {
    render(<Sidebar />)
    
    expect(screen.getByText('VoiceBot')).toBeInTheDocument()
    expect(screen.getByText('Admin')).toBeInTheDocument()
  })

  it('renders all navigation items', () => {
    render(<Sidebar />)
    
    // Check for navigation items
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Agents')).toBeInTheDocument()
    expect(screen.getByText('Conversations')).toBeInTheDocument()
    expect(screen.getByText('Analytics')).toBeInTheDocument()
    expect(screen.getByText('Templates')).toBeInTheDocument()
    expect(screen.getByText('Settings')).toBeInTheDocument()
  })

  it('highlights active navigation item based on current path', () => {
    mockUsePathname.mockReturnValue('/agents')
    render(<Sidebar />)
    
    const agentsLink = screen.getByRole('link', { name: /agents/i })
    expect(agentsLink).toHaveClass('bg-gray-100', 'text-gray-900')
  })

  it('shows default state for dashboard when on home path', () => {
    mockUsePathname.mockReturnValue('/')
    render(<Sidebar />)
    
    const dashboardLink = screen.getByRole('link', { name: /dashboard/i })
    expect(dashboardLink).toHaveClass('bg-gray-100', 'text-gray-900')
  })

  it('renders navigation links with correct hrefs', () => {
    render(<Sidebar />)
    
    expect(screen.getByRole('link', { name: /dashboard/i })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: /agents/i })).toHaveAttribute('href', '/agents')
    expect(screen.getByRole('link', { name: /conversations/i })).toHaveAttribute('href', '/conversations')
    expect(screen.getByRole('link', { name: /analytics/i })).toHaveAttribute('href', '/analytics')
    expect(screen.getByRole('link', { name: /templates/i })).toHaveAttribute('href', '/templates')
    expect(screen.getByRole('link', { name: /settings/i })).toHaveAttribute('href', '/settings')
  })

  it('renders icons for each navigation item', () => {
    render(<Sidebar />)
    
    // Check that SVG icons are present (Lucide icons render as SVGs)
    const svgElements = screen.getAllByRole('img', { hidden: true })
    expect(svgElements.length).toBeGreaterThan(0)
  })

  it('applies correct styling for inactive navigation items', () => {
    mockUsePathname.mockReturnValue('/agents')
    render(<Sidebar />)
    
    const dashboardLink = screen.getByRole('link', { name: /dashboard/i })
    expect(dashboardLink).toHaveClass('text-gray-600', 'hover:bg-gray-50', 'hover:text-gray-900')
    expect(dashboardLink).not.toHaveClass('bg-gray-100', 'text-gray-900')
  })

  it('maintains consistent navigation structure', () => {
    render(<Sidebar />)
    
    // Check for main navigation container
    const nav = screen.getByRole('navigation')
    expect(nav).toBeInTheDocument()
    
    // Check that all navigation items are within an unordered list
    const navList = screen.getByRole('list')
    expect(navList).toBeInTheDocument()
    
    // Check that we have the correct number of navigation items
    const navItems = screen.getAllByRole('listitem')
    expect(navItems).toHaveLength(6) // Dashboard, Agents, Conversations, Analytics, Templates, Settings
  })

  it('renders with correct sidebar layout classes', () => {
    const { container } = render(<Sidebar />)
    const sidebar = container.firstChild as HTMLElement
    
    expect(sidebar).toHaveClass('flex', 'h-full', 'w-64', 'flex-col', 'bg-white', 'shadow-sm')
  })
})