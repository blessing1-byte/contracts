/*
ticket.created
ticket.updated
ticketStatus.updated       
ticket.resolved         //left for later
*/

export type TicketCreatedPayload = {
  ticket_id: string;
  created_by: string;
  subject: string;
  message: string;
};

export type TicketUpdatedPayload = {
  ticket_id: string;
  subject: string;
  message: string;
};

export type TicketStatusUpdatedPayload = {
  ticket_id: string;
  assigned_agent_id: string;
  created_by: string;
  subject: string;
  message: string;
};

export type TicketAssignedPayload = {
  ticket_id: string;
  assigned_agent_id: string;
  created_by: string;
  subject: string;
  message: string;
};
