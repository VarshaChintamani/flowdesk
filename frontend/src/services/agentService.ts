import api from "./api";

export interface Agent {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  assignedTickets: number;
  openTickets: number;
  resolvedTickets: number;
}

export const getAgents = async (): Promise<Agent[]> => {
  const response = await api.get<Agent[]>("/agents");

  return response.data;
};

export const getAgent = async (
  id: string
): Promise<Agent> => {
  const response = await api.get<Agent>(`/agents/${id}`);

  return response.data;
};