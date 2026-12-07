import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { request } from "../../services/apiClient";

const MODULE_ROUTES = {
  financialOperations: "/financial-operations",
  paymentsBilling: "/payments-billing",
  paylinkQr: "/paylink",
  organizationControl: "/organization-control",
  peopleAccounts: "/people",
  merchantFinancing: "/merchant-financing",
  reconciliation: "/reconciliation",
  approvals: "/approvals",
  connections: "/connections",
  reports: "/reports",
  documents: "/documents",
  connectivity: "/connectivity",
  developerApi: "/developer-api",
  support: "/support",
  prospevaAI: "/prospeva-ai",
  transactions: "/overview/transactions",
};

const ModuleSearch = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [searchState, setSearchState] = useState({ query: "", results: [], status: "idle", error: "" });
  const search = query.trim();

  useEffect(() => {
    if (!search) return undefined;

    let active = true;
    const timeout = window.setTimeout(async () => {
      try {
        const response = await request(`/vendor/portal/modules?q=${encodeURIComponent(search)}`);
        if (active) {
          setSearchState({ query: search, results: response.data || [], status: "fulfilled", error: "" });
        }
      } catch (requestError) {
        if (active) {
          setSearchState({ query: search, results: [], status: "rejected", error: requestError.message || "Unable to search modules." });
        }
      }
    }, 250);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [search]);

  const visibleState = searchState.query === search
    ? searchState
    : { results: [], status: "pending", error: "" };

  return (
    <div className="mb-8 mt-6 relative">
      <label className="block text-sm font-semibold text-slate-700 mb-2">Find a module</label>
      <input
        type="text"
        placeholder="Payments, reports, people..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-expanded={Boolean(query.trim())}
        aria-controls="module-search-results"
        aria-autocomplete="list"
        className="w-full max-w-2xl px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] focus:border-transparent transition-all text-slate-800 placeholder-slate-400 shadow-sm"
      />
      {search && (
        <div id="module-search-results" role="listbox" className="absolute z-30 top-full mt-1 w-full max-w-2xl bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden">
          {visibleState.status === "pending" && <p className="px-4 py-3 text-sm text-slate-500">Searching modules...</p>}
          {visibleState.error && <p role="alert" className="px-4 py-3 text-sm text-red-600">{visibleState.error}</p>}
          {visibleState.status === "fulfilled" && visibleState.results.length === 0 && <p className="px-4 py-3 text-sm text-slate-500">No matching modules.</p>}
          {visibleState.results.map((module) => (
            <button
              key={module.key}
              type="button"
              role="option"
              aria-selected="false"
              onClick={() => {
                const path = MODULE_ROUTES[module.key];
                if (path) navigate(path);
                setQuery("");
              }}
              disabled={!MODULE_ROUTES[module.key]}
              className="block w-full text-left px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 disabled:text-slate-400 disabled:cursor-default"
            >
              {module.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ModuleSearch;