import type dayjs from "dayjs";

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  documentNumber: string;
  salaryAccount: string;
  hireDate: dayjs.Dayjs | null;
  acceptsPlan: boolean;
  baseSalary: number;
  payDay: string;
  declaredSalary: number;
  pensionSystem: string;
  healthInsurance: number;
}

export interface EmployeeDto {
  firstName: string;
  lastName: string;
  documentNumber: string;
  salaryAccount: string;
  hireDate: dayjs.Dayjs | null;
  acceptsPlan: boolean;
  baseSalary: number;
  payDay: string;
  declaredSalary: number;
  pensionSystem: string;
  healthInsurance: number;
}
