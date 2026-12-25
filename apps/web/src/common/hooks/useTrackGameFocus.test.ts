import { act, fireEvent, renderHook } from '@testing-library/react'
import { useTrackGameFocus } from './useTrackGameFocus'
import { selectGameFocused, useFocusStore } from '../store/useFocusStore'

const focused = () => selectGameFocused(useFocusStore.getState())

beforeEach(() => {
  useFocusStore.setState(useFocusStore.getInitialState())
  document.body.innerHTML = '<div class="minesweeper"><span>cell</span></div><p>desktop</p>'
})

afterEach(() => {
  document.body.innerHTML = ''
})

describe('useTrackGameFocus', () => {
  it('blurs on a desktop click and focuses on a game click', () => {
    renderHook(() => useTrackGameFocus())

    fireEvent.mouseDown(document.querySelector('p')!)
    expect(focused()).toBe(false)

    fireEvent.mouseDown(document.querySelector('span')!)
    expect(focused()).toBe(true)
  })

  it('follows the focus of the page', () => {
    renderHook(() => useTrackGameFocus())

    act(() => {
      window.dispatchEvent(new Event('blur'))
    })
    expect(focused()).toBe(false)

    act(() => {
      window.dispatchEvent(new Event('focus'))
    })
    expect(focused()).toBe(true)
  })
})
