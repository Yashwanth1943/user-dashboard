const SearchInput = ({ value, onChange }) => {
  const hasValue = Boolean(value.trim());

  return (
    <label className="relative block w-full md:max-w-sm">
      <span className="sr-only">Search users</span>
      <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </span>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by name or email"
        className={`w-full rounded-xl border bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 ${
          hasValue ? "border-blue-300 ring-1 ring-blue-100" : "border-slate-200"
        }`}
      />
    </label>
  );
};

export default SearchInput;
