import { Link, useParams } from "react-router-dom";
import ErrorState from "../components/ui/ErrorState";
import UsersSkeleton from "../components/ui/UsersSkeleton";
import useUser from "../hooks/useUser";

const UserDetail = () => {
  const { id } = useParams();
  const { user, isLoading, errorMessage, refetchUser } = useUser(id);

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        <UsersSkeleton />
      </main>
    );
  }

  if (errorMessage) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        <ErrorState message={errorMessage} onRetry={refetchUser} />
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
        <Link
          to="/"
          className="inline-flex items-center text-sm font-medium text-blue-600 transition hover:text-blue-700"
        >
          ? Back to directory
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-slate-900">{user?.name}</h1>
        <p className="text-sm text-slate-500">@{user?.username}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wider text-slate-400">Email</p>
            <p className="mt-1 text-sm text-slate-700">{user?.email}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wider text-slate-400">Phone</p>
            <p className="mt-1 text-sm text-slate-700">{user?.phone}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wider text-slate-400">Website</p>
            <p className="mt-1 text-sm text-slate-700">{user?.website}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wider text-slate-400">Company</p>
            <p className="mt-1 text-sm text-slate-700">{user?.company?.name}</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-wider text-slate-400">Address</p>
          <p className="mt-1 text-sm text-slate-700">
            {user?.address?.street}, {user?.address?.suite}, {user?.address?.city}
          </p>
        </div>
      </div>
    </main>
  );
};

export default UserDetail;
