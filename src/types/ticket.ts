export type TicketStatus = "open" | "resolved" |"In progress";
export type TicketPriority = "low" |"high" |"medium";

export interface Ticket {
  id: string;
  title: string;
  description: string;
  customer: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
}