import { render, screen, fireEvent } from '@testing-library/react'
import { CookieConsent } from './CookieConsent'
import { useConsentStore } from '../../common/store/useConsentStore'
import { reloadPage } from '../../utils/reloadPage'

vi.mock('../../utils/reloadPage', () => ({ reloadPage: vi.fn() }))

const analytics = () => document.getElementById('analytics')
const answer = () => useConsentStore.getState().consent

beforeEach(() => {
  useConsentStore.setState({ consent: null })
  analytics()?.remove()
  vi.clearAllMocks()
})

describe('CookieConsent', () => {
  it('asks on the first visit without loading analytics', () => {
    render(<CookieConsent open={false} onClose={vi.fn()} />)

    expect(screen.getByText('Cookies')).toBeInTheDocument()
    expect(analytics()).toBeNull()
  })

  it('loads analytics after Yes and remembers the answer', () => {
    render(<CookieConsent open={false} onClose={vi.fn()} />)
    fireEvent.click(screen.getByText('Yes'))

    expect(analytics()).not.toBeNull()
    expect(localStorage.getItem('minesweeper-consent')).toContain('granted')
    expect(screen.queryByText('Cookies')).not.toBeInTheDocument()
  })

  it.each(['No', 'close'])('keeps analytics off after %s', (control) => {
    render(<CookieConsent open={false} onClose={vi.fn()} />)
    fireEvent.click(control === 'No' ? screen.getByText('No') : screen.getByAltText('close'))

    expect(answer()).toBe('denied')
    expect(analytics()).toBeNull()
    expect(reloadPage).not.toHaveBeenCalled()
  })

  it('deletes cookies from earlier visits after No', () => {
    document.cookie = '_ga=1'
    render(<CookieConsent open={false} onClose={vi.fn()} />)
    fireEvent.click(screen.getByText('No'))

    expect(document.cookie).not.toContain('_ga')
  })

  it('reloads when consent is withdrawn', () => {
    useConsentStore.setState({ consent: 'granted' })
    render(<CookieConsent open onClose={vi.fn()} />)
    fireEvent.click(screen.getByText('No'))

    expect(answer()).toBe('denied')
    expect(reloadPage).toHaveBeenCalledOnce()
  })

  it('keeps the earlier answer when a reopened dialog is closed', () => {
    useConsentStore.setState({ consent: 'granted' })
    const onClose = vi.fn()
    render(<CookieConsent open onClose={onClose} />)
    fireEvent.click(screen.getByAltText('close'))

    expect(answer()).toBe('granted')
    expect(onClose).toHaveBeenCalledOnce()
  })
})
