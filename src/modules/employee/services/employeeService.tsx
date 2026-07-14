import { axiosInstance } from "../../../api/axiosInstance";
import type { EmployeeDto } from "../types/employeeType";

export const createEmployee = async (data: EmployeeDto) => {
  const response = await axiosInstance.post("/employees", data);
  return response.data;
};

export const getEmployees = async (params: {
  page: number;
  limit: number;
  search?: string;
}) => {
  const response = await axiosInstance.get("/employees", { params });
  return response.data;
};

export const getEmployeeById = async (id: number) => {
  const response = await axiosInstance.get(`/employees/${id}`);
  return response.data;
};

export const updateEmployee = async (id: number, data: EmployeeDto) => {
  const response = await axiosInstance.put(`/employees/${id}`, data);
  return response.data;
};

export const deleteEmployee = async (id: number) => {
  await axiosInstance.delete(`/employees/${id}`);
};
