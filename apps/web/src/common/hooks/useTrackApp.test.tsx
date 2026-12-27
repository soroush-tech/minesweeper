import { renderHook, act } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { type ReactNode } from 'react'
import { useTrackApp } from './useTrackApp.ts'
import { trackEvent } from '../../utils/trackEvent.ts'
import { useFlagStore } from '../store/useFlagStore.ts'
import { useFocusStore } from '../store/useFocusStore.ts'
import { useGameStore } from '../store/useGameStore.ts'

vi.mock('../../utils/trackEvent.ts', () => ({ trackEvent: vi.fn() }))
// Keeps the callback, so a test decides when a measurement arrives.
const vitals = vi.hoisted(() => ({ report: (() => {}) as (metric: object) => void }))
vi.mock('web-vitals', () => ({
  onCLS: vi.fn(),
  onINP: vi.fn(),
  onLCP: (report: (metric: object) => void) => {
    vitals.report = report
  },
}))

const names = () => vi.mocked(trackEvent).mock.calls.map(([name]) => name)
const leavePage = () => window.dispatchEvent(new Event('pagehide'))

const mount = (end: string | null = null) => {
  const queryClient = new QueryClient()
  queryClient.setQueryData(['board', 'a'], {
    id: 'a',
    options: { rows: 9, cells: 9, mines: 10 },
    field: [],
    start: '2026-01-01T00:00:00.000Z',
    end,
    win: false,
  })
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
  return renderHook(() => useTrackApp(), { wrapper })
}

describe('useTrackApp', () => {
  beforeEach(() => {
    useGameStore.setState({ ...useGameStore.getInitialState(), boardId: 'a', clicks: 3 })
    useFocusStore.setState(useFocusStore.getInitialState())
    useFlagStore.setState(useFlagStore.getInitialState())
    vi.mocked(trackEvent).mockClear()
  })

  it('reports an unfinished game left by leaving the page', () => {
    mount()

    leavePage()

    expect(trackEvent).toHaveBeenCalledWith(
      'game_left',
      expect.objectContaining({ reason: 'page', clicks: 3 }),
    )
  })

  it('reports closing the window once, then reopening it', () => {
    mount()

    act(() => useFocusStore.getState().closeGame())
    leavePage()
    act(() => useFocusStore.getState().openGame())

    expect(names()).toEqual(['window_closed', 'game_left', 'window_reopened'])
  })

  it('does not report a finished game as left', () => {
    mount('2026-01-01T00:01:00.000Z')

    leavePage()

    expect(trackEvent).not.toHaveBeenCalled()
  })

  it('reports changed settings and errors', () => {
    mount()

    act(() => useFlagStore.getState().toggleColor())
    window.dispatchEvent(new ErrorEvent('error', { message: 'boom' }))

    expect(trackEvent).toHaveBeenCalledWith('setting_changed', {
      setting: 'color',
      enabled: false,
    })
    expect(trackEvent).toHaveBeenCalledWith('exception', { description: 'boom', fatal: false })
  })

  it('stops reporting once unmounted', () => {
    const { unmount } = mount()
    unmount()

    leavePage()

    expect(trackEvent).not.toHaveBeenCalled()
  })

  it('reports page speed measurements', () => {
    mount()

    vitals.report({ name: 'LCP', id: 'v1', value: 1200, delta: 1200 })

    expect(trackEvent).toHaveBeenCalledWith('LCP', {
      value: 1200,
      metric_id: 'v1',
      metric_value: 1200,
      metric_delta: 1200,
    })
  })

  it('ignores focus changes that do not open or close the window', () => {
    mount()

    act(() => useFocusStore.setState({ ...useFocusStore.getState() }))

    expect(names()).not.toContain('window_closed')
    expect(names()).not.toContain('window_reopened')
  })
})
