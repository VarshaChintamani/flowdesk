import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { tickets as initialTickets } from "../data/tickets";
import type { Ticket } from "../data/tickets";

interface TicketState {
  tickets: Ticket[];
}

const initialState: TicketState = {
  tickets: initialTickets,
};

const ticketSlice = createSlice({
  name: "tickets",
  initialState,

  reducers: {
    setTickets: (
      state,
      action: PayloadAction<Ticket[]>
    ) => {
      state.tickets = action.payload;
    },

    addTicket: (
      state,
      action: PayloadAction<Ticket>
    ) => {
      state.tickets.unshift(action.payload);
    },

    updateTicket: (
      state,
      action: PayloadAction<Ticket>
    ) => {
      const index = state.tickets.findIndex(
        (ticket) =>
          ticket.id === action.payload.id
      );

      if (index !== -1) {
        state.tickets[index] = action.payload;
      }
    },
  },
});

export const {
  setTickets,
  addTicket,
  updateTicket,
} = ticketSlice.actions;

export default ticketSlice.reducer;