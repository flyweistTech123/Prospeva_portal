// src/features/dashboard/hooks/useSession.js
import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHooks";
import { fetchDashboardSession } from "../dashboardSlice";

export function useSession() {
  const dispatch = useAppDispatch();
  const { data: session, status, error } = useAppSelector(
    (state) => state.dashboard.session,
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDashboardSession());
    }
  }, [dispatch, status]);

  const refetch = useCallback(
    () => dispatch(fetchDashboardSession()),
    [dispatch],
  );

  return {
    session,
    loading: status === "pending",
    error: error?.message || null,
    refetch,
  };
}