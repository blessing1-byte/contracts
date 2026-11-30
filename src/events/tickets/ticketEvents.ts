import { EventEnvelope } from "../common/eventEnvelope.js";
import { EventHeaders } from "../common/eventHeaders.js";
import {
  TicketAssignedPayload,
  TicketCreatedPayload,
  TicketStatusUpdatedPayload,
} from "./ticketEventsPayload.js";

/*
ticket.created
ticket.updated
ticketStatus.updated       //agent & admin only
ticket.assigned
ticket.resolved
*/
export interface TicketCreatedEvent {
  headers: EventHeaders;
  message: EventEnvelope<TicketCreatedPayload>;
}

export interface TicketUpdatedEvent {
  headers: EventHeaders;
  message: EventEnvelope<TicketUpdatedEvent>;
}

export interface TicketStatusUpdatedEvent {
  headers: EventHeaders;
  message: EventEnvelope<TicketStatusUpdatedPayload>;
}

export interface TicketAssignedEvent {
  headers: EventHeaders;
  message: EventEnvelope<TicketAssignedPayload>;
}
