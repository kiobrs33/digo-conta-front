import type dayjs from "dayjs";

export interface CorporateClient {
  id: number;
  companyName: string;
  ruc: string;
  address: string;
  contactPerson: string;
  district: string;
  phone: string;
  planName: string;
  // installationDate: null | string;
  installationDate: dayjs.Dayjs | null;
  billingDay: number;
  notes: string;
}

export interface CorporateClientDto {
  companyName: string;
  ruc: string;
  address: string;
  contactPerson: string;
  district: string;
  phone: string;
  planName: string;
  installationDate: null | string;
  billingDay: number;
  notes: string;
}
