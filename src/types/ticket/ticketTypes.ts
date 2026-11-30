export type TicketPriority = "LOW" | "MEDIUM" | "HIGH";
export type TicketStatus = "OPEN" | "IN PROGRESS" | "RESOLVED" | "CLOSED";
export type TicketCategories = "account" | "technical" | "payment" | "general";

export type Tickets = {
  id: string;
  subject: string;
  description: string;
  category: TicketCategories;
  priority: TicketPriority;
  status: TicketStatus;
  created_by: string;
  assigned_agent_id: string | null;
  assigned_at: Date | null;
  created_at: Date;
  updated_at: Date;
};
