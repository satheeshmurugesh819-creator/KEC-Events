import { useCallback, useEffect, useRef, useState } from 'react';

export function useAsyncData(loader, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const loaderRef = useRef(loader);
  loaderRef.current = loader;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    loader()
      .then(({ data: result, error: loadError }) => {
        if (!active) return;
        if (loadError) {
          setError(loadError);
        } else {
          setData(result);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err);
        setLoading(false);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const revalidate = useCallback(() => {
    setLoading(true);
    setError(null);
    return loaderRef.current()
      .then(({ data: result, error: loadError }) => {
        if (loadError) {
          setError(loadError);
        } else {
          setData(result);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, []);

  return { data, loading, error, setData, revalidate };
}