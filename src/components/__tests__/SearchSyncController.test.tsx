// @vitest-environment jsdom
import { act, render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, it } from 'vitest'

import { SearchSyncController } from '../SearchSyncController.tsx'
import {
  openFormSectionsAtom,
  qkTabAtom,
  toggleFormSection,
} from '../../modules/formSections.ts'
import { store } from '../../store/index.ts'

it('restores QK on Back even when React batches both location changes', async () => {
  const search = '?open=qk&qk=waehlen'
  const router = createMemoryRouter([{ path: '/', element: null }], {
    initialEntries: [`/${search}`],
  })
  const view = render(
    <>
      <SearchSyncController router={router} />
      <RouterProvider router={router} />
    </>,
  )
  try {
    expect(store.get(openFormSectionsAtom)).toEqual(['qk'])
    await act(async () => {
      toggleFormSection('qk')
      await router.navigate('/')
      await router.navigate(-1)
    })
    expect(router.state.location.search).toBe(search)
    expect(store.get(openFormSectionsAtom)).toEqual(['qk'])
    expect(store.get(qkTabAtom)).toBe('waehlen')
  } finally {
    view.unmount()
    router.dispose()
  }
})
