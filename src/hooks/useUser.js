import { useCallback, useEffect, useState } from "react";
import { fetchUserById } from "../services/api";

const useUser = (userId) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadUser = useCallback(async () => {
    if (!userId) {
      setErrorMessage("User ID is missing.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    try {
      const data = await fetchUserById(userId);
      setUser(data);
    } catch (error) {
      setErrorMessage(error?.message || "Unable to fetch user details.");
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  return {
    user,
    isLoading,
    errorMessage,
    refetchUser: loadUser,
  };
};

export default useUser;
