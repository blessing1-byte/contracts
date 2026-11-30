import { TicketStatus } from "../../../types/ticket/ticketTypes.js";

export interface UpdateTicketStatus {
  status: TicketStatus;
  id: string;
}
