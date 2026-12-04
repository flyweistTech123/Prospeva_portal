import React, { useEffect, useState } from "react";
import Modal from "../../components/UI/Modal";
import { useMoveFundsOptions } from "./hooks/useMoveFundsOptions";
import Skeleton from "react-loading-skeleton";

const MoveFundsModal = ({ isOpen, onClose }) => {
  const { data, loading, error } = useMoveFundsOptions();
  const [from, setFrom] = useState("");
  const [currency, setCurrency] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    if (data?.from?.length && !from) setFrom(data.from[0]);
    if (data?.currency?.length && !currency) setCurrency(data.currency[0]);
  }, [data, from, currency]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Move funds" subtitle="Transfer between wallets and bank">
      {loading && <Skeleton height={180} />}

      {error && (
        <p className="text-sm text-red-600">Couldn't load options: {error}</p>
      )}

      {data && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
              From
            </label>
            <select
              value={from}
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
              value={currency}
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
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            />
          </div>
        </div>
      )}

      <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-slate-200">
        <button onClick={onClose} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">
          Cancel
        </button>
        <button
          disabled={!amount || loading}
          className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#083da8] disabled:opacity-50"
        >
          Continue
        </button>
      </div>
    </Modal>
  );
};

export default MoveFundsModal;