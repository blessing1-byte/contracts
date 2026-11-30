import {
  TicketCategories,
  TicketPriority,
} from "../../../types/ticket/ticketTypes.js";

export interface UpdateTicket {
  subject: string;
  description: string;
  category: TicketCategories;
  priority: TicketPriority;
  ticketId: string;
}
