import { axiosInstance } from "../../../api/axiosInstance";
import type { CorporatePaymentDto } from "../types/corporatePaymentType";

export const createCorporatePayment = async (data: CorporatePaymentDto) => {
  const response = await axiosInstance.post("/corporate-payments", data);
  return response.data;
};

export const getCorporatePayments = async (params: {
  page: number;
  limit: number;
  search?: string;
}) => {
  const response = await axiosInstance.get("/corporate-payments", { params });
  return response.data;
};

export const getCorporatePaymentById = async (id: number) => {
  const response = await axiosInstance.get(`/corporate-payments/${id}`);
  return response.data;
};

export const updateCorporatePayment = async (
  id: number,
  data: CorporatePaymentDto,
) => {
  const response = await axiosInstance.put(`/corporate-payments/${id}`, data);
  return response.data;
};

export const deleteCorporatePayment = async (id: number) => {
  await axiosInstance.delete(`/corporate-payments/${id}`);
};
