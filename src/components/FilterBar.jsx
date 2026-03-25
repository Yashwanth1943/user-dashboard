const FilterBar = ({
  companyOptions,
  selectedCompany,
  onCompanyChange,
  onResetFilters,
  hasActiveFilters,
}) => {
  return (
    <div className="mb-5 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2">
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Company</span>
        <select
          value={selectedCompany}
          onChange={(event) => onCompanyChange(event.target.value)}
          className={`rounded-xl border bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-100 ${
            selectedCompany ? "border-blue-300 ring-1 ring-blue-100" : "border-slate-200"
          }`}
        >
          <option value="">All companies</option>
          {companyOptions.map((companyName) => (
            <option key={companyName} value={companyName}>
              {companyName}
            </option>
          ))}
        </select>
      </label>

      <div className="flex items-end">
        <button
          type="button"
          onClick={onResetFilters}
          disabled={!hasActiveFilters}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Reset filters
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
