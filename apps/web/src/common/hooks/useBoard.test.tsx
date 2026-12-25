import { renderHook, waitFor, act } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { http, HttpResponse } from 'msw'
import { ReactNode } from 'react'
import { useBoard } from './useBoard'
import { server } from '../../service/mocks/server'
import { useGameStore } from '../store/useGameStore'
import { type Board } from '../../utils/generateMinesweeperGrid'

const options = { rows: 9, cells: 9, mines: 10 }

const makeBoard = (id: string, overrides: Partial<Board> = {}): Board => ({
  id,
  options,
  field: [],
  start: null,
  end: null,
  win: false,
  ...overrides,
})

// In-memory handlers so the hook test does not depend on IndexedDB.
let created = 0
const useInMemoryBoards = () =>
  server.use(
    http.get('/board/new', () => HttpResponse.json(makeBoard(`board-${++created}`))),
    http.get('/board/:id', ({ params }) => HttpResponse.json(makeBoard(params.id as string))),
  )

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    {children}
  </QueryClientProvider>
)

describe('useBoard', () => {
  beforeEach(() => {
    created = 0
    useGameStore.setState(useGameStore.getInitialState())
    useInMemoryBoards()
  })

  it('resolves the fresh board id after mounting', async () => {
    const { result } = renderHook(() => useBoard(options), { wrapper })
    await waitFor(() => expect(result.current.result.data?.id).toBe('board-1'))
  })

  it('switches to a brand-new board when changeBoard("new") is called', async () => {
    const { result } = renderHook(() => useBoard(options), { wrapper })
    await waitFor(() => expect(result.current.result.data?.id).toBe('board-1'))

    await act(() => result.current.changeBoard('new'))

    await waitFor(() => expect(result.current.result.data?.id).toBe('board-2'))
  })

  it('saves the board id and resumes it on the next mount', async () => {
    const first = renderHook(() => useBoard(options), { wrapper })
    await waitFor(() => expect(useGameStore.getState().boardId).toBe('board-1'))
    first.unmount()

    const { result } = renderHook(() => useBoard(options), { wrapper })
    await waitFor(() => expect(result.current.result.data?.id).toBe('board-1'))
    expect(created).toBe(1)
  })

  it('starts a new board when the saved one no longer exists', async () => {
    server.use(http.get('/board/gone', () => new HttpResponse(null, { status: 404 })))
    useGameStore.setState({ boardId: 'gone' })

    const { result } = renderHook(() => useBoard(options), { wrapper })

    await waitFor(() => expect(result.current.result.data?.id).toBe('board-1'))
    await waitFor(() => expect(useGameStore.getState().boardId).toBe('board-1'))
  })

  it('starts a fresh board on the next mount after a finished game', async () => {
    server.use(http.get('/board/done', () => HttpResponse.json(makeBoard('done', { end: 'now' }))))
    useGameStore.setState({ boardId: 'done' })
    const first = renderHook(() => useBoard(options), { wrapper })
    await waitFor(() => expect(useGameStore.getState().finishedBoardId).toBe('done'))
    first.unmount()

    const { result } = renderHook(() => useBoard(options), { wrapper })
    await waitFor(() => expect(result.current.result.data?.id).toBe('board-1'))
  })
})
