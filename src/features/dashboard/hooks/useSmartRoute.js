// src/features/dashboard/hooks/useSmartRoute.js
import { useEffect, useState, useCallback } from "react";
import { fetchSmartRoute } from "../../../api/portalApi";

export function useSmartRoute() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchSmartRoute()
      .then((d) => !cancelled && setData(d))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, []);

  useEffect(() => load(), [load]);
  return { data, loading, error, refetch: load };
}