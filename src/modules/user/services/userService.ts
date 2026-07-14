import { axiosInstance } from "../../../api/axiosInstance";
import type { UserDto } from "../types/userType";

export const createUser = async (data: UserDto) => {
  const response = await axiosInstance.post("/users", data);
  return response.data;
};

export const getUsers = async (params: {
  page: number;
  limit: number;
  search?: string;
}) => {
  const response = await axiosInstance.get("/users", { params });
  return response.data;
};

export const getUserById = async (id: number) => {
  const response = await axiosInstance.get(`/users/${id}`);
  return response.data;
};

export const updateUser = async (id: number, data: UserDto) => {
  const response = await axiosInstance.put(`/users/${id}`, data);
  return response.data;
};

export const deleteUser = async (id: number) => {
  await axiosInstance.delete(`/users/${id}`);
};
