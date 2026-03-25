const EmptyState = ({ query }) => {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <h3 className="text-lg font-semibold text-slate-800">No users found</h3>
      <p className="mt-2 text-sm text-slate-500">
        {query
          ? `No results matched "${query}". Try a different name or email.`
          : "There are no users to display right now."}
      </p>
    </div>
  );
};

export default EmptyState;
