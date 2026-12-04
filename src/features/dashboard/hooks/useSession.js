// src/features/dashboard/hooks/useSession.js
import { useEffect, useState, useCallback } from "react";
import { fetchSession } from "../../../api/portalApi";

export function useSession() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchSession()
      .then((d) => !cancelled && setSession(d))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, []);

  useEffect(() => load(), [load]);
  return { session, loading, error, refetch: load };
}