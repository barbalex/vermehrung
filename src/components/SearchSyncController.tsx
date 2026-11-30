import { useEffect } from 'react'
import type { createBrowserRouter } from 'react-router'

import {
  applySearchParams,
  initSearchParamsSync,
} from '../modules/searchSync.ts'

// Syncs the url's query string (filters, filter pane, ap filter) with the
// atoms, see modules/searchSync.ts. This is the ONLY component allowed to
// subscribe to the router for search params: components read and write
// atoms, so param writes cannot fan re-renders out into the data
// components.
export const SearchSyncController = ({
  router,
}: {
  router: ReturnType<typeof createBrowserRouter>
}) => {
  useEffect(() => {
    let location = router.state.location
    applySearchParams(location.search)
    initSearchParamsSync()
    // A push followed by Back can commit both locations before React renders
    // either. An effect keyed by the rendered search would miss both.
    return router.subscribe((state) => {
      if (state.location === location) return
      location = state.location
      applySearchParams(location.search)
    })
  }, [router])

  return null
}
