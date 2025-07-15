import { cn, formatDuration, formatDate, formatPhoneNumber, getStatusColor } from '../utils'

describe('Utility Functions', () => {
  describe('cn function', () => {
    it('merges class names correctly', () => {
      expect(cn('class1', 'class2')).toBe('class1 class2')
    })

    it('handles conditional classes', () => {
      expect(cn('base', true && 'conditional', false && 'hidden')).toBe('base conditional')
    })

    it('removes duplicate classes', () => {
      expect(cn('p-4', 'p-2')).toBe('p-2') // tailwind-merge should handle conflicts
    })

    it('handles undefined and null values', () => {
      expect(cn('base', undefined, null, 'valid')).toBe('base valid')
    })

    it('handles empty input', () => {
      expect(cn()).toBe('')
    })
  })

  describe('formatDuration function', () => {
    it('formats seconds correctly', () => {
      expect(formatDuration(30)).toBe('0:30')
      expect(formatDuration(59)).toBe('0:59')
    })

    it('formats minutes and seconds correctly', () => {
      expect(formatDuration(60)).toBe('1:00')
      expect(formatDuration(90)).toBe('1:30')
      expect(formatDuration(142)).toBe('2:22')
    })

    it('formats hours, minutes, and seconds correctly', () => {
      expect(formatDuration(3600)).toBe('1:00:00')
      expect(formatDuration(3661)).toBe('1:01:01')
      expect(formatDuration(7322)).toBe('2:02:02')
    })

    it('handles zero duration', () => {
      expect(formatDuration(0)).toBe('0:00')
    })

    it('pads single digits correctly', () => {
      expect(formatDuration(65)).toBe('1:05')
      expect(formatDuration(3605)).toBe('1:00:05')
    })
  })

  describe('formatDate function', () => {
    it('formats ISO date strings correctly', () => {
      const testDate = '2024-01-15T10:30:00Z'
      const result = formatDate(testDate)
      
      // Should return a formatted date string
      expect(result).toMatch(/\d{1,2}\/\d{1,2}\/\d{4}/)
    })

    it('handles different date formats', () => {
      const isoDate = '2024-01-15T10:30:00Z'
      const result = formatDate(isoDate)
      
      expect(typeof result).toBe('string')
      expect(result.length).toBeGreaterThan(0)
    })

    it('handles invalid dates gracefully', () => {
      const result = formatDate('invalid-date')
      expect(result).toBe('Invalid Date')
    })
  })

  describe('formatPhoneNumber function', () => {
    it('formats US phone numbers correctly', () => {
      expect(formatPhoneNumber('+15551234567')).toBe('+1 (555) 123-4567')
      expect(formatPhoneNumber('+19876543210')).toBe('+1 (987) 654-3210')
    })

    it('returns original string for non-US numbers', () => {
      expect(formatPhoneNumber('+441234567890')).toBe('+441234567890')
      expect(formatPhoneNumber('+4915123456789')).toBe('+4915123456789')
    })

    it('handles numbers without country code', () => {
      expect(formatPhoneNumber('5551234567')).toBe('5551234567')
    })

    it('handles empty or invalid input', () => {
      expect(formatPhoneNumber('')).toBe('')
      expect(formatPhoneNumber('abc')).toBe('abc')
    })

    it('handles already formatted numbers', () => {
      const formatted = '+1 (555) 123-4567'
      expect(formatPhoneNumber(formatted)).toBe(formatted)
    })
  })

  describe('getStatusColor function', () => {
    it('returns correct colors for agent statuses', () => {
      expect(getStatusColor('active')).toBe('bg-green-100 text-green-800')
      expect(getStatusColor('inactive')).toBe('bg-gray-100 text-gray-800')
      expect(getStatusColor('draft')).toBe('bg-yellow-100 text-yellow-800')
    })

    it('returns correct colors for conversation statuses', () => {
      expect(getStatusColor('completed')).toBe('bg-green-100 text-green-800')
      expect(getStatusColor('failed')).toBe('bg-red-100 text-red-800')
    })

    it('returns default color for unknown status', () => {
      expect(getStatusColor('unknown')).toBe('bg-gray-100 text-gray-800')
      expect(getStatusColor('')).toBe('bg-gray-100 text-gray-800')
    })

    it('handles undefined and null inputs', () => {
      expect(getStatusColor(undefined as any)).toBe('bg-gray-100 text-gray-800')
      expect(getStatusColor(null as any)).toBe('bg-gray-100 text-gray-800')
    })
  })
})