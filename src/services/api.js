import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
});

const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || "Something went wrong.";

export const fetchUsers = async () => {
  try {
    const response = await apiClient.get("/users");
    return response?.data ?? [];
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const fetchUserById = async (userId) => {
  try {
    const response = await apiClient.get(`/users/${userId}`);
    return response?.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};
