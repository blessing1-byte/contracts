import { Tickets } from "../../../types/ticket/ticketTypes.js";

export interface CreateTicketResponse {
  success: boolean;
  data: { ticket: Tickets };
}
