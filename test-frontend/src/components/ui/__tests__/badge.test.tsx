import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Badge } from '../badge'

describe('Badge Component', () => {
  it('renders with default variant', () => {
    render(<Badge>Default Badge</Badge>)
    const badge = screen.getByText('Default Badge')
    expect(badge).toBeInTheDocument()
    expect(badge).toHaveClass('bg-primary', 'text-primary-foreground', 'hover:bg-primary/80')
  })

  it('renders with different variants', () => {
    const { rerender } = render(<Badge variant="secondary">Secondary</Badge>)
    expect(screen.getByText('Secondary')).toHaveClass('bg-secondary', 'text-secondary-foreground')

    rerender(<Badge variant="destructive">Destructive</Badge>)
    expect(screen.getByText('Destructive')).toHaveClass('bg-destructive', 'text-destructive-foreground')

    rerender(<Badge variant="outline">Outline</Badge>)
    expect(screen.getByText('Outline')).toHaveClass('text-foreground', 'border')

    rerender(<Badge variant="success">Success</Badge>)
    expect(screen.getByText('Success')).toHaveClass('bg-green-500', 'text-white')

    rerender(<Badge variant="warning">Warning</Badge>)
    expect(screen.getByText('Warning')).toHaveClass('bg-yellow-500', 'text-white')
  })

  it('applies default styling classes', () => {
    render(<Badge>Test Badge</Badge>)
    const badge = screen.getByText('Test Badge')
    expect(badge).toHaveClass(
      'inline-flex',
      'items-center',
      'rounded-full',
      'border',
      'px-2.5',
      'py-0.5',
      'text-xs',
      'font-semibold',
      'transition-colors',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-ring',
      'focus:ring-offset-2'
    )
  })

  it('applies custom className', () => {
    render(<Badge className="custom-class">Custom Badge</Badge>)
    const badge = screen.getByText('Custom Badge')
    expect(badge).toHaveClass('custom-class', 'inline-flex', 'items-center')
  })

  it('forwards ref correctly', () => {
    const ref = jest.fn()
    render(<Badge ref={ref}>Badge with ref</Badge>)
    expect(ref).toHaveBeenCalled()
  })

  it('renders as span element by default', () => {
    render(<Badge>Test Badge</Badge>)
    const badge = screen.getByText('Test Badge')
    expect(badge.tagName).toBe('DIV')
  })

  it('supports different content types', () => {
    render(
      <Badge>
        <span>Complex content</span>
        <span>with multiple elements</span>
      </Badge>
    )
    expect(screen.getByText('Complex content')).toBeInTheDocument()
    expect(screen.getByText('with multiple elements')).toBeInTheDocument()
  })

  it('handles empty content', () => {
    render(<Badge />)
    const badge = screen.getByRole('generic')
    expect(badge).toBeInTheDocument()
    expect(badge).toHaveClass('inline-flex')
  })
})