import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHooks";
import { fetchFinancialOverview } from "../financialsSlice";

export function useFinancialOverview() {
  const dispatch = useAppDispatch();
  const { data, status, error } = useAppSelector(
    (state) => state.financials.overview,
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchFinancialOverview());
    }
  }, [dispatch, status]);

  const refetch = useCallback(
    () => dispatch(fetchFinancialOverview()),
    [dispatch],
  );

  return {
    data,
    loading: status === "pending",
    error: error?.message || null,
    refetch,
  };
}
