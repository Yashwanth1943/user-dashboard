import { useCallback, useEffect, useState } from "react";
import { fetchUsers } from "../services/api";

const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (error) {
      setErrorMessage(error?.message || "Unable to fetch users.");
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  return {
    users,
    isLoading,
    errorMessage,
    refetchUsers: loadUsers,
  };
};

export default useUsers;
