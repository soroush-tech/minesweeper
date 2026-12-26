import { usePageContext } from 'vike-react/usePageContext'
import { navigate } from 'vike/client/router'
import { I18nextProvider } from 'react-i18next'
import { getI18n } from '../i18n'
import App from '../App'
import { RouteContext, type Route } from '../common/hooks/useRoute'
import { renderWithProvider } from '../renderWithProvider'
import { type PageData } from '../utils/getPageData'
import { DEFAULT_LOCALE, getRoutePath } from '../utils/getRoutePath'
import '../index.css'

// The desktop stays mounted across pages, so the game is not reset by navigating.
export function Layout({ children }: { children: React.ReactNode }) {
  const data = usePageContext().data as PageData | undefined
  const locale = data?.locale ?? DEFAULT_LOCALE
  const route: Route = {
    locale,
    page: data?.page ?? null,
    navigate: (page, next = locale) => {
      navigate(getRoutePath(next, page), { keepScrollPosition: true }).catch(console.error)
    },
    // Vike follows links itself.
    followLink: () => {},
  }
  return (
    <RouteContext value={route}>
      <I18nextProvider i18n={getI18n(locale)}>
        {renderWithProvider(App)}
        {children}
      </I18nextProvider>
    </RouteContext>
  )
}
