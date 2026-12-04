import { Tickets } from "../../../types/ticket/ticketTypes.js";

export interface ListUserTickets {
  success: boolean;
  data: { tickets: Tickets[] };
}

export interface GetTicketById {
  success: boolean;
  data: { ticket: Tickets };
}
