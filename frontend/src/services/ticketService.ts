import api from "./api";
import type { Ticket } from "../data/tickets";

export const getTickets = async (): Promise<Ticket[]> => {
  const response = await api.get<Ticket[]>("/tickets");

  return response.data;
};

export interface CreateTicketData {
  customer: string;
  subject: string;
  priority: string;
  description: string;
}

export const createTicket = async (
  ticketData: CreateTicketData
): Promise<Ticket> => {
  const response = await api.post<Ticket>("/tickets", ticketData);

  return response.data;
};

export const assignTicket = async (
  ticketId: string,
  agent: string
): Promise<Ticket> => {
  const response = await api.patch<Ticket>(`/tickets/${ticketId}/agent`,
    {
      agent,
    }
  );

  return response.data;
};