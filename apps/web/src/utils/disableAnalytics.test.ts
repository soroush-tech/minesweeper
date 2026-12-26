import { disableAnalytics } from './disableAnalytics.ts'

describe('disableAnalytics', () => {
  it('deletes the analytics cookies and leaves others', () => {
    document.cookie = '_ga=1'
    document.cookie = '_ga_ABC=2'
    document.cookie = 'other=3'

    disableAnalytics()

    expect(document.cookie).toBe('other=3')
  })
})
