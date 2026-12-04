// src/features/dashboard/hooks/useSmartRoute.js
import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHooks";
import { fetchSmartRoute } from "../../financials/financialsSlice";

export function useSmartRoute() {
  const dispatch = useAppDispatch();
  const { data, status, error } = useAppSelector(
    (state) => state.financials.smartRoute,
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchSmartRoute());
    }
  }, [dispatch, status]);

  const refetch = useCallback(
    () => dispatch(fetchSmartRoute()),
    [dispatch],
  );

  return {
    data,
    loading: status === "pending",
    error: error?.message || null,
    refetch,
  };
}