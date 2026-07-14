import type dayjs from "dayjs";

  export interface CorporatePayment {
    id: number;
    clientId: number;
    paymentDate: dayjs.Dayjs | null;
    billingYear: number;
    billingMonth: number;
    monthlyFee: number;
    subtotal: number;
    rentAmount: number;
    discount: number;
    paymentMethod: string;
    operationNumber: string;
    totalPaid: number;
    receiptType: string;
    client: CorporatePaymentClient;
}

export interface CorporatePaymentClient {
  id: number;
  companyName: string;
  ruc: string;
  address: string;
  contactPerson: string;
  district: string;
  phone: string;
  planName: string;
  installationDate: string;
  billingDay: number;
  notes: string;
}

export interface CorporatePaymentDto {
  id: number;
  clientId: number;
  paymentDate: dayjs.Dayjs | null;
  billingYear: number;
  billingMonth: number;
  monthlyFee: number;
  subtotal: number;
  rentAmount: number;
  discount: number;
  paymentMethod: string;
  operationNumber: string;
  totalPaid: number;
  receiptType: string;
  client: CorporatePaymentClient;
}
