import { act } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { renderWithProvider } from '../renderWithProvider'
import { useConsentStore } from '../common/store/useConsentStore'
import { useFlagStore } from '../common/store/useFlagStore'
import { useGameStore } from '../common/store/useGameStore'
import App from '../App'
import { I18nextProvider } from 'react-i18next'
import { getI18n } from '../i18n'
import { server } from '../service/mocks/server'
import { RouteContext, type Route } from '../common/hooks/useRoute'

describe('pre-built page', () => {
  it('contains the heading and text of a help page', () => {
    const route: Route = {
      locale: 'en-us',
      page: 'privacy-policy',
      navigate: vi.fn(),
      followLink: vi.fn(),
    }

    const html = renderToString(
      <RouteContext value={route}>{renderWithProvider(App)}</RouteContext>,
    )

    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('<h1>Privacy Policy</h1>')
    expect(html).toContain('saved only in your browser')
    expect(html).toContain('href="/en-us/how-to-play/"')
  })

  it('is written in the language of its address', () => {
    const route: Route = {
      locale: 'de-de',
      page: 'how-to-play',
      navigate: vi.fn(),
      followLink: vi.fn(),
    }

    const html = renderToString(
      <RouteContext value={route}>
        <I18nextProvider i18n={getI18n('de-de')}>{renderWithProvider(App)}</I18nextProvider>
      </RouteContext>,
    )

    expect(html).toContain('<h1>Spielanleitung</h1>')
    expect(html).toContain('Spiel')
    expect(html).toContain('href="/de-de/privacy-policy/"')
  })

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
    useGameStore.setState({ difficulty: 'Expert', options: { rows: 16, cells: 30, mines: 99 } })
    const container = document.body.appendChild(document.createElement('div'))
    container.innerHTML = renderToString(renderWithProvider(App))
    // The HTML has an empty Beginner field, as the saved size is known only to the browser.
    expect(container.querySelectorAll('.field .cell')).toHaveLength(81)
    // What depends on the browser is left out of the HTML.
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
