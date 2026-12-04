// src/features/dashboard/hooks/useOverview.js
import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHooks";
import { fetchDashboardOverview } from "../dashboardSlice";

export function useOverview() {
  const dispatch = useAppDispatch();
  const { data, status, error } = useAppSelector(
    (state) => state.dashboard.overview,
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDashboardOverview());
    }
  }, [dispatch, status]);

  const refetch = useCallback(
    () => dispatch(fetchDashboardOverview()),
    [dispatch],
  );

  return {
    data,
    loading: status === "pending",
    error: error?.message || null,
    refetch,
  };
}