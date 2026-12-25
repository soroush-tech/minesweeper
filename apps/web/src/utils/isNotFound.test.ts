import { AxiosError, type AxiosResponse } from 'axios'
import { isNotFound } from './isNotFound.ts'

const httpError = (status: number) =>
  new AxiosError('failed', undefined, undefined, undefined, { status } as AxiosResponse)

describe('isNotFound', () => {
  it('is true only for a 404 response', () => {
    expect(isNotFound(httpError(404))).toBe(true)
    expect(isNotFound(httpError(500))).toBe(false)
    expect(isNotFound(new Error('failed'))).toBe(false)
    expect(isNotFound(null)).toBe(false)
  })
})
