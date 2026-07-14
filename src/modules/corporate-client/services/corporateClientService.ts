import { axiosInstance } from "../../../api/axiosInstance";
import type { CorporateClientDto } from "../types/corporateClientType";

export const createCorporateClient = async (data: CorporateClientDto) => {
  const response = await axiosInstance.post("/corporate-clients", data);
  return response.data;
};

export const getCorporateClients = async (params: {
  page: number;
  limit: number;
  search?: string;
}) => {
  const response = await axiosInstance.get("/corporate-clients", { params });
  return response.data;
};

export const getCorporateClientById = async (id: number) => {
  const response = await axiosInstance.get(`/corporate-clients/${id}`);
  return response.data;
};

export const updateCorporateClient = async (
  id: number,
  data: CorporateClientDto,
) => {
  const response = await axiosInstance.put(`/corporate-clients/${id}`, data);
  return response.data;
};

export const deleteCorporateClient = async (id: number) => {
  await axiosInstance.delete(`/corporate-clients/${id}`);
};
