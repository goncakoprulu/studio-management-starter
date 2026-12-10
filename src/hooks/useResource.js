import { useEffect, useState } from 'react';

export default function useResource(load) {
  const [revision, setRevision] = useState(0);
  const [state, setState] = useState({
    load: null,
    revision: -1,
    loading: true,
    data: null,
    error: null,
  });

  useEffect(() => {
    if (!load) return;
    const controller = new AbortController();
    setState({ load, revision, loading: true, data: null, error: null });
    load({ signal: controller.signal }).then(
      (data) => {
        if (!controller.signal.aborted)
          setState({ load, revision, loading: false, data, error: null });
      },
      (error) => {
        if (!controller.signal.aborted)
          setState({ load, revision, loading: false, data: null, error });
      },
    );
    return () => controller.abort();
  }, [load, revision]);

  const current =
    load && state.load === load && state.revision === revision
      ? { loading: state.loading, data: state.data, error: state.error }
      : { loading: Boolean(load), data: null, error: null };
  return { ...current, reload: () => setRevision((v) => v + 1) };
}
