contracts/
└── src/
├── types/
│ ├── user.ts
│ └── user-role.ts
│
├── events/
│ └── auth/
│ ├── user-created.ts
│ ├── user-updated.ts
│ └── user-password-updated.ts
│
├── api/
│ └── auth/
│ ├── register.ts
│ ├── login.ts
│ └── user.ts
│
└── index.ts

for auth contracts, we worked with the schema per service(input from client) to get the request interfaces and we worked with the service controller(output to client) to get the response interface.

under tickets contract in api, you should create contracts for how the request and response should look like
further more,

you need to create the request: gotten from the repository and validation schema :

type: Priority,status, Ticket Categories, Ticket object (done)

create ticket,assign agent, update ticket, update ticket status.

arrange the event look
ticket.created
ticket.updated
ticketStatus.updated //agent & admin only
ticket.assigned
ticket.resolved
