const SortIndicator = ({ active, direction }) => {
  if (!active) {
    return <span className="ml-1 text-slate-300">?</span>;
  }

  return (
    <span className="ml-1 text-blue-600" aria-hidden="true">
      {direction === "asc" ? "?" : "?"}
    </span>
  );
};

export default SortIndicator;
