import { useNavigate } from "react-router-dom";
import SortIndicator from "./ui/SortIndicator";

const sortableColumns = [
  { key: "name", label: "Name" },
  { key: "company", label: "Company" },
];

const UserTable = ({ users, sortConfig, onSort }) => {
  const navigate = useNavigate();

  const goToUserDetail = (userId) => {
    navigate(`/user/${userId}`);
  };

  const isSortableColumn = (key) => sortableColumns.some((column) => column.key === key);

  const renderHeaderCell = (key, label) => {
    const isSortable = isSortableColumn(key);
    const isActive = sortConfig?.key === key;

    if (!isSortable) {
      return (
        <th key={key} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </th>
      );
    }

    return (
      <th key={key} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
        <button
          type="button"
          onClick={() => onSort(key)}
          className="inline-flex items-center text-left transition hover:text-slate-800"
        >
          {label}
          <SortIndicator active={isActive} direction={sortConfig?.direction} />
        </button>
      </th>
    );
  };

  return (
    <>
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <table className="w-full border-collapse">
          <thead className="bg-slate-50">
            <tr>
              {renderHeaderCell("name", "Name")}
              {renderHeaderCell("email", "Email")}
              {renderHeaderCell("phone", "Phone")}
              {renderHeaderCell("company", "Company")}
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user?.id}
                onClick={() => goToUserDetail(user?.id)}
                className="cursor-pointer border-t border-slate-100 transition hover:bg-blue-50/60"
              >
                <td className="px-4 py-3 text-sm font-medium text-slate-800">{user?.name}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{user?.email}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{user?.phone}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{user?.company?.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {users.map((user) => (
          <button
            key={user?.id}
            type="button"
            onClick={() => goToUserDetail(user?.id)}
            className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-200 hover:bg-blue-50/40"
          >
            <p className="text-base font-semibold text-slate-800">{user?.name}</p>
            <p className="mt-1 text-sm text-slate-600">{user?.email}</p>
            <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">Company</p>
            <p className="text-sm text-slate-700">{user?.company?.name}</p>
          </button>
        ))}
      </div>
    </>
  );
};

export default UserTable;
