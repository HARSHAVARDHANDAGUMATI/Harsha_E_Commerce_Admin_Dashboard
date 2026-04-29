import { useCallback, useEffect, useState } from 'react'

export function useFetch(fetcher) {
  const [data, setData] = useState(undefined)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refetch = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const result = await fetcher()
      setData(result)
    } catch (fetchError) {
      setError(fetchError.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }, [fetcher])

  useEffect(() => {
    let isMounted = true

    const run = async () => {
      setLoading(true)
      setError('')

      try {
        const result = await fetcher()
        if (isMounted) {
          setData(result)
        }
      } catch (fetchError) {
        if (isMounted) {
          setError(fetchError.message || 'Something went wrong.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    run()

    return () => {
      isMounted = false
    }
  }, [fetcher])

  return { data, loading, error, refetch, setData }
}
