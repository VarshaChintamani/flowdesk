import api from "./api";

export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  status: string;
  tickets: number;
  openTickets: number;
  joinedAt: string;
}

export const getCustomers = async (): Promise<Customer[]> => {
  const response = await api.get<Customer[]>("/customers");

  return response.data;
};

export const getCustomer = async (
  id: string
): Promise<Customer> => {
  const response = await api.get<Customer>(`/customers/${id}`);

  return response.data;
};