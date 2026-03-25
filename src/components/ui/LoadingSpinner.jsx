const LoadingSpinner = ({ label = "Loading users" }) => {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-500" />
      <p className="text-sm font-medium text-slate-600">{label}...</p>
    </div>
  );
};

export default LoadingSpinner;
