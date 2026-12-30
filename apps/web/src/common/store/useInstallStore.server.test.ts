// @vitest-environment node
import { useInstallStore } from './useInstallStore'

describe('useInstallStore while the pages are pre-built', () => {
  it('has nothing to offer without a browser', () => {
    expect(useInstallStore.getState().offer).toBeNull()
  })
})
