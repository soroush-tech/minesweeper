import { render, screen, fireEvent } from '@testing-library/react'
import { CookieConsent } from './CookieConsent'
import { useConsentStore } from '../../common/store/useConsentStore'

const analytics = () => document.getElementById('analytics')
const answer = () => useConsentStore.getState().consent

beforeEach(() => {
  useConsentStore.setState({ consent: null })
  analytics()?.remove()
})

describe('CookieConsent', () => {
  it('asks on the first visit without loading analytics', () => {
    render(<CookieConsent open={false} onClose={vi.fn()} />)

    expect(screen.getByText('Cookies')).toBeInTheDocument()
    expect(analytics()).toBeNull()
  })

  it('loads analytics after Accept and remembers the answer', () => {
    render(<CookieConsent open={false} onClose={vi.fn()} />)
    fireEvent.click(screen.getByText('Accept'))

    expect(analytics()).not.toBeNull()
    expect(localStorage.getItem('minesweeper-consent')).toContain('granted')
    expect(screen.queryByText('Cookies')).not.toBeInTheDocument()
  })

  it('links to the Terms and the Privacy Policy', () => {
    render(<CookieConsent open={false} onClose={vi.fn()} />)

    const link = screen.getByRole('link', { name: 'Privacy Policy' })
    expect(link).toHaveAttribute('href', '/en-us/privacy-policy/')
    expect(screen.getByRole('link', { name: 'Terms of Use' })).toBeInTheDocument()
    // Reading it is not an answer.
    fireEvent.click(link)
    expect(answer()).toBeNull()
  })

  it('keeps analytics off after closing', () => {
    render(<CookieConsent open={false} onClose={vi.fn()} />)
    fireEvent.click(screen.getByAltText('close'))

    expect(answer()).toBe('denied')
    expect(analytics()).toBeNull()
    // Not remembered, so the next visit asks again.
    expect(localStorage.getItem('minesweeper-consent')).toContain('"consent":null')
  })

  it('deletes cookies from earlier visits after closing', () => {
    document.cookie = '_ga=1'
    render(<CookieConsent open={false} onClose={vi.fn()} />)
    fireEvent.click(screen.getByAltText('close'))

    expect(document.cookie).not.toContain('_ga')
  })

  it('stops analytics when consent is withdrawn', () => {
    useConsentStore.setState({ consent: 'granted' })
    render(<CookieConsent open onClose={vi.fn()} />)
    fireEvent.click(screen.getByAltText('close'))

    expect(answer()).toBe('denied')
    expect(window).toHaveProperty('ga-disable-G-FGZKK2H1Q4', true)
  })
})
