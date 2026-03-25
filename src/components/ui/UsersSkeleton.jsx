const UsersSkeleton = () => {
  return (
    <div className="space-y-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={`skeleton-${index}`}
          className="h-14 animate-pulse rounded-xl bg-slate-200/70"
        />
      ))}
    </div>
  );
};

export default UsersSkeleton;
