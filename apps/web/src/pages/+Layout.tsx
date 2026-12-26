import App from '../App'
import { renderWithProvider } from '../renderWithProvider'
import '../index.css'

// The desktop stays mounted across pages, so the game is not reset by navigating.
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {renderWithProvider(App)}
      {children}
    </>
  )
}
