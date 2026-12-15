export { RegisterUserRequest } from "./api/auth/request/register.js";
export { LoginRequest } from "./api/auth/request/login.js";
export { UpdatePasswordRequest } from "./api/auth/request/update.password.js";
export { UpdateUserRequest } from "./api/auth/request/update.user.js";

//generic user response
export { PublicUser } from "./api/auth/user.js";
export { RegisterUserResponse } from "./api/auth/response/register.response.js";
export { LoginResponse } from "./api/auth/response/login.response.js";
export { GetCurrentUserResponse } from "./api/auth/response/getUser.response.js";
export { UpdateUserResponse } from "./api/auth/response/updateUser.response.js";
//auth events
export { UserCreatedEvent } from "./events/auth/user.created.js";
export { UpdateUserEvent } from "./events/auth/user.updated.js";
export { UpdateUserPasswordEvent } from "./events/auth/user.password.updated.js";
export { AgentCreatedEvent } from "./events/auth/agent.created.js";

//types
export { UserRole } from "./types/auth/userRoles.js";

//outbox event type
export { Events } from "./types/events_outbox/event_type.js";
export { TOPICS } from "./events/kafkaTopics.js";

//product service
export { CreateProductRequest } from "./api/products/request/create.product.js";
export { CreateProductResponse } from "./api/products/response/createProduct.response.js";
export { ProductCreatedEvent } from "./events/products/productEvents.js";
export { ProductCreatedPayload } from "./events/products/productEventsPayload.js";
export {
  Product,
  ProductDimensions,
  ProductImage,
  ProductStatus,
} from "./types/products/Product.js";

//ticket service
//ticket types
export { TicketCategories } from "./types/ticket/ticketTypes.js";

export { TicketPriority } from "./types/ticket/ticketTypes.js";

export { TicketStatus } from "./types/ticket/ticketTypes.js";

export { Tickets } from "./types/ticket/ticketTypes.js";

//ticket requests

export { CreateTicket } from "./api/ticket/request/create.ticket.js";

export { UpdateTicket } from "./api/ticket/request/update.ticket.js";

export { AssignAgent } from "./api/ticket/request/assign.agent.js";

export { UpdateTicketStatus } from "./api/ticket/request/update.ticket.status.js";

export { ReassignAgentRequest } from "./api/ticket/request/reassignAgent.js";

//ticket response
export { CreateTicketResponse } from "./api/ticket/response/createTicket.response.js";

export { UpdateTicketResponse } from "./api/ticket/response/updateTicket.response.js";

export { AssignAgentResponse } from "./api/ticket/response/assignAgent.response.js";

export { ReassignAgentResponse } from "./api/ticket/response/reassignAgent.response.js";

//ticket events
export { TicketCreatedEvent } from "./events/tickets/ticketEvents.js";
export { TicketAssignedEvent } from "./events/tickets/ticketEvents.js";
export { TicketStatusUpdatedEvent } from "./events/tickets/ticketEvents.js";
export { TicketUpdatedEvent } from "./events/tickets/ticketEvents.js";

//ticket id param
export { TicketParams } from "./api/ticket/request/ticketParams.js";
export { ListUserTickets } from "./api/ticket/response/listUserTicket.js";
export { GetTicketById } from "./api/ticket/response/listUserTicket.js";

export * as productDetails from "./types/products/Product.js";
export * as repositoryInput from "./types/products/repository.input.js";
