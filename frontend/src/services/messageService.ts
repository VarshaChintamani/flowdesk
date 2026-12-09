import api from "./api";

export interface Message {
  id: string;
  ticketId: string;
  sender: string;
  senderType: "customer" | "agent";
  message: string;
  createdAt: string;
}

export const getMessages = async (
  ticketId: string
): Promise<Message[]> => {
  const response = await api.get<Message[]>(
    `/tickets/${ticketId}/messages`
  );

  return response.data;
};

export const sendMessage = async (
  ticketId: string,
  message: string
): Promise<Message> => {
  const response = await api.post<Message>(
    `/tickets/${ticketId}/messages`,
    {
      sender: "Alex Johnson",
      senderType: "agent",
      message,
    }
  );

  return response.data;
};