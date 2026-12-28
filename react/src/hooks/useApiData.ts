import { useEffect, useState } from 'react'
import { ApiError } from '../api/client'

interface ApiDataState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

export function useApiData<T>(fetcher: () => Promise<T>): ApiDataState<T> {
  const [state, setState] = useState<ApiDataState<T>>({
    data: null,
    loading: true,
    error: null,
  })

  useEffect(() => {
    let cancelled = false
    setState({ data: null, loading: true, error: null })

    fetcher()
      .then((data) => {
        if (!cancelled) {
          setState({ data, loading: false, error: null })
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState({
            data: null,
            loading: false,
            error: error instanceof ApiError ? error.message : 'Something went wrong. Please try again.',
          })
        }
      })

    return () => {
      cancelled = true
    }
    // Fetch on mount; callers pass stable API client methods.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return state
}
