import { getPageData } from './getPageData.ts'
import { getRoutePath } from './getRoutePath.ts'
import { parseRoute } from './parseRoute.ts'

describe('routes', () => {
  it('builds addresses that end in a slash', () => {
    expect(getRoutePath('en-us', null)).toBe('/')
    expect(getRoutePath('en-us', 'how-to-play')).toBe('/en-us/how-to-play/')
  })

  it('reads an address, with or without the slash', () => {
    expect(parseRoute('/en-us')).toEqual({ locale: 'en-us', page: null })
    expect(parseRoute('/en-us/privacy-policy/')).toEqual({
      locale: 'en-us',
      page: 'privacy-policy',
    })
  })

  it('rejects unknown addresses', () => {
    for (const path of ['/', '/xx-xx/', '/en-us/nothing/', '/en-us/how-to-play/more']) {
      expect(parseRoute(path)).toBeNull()
    }
  })

  it('gives each page its own title and canonical address', () => {
    expect(getPageData('en-us', null).url).toBe('https://minesweeper.is/')
    expect(getPageData('en-us', 'how-to-play').title).toMatch(/^How to Play/)
  })
})
