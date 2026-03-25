import { useMemo, useState } from "react";
import FilterBar from "../components/FilterBar";
import SearchInput from "../components/SearchInput";
import UserTable from "../components/UserTable";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import Pagination from "../components/ui/Pagination";
import useDebounce from "../hooks/useDebounce";
import useUsers from "../hooks/useUsers";

const USERS_PER_PAGE = 4;

const getSortableValue = (user, key) => {
  if (key === "company") {
    return user?.company?.name?.toLowerCase?.() || "";
  }

  return user?.[key]?.toLowerCase?.() || "";
};

const Dashboard = () => {
  const [searchValue, setSearchValue] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "name", direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearchTerm = useDebounce(searchValue, 300);
  const { users, isLoading, errorMessage, refetchUsers } = useUsers();

  const companyOptions = useMemo(() => {
    return [...new Set(users.map((user) => user?.company?.name).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b)
    );
  }, [users]);

  const filteredUsers = useMemo(() => {
    const normalizedSearch = debouncedSearchTerm.trim().toLowerCase();

    return users.filter((user) => {
      const userName = user?.name?.toLowerCase?.() || "";
      const userEmail = user?.email?.toLowerCase?.() || "";
      const companyName = user?.company?.name || "";

      const matchesSearch =
        !normalizedSearch || userName.includes(normalizedSearch) || userEmail.includes(normalizedSearch);
      const matchesCompany = !selectedCompany || companyName === selectedCompany;

      return matchesSearch && matchesCompany;
    });
  }, [debouncedSearchTerm, selectedCompany, users]);

  const sortedUsers = useMemo(() => {
    if (!sortConfig?.key) {
      return filteredUsers;
    }

    return [...filteredUsers].sort((firstUser, secondUser) => {
      const firstValue = getSortableValue(firstUser, sortConfig.key);
      const secondValue = getSortableValue(secondUser, sortConfig.key);

      if (firstValue < secondValue) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }

      if (firstValue > secondValue) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }

      return 0;
    });
  }, [filteredUsers, sortConfig]);

  const totalPages = Math.ceil(sortedUsers.length / USERS_PER_PAGE) || 1;
  const normalizedCurrentPage = Math.min(currentPage, totalPages);

  const paginatedUsers = useMemo(() => {
    const startIndex = (normalizedCurrentPage - 1) * USERS_PER_PAGE;
    return sortedUsers.slice(startIndex, startIndex + USERS_PER_PAGE);
  }, [normalizedCurrentPage, sortedUsers]);

  const hasActiveFilters = Boolean(
    searchValue.trim() || selectedCompany
  );

  const handleSort = (key) => {
    const nextDirection =
      sortConfig.key === key && sortConfig.direction === "asc" ? "desc" : "asc";

    setSortConfig({ key, direction: nextDirection });
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  const handleCompanyChange = (companyName) => {
    setSelectedCompany(companyName);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchValue("");
    setSelectedCompany("");
    setCurrentPage(1);
  };

  const handlePageChange = (pageNumber) => {
    const boundedPage = Math.min(Math.max(pageNumber, 1), totalPages);
    setCurrentPage(boundedPage);
  };

  const hasUsers = paginatedUsers.length > 0;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200/70 bg-white/90 p-5 shadow-xl shadow-slate-200/60 backdrop-blur sm:p-7">
        <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">User Directory Dashboard</h1>
            <p className="mt-1 text-sm text-slate-500">Search, filter, sort, and browse user profiles.</p>
          </div>

          <SearchInput value={searchValue} onChange={handleSearchChange} />
        </div>

        <FilterBar
          companyOptions={companyOptions}
          selectedCompany={selectedCompany}
          onCompanyChange={handleCompanyChange}
          onResetFilters={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {isLoading ? <LoadingSpinner /> : null}

        {!isLoading && errorMessage ? (
          <ErrorState message={errorMessage} onRetry={refetchUsers} />
        ) : null}

        {!isLoading && !errorMessage && !hasUsers ? <EmptyState query={debouncedSearchTerm} /> : null}

        {!isLoading && !errorMessage && hasUsers ? (
          <>
            <UserTable users={paginatedUsers} sortConfig={sortConfig} onSort={handleSort} />
            <Pagination
              currentPage={normalizedCurrentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        ) : null}
      </section>
    </main>
  );
};

export default Dashboard;
