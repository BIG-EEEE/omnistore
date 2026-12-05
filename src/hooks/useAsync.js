import { useCallback, useEffect, useState } from 'react'

/* Runs `load(signal)` inside useEffect and keeps { data, loading, error }. `reload` retries after a failure.
   The request is aborted when the component leaves or the key changes, so a slow answer never overwrites a newer one. */
export default function useAsync(load, key) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const ctrl = new AbortController()
    setState((s) => ({ data: s.data && s.key === key ? s.data : null, key, loading: true, error: null }))
    load(ctrl.signal)
      .then((data) => setState({ data, key, loading: false, error: null }))
      .catch((err) => {
        if (ctrl.signal.aborted) return
        setState({ data: null, key, loading: false, error: err instanceof TypeError ? 'We could not reach the store. Check your connection and try again.' : err.message })
      })
    return () => ctrl.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])
  return { ...state, reload }
}
