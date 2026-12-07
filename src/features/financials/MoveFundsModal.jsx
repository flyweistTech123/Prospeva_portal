import React, { useState } from "react";
import Modal from "../../components/UI/Modal";
import { useMoveFundsOptions } from "./hooks/useMoveFundsOptions";
import Skeleton from "react-loading-skeleton";

const MoveFundsModal = ({ isOpen, onClose }) => {
  const { data, loading, error, refetch } = useMoveFundsOptions();
  const [from, setFrom] = useState("");
  const [currency, setCurrency] = useState("");
  const [amount, setAmount] = useState("");
  const selectedFrom = from || data?.from?.[0] || "";
  const selectedCurrency = currency || data?.currency?.[0] || "";

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Move funds" subtitle="Transfer between wallets and bank">
      {loading && <Skeleton height={180} />}

      {error && (
        <div className="flex items-center justify-between gap-3">
          <p role="alert" className="text-sm text-red-600">Couldn't load options: {error}</p>
          <button onClick={refetch} className="text-sm font-medium text-[#0a4bcc]">Retry</button>
        </div>
      )}

      {data && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
              From
            </label>
            <select
              value={selectedFrom}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            >
              {data.from.map((f) => <option key={f}>{f}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
              Currency
            </label>
            <select
              value={selectedCurrency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            >
              {data.currency.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
              Amount
            </label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            />
          </div>
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-lg p-3">
            Transfer options are available, but this API does not provide a transfer submission route. No transfer will be initiated here.
          </p>
        </div>
      )}

      <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-slate-200">
        <button onClick={onClose} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">
          Cancel
        </button>
        <button
          disabled
          title={!amount || loading ? undefined : "Transfer submission is not supported by the available API"}
          className="px-4 py-2 bg-slate-300 text-slate-600 rounded-lg text-sm font-medium cursor-not-allowed"
        >
          Transfer unavailable
        </button>
      </div>
    </Modal>
  );
};

export default MoveFundsModal;