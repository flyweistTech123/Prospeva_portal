import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHooks";
import { fetchMoveFundsOptions } from "../financialsSlice";

export function useMoveFundsOptions() {
  const dispatch = useAppDispatch();
  const { data, status, error } = useAppSelector(
    (state) => state.financials.moveFundsOptions,
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchMoveFundsOptions());
    }
  }, [dispatch, status]);

  const refetch = useCallback(
    () => dispatch(fetchMoveFundsOptions()),
    [dispatch],
  );

  return {
    data,
    loading: status === "pending",
    error: error?.message || null,
    refetch,
  };
}
