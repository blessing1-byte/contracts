import { EventEnvelope } from "../common/eventEnvelope.js";
import { EventHeaders } from "../common/eventHeaders.js";
import { ProductCreatedPayload } from "./productEventsPayload.js";

export interface ProductCreatedEvent {
  headers: EventHeaders;
  message: EventEnvelope<ProductCreatedPayload>;
}
