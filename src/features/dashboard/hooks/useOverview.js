// src/features/dashboard/hooks/useOverview.js
import { useEffect, useState } from "react";
import { fetchOverview } from "../../../api/portalApi";

export function useOverview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetchOverview()
      .then((d) => !cancelled && setData(d))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));

    return () => { cancelled = true; };
  }, []);

  return { data, loading, error };
}