import { render, screen, fireEvent } from '@testing-library/react'
import { HelpWindow } from './HelpWindow'

describe('HelpWindow', () => {
  it('opens on how to play', () => {
    render(<HelpWindow onClose={vi.fn()} />)
    expect(screen.getByText('Help')).toBeInTheDocument()
    expect(screen.getByText(/Left-click a cell/)).toBeInTheDocument()
  })

  it('switches between the terms and the privacy policy', () => {
    render(<HelpWindow onClose={vi.fn()} />)

    fireEvent.click(screen.getByRole('button', { name: 'Terms of Use' }))
    expect(screen.getByRole('heading', { name: 'Terms of Use' })).toBeInTheDocument()
    expect(screen.queryByText(/Left-click a cell/)).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Privacy Policy' }))
    expect(screen.getByText(/Google Analytics/)).toBeInTheDocument()
  })

  it('closes from the title-bar close button', () => {
    const onClose = vi.fn()
    render(<HelpWindow onClose={onClose} />)

    fireEvent.click(screen.getByAltText('close'))

    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
