import { isStandalone } from './isStandalone'

describe('isStandalone', () => {
  afterEach(() => vi.unstubAllGlobals())

  it.each([true, false])('follows the display mode (%s)', (matches) => {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches }))
    expect(isStandalone()).toBe(matches)
  })

  it('is false where the display mode cannot be asked', () => {
    vi.stubGlobal('matchMedia', undefined)
    expect(isStandalone()).toBe(false)
  })
})
