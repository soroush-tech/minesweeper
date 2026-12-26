import { act } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { renderWithProvider } from '../renderWithProvider'
import { useConsentStore } from '../common/store/useConsentStore'
import { useFlagStore } from '../common/store/useFlagStore'
import App from '../App'
import { server } from '../service/mocks/server'

describe('pre-built page', () => {
  it('hydrates without a mismatch for a visitor with saved settings', async () => {
    // jsdom has no IndexedDB.
    server.use(
      http.get('/board/new', () =>
        HttpResponse.json({
          id: 'a',
          options: { rows: 1, cells: 1, mines: 1 },
          field: [[[0, false, false]]],
          start: null,
          end: null,
          win: false,
        }),
      ),
      http.get('/board/a', () => new HttpResponse(null, { status: 500 })),
    )
    useConsentStore.setState({ consent: 'granted' })
    useFlagStore.setState({ color: false, marks: false })
    const container = document.body.appendChild(document.createElement('div'))
    container.innerHTML = renderToString(renderWithProvider(App))
    // What depends on the browser is left out of the HTML.
    expect(container.querySelector('.field')).toBeNull()
    expect(container.querySelector('.cookieDialog')).toBeNull()

    const onRecoverableError = vi.fn()
    const consoleError = vi.spyOn(console, 'error')
    const root = await act(async () =>
      hydrateRoot(container, renderWithProvider(App), { onRecoverableError }),
    )

    expect(onRecoverableError).not.toHaveBeenCalled()
    expect(consoleError).not.toHaveBeenCalled()
    expect(container.querySelector('.field')).not.toBeNull()
    act(() => root.unmount())
    container.remove()
  })
})
