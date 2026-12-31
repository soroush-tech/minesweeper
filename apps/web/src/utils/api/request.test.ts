import { AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import { createRequest } from './request'
import { reactivateWorker } from '../reactivateWorker'

vi.mock('../reactivateWorker', () => ({ reactivateWorker: vi.fn(() => Promise.resolve()) }))

const respond = (config: InternalAxiosRequestConfig, status: number) => {
  const response = { data: 'moved', status, statusText: '', headers: {}, config } as AxiosResponse
  if (status < 400) return Promise.resolve(response)
  return Promise.reject(new AxiosError('failed', undefined, config, undefined, response))
}

const createAdapter = (...statuses: number[]) =>
  vi.fn((config: InternalAxiosRequestConfig) => respond(config, statuses.shift()!))

describe('createRequest', () => {
  beforeEach(() => vi.clearAllMocks())

  it('answers the same in production, where nothing is logged', async () => {
    vi.stubEnv('NODE_ENV', 'production')
    const log = vi.spyOn(console, 'log')

    const response = await createRequest({ adapter: createAdapter(200) }).get('/board/a')

    expect(response.data).toBe('moved')
    expect(log).not.toHaveBeenCalled()
    log.mockRestore()
    vi.unstubAllEnvs()
  })

  it.each([404, 405])('wakes the worker and sends a %i request again', async (status) => {
    const adapter = createAdapter(status, 200)

    const response = await createRequest({ adapter }).post('/board/a', { position: [1, 2] })

    expect(response.data).toBe('moved')
    expect(reactivateWorker).toHaveBeenCalledTimes(1)
    expect(adapter).toHaveBeenCalledTimes(2)
    expect(adapter.mock.calls[1][0].data).toBe('{"position":[1,2]}')
  })

  it('tries only once more', async () => {
    const adapter = createAdapter(404, 404)

    await expect(createRequest({ adapter }).get('/board/a')).rejects.toMatchObject({
      response: { status: 404 },
    })
    expect(adapter).toHaveBeenCalledTimes(2)
  })

  it('does not repeat other failures', async () => {
    const adapter = createAdapter(500)

    await expect(createRequest({ adapter }).get('/board/a')).rejects.toThrow('failed')
    expect(reactivateWorker).not.toHaveBeenCalled()
  })

  it('passes on a failure that has no answer', async () => {
    const adapter = vi.fn(() => Promise.reject(new AxiosError('Network Error')))

    await expect(createRequest({ adapter }).get('/board/a')).rejects.toMatchObject({ code: 520 })
    expect(reactivateWorker).not.toHaveBeenCalled()
  })
})
