import { useEffect, useState } from 'react';
import { request } from '../api.js';

export default function useResource(path) {
  const [revision, setRevision] = useState(0);
  const [state, setState] = useState({ key: '', loading: true, data: null, error: null });
  const key = `${path}:${revision}`;
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    setState({ key, loading: true, data: null, error: null });
    request(path, { signal: controller.signal }).then(
      (data) => { if (!controller.signal.aborted) setState({ key, loading: false, data, error: null }); },
      (error) => { if (!controller.signal.aborted) setState({ key, loading: false, data: null, error }); },
    );
    return () => controller.abort();
  }, [key, path]);
  const current = state.key === key ? state : { loading: Boolean(path), data: null, error: null };
  return { ...current, reload: () => setRevision((v) => v + 1) };
}
