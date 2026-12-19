import type { Ticket } from "../types/ticket";

interface TicketCardProps {
  ticket: Ticket;
}

export default function TicketCard({ ticket }: TicketCardProps) {
  return (
    <article className="border rounded p-4">{ticket.id}
      <h3 className="font-bold text-lg">{ticket.title}</h3>
      <p className="text-gray-600">{ticket.description}</p>
      <p className="text-sm text-gray-500">Customer: {ticket.customer}</p>
      <p className="text-sm text-gray-500">Status: {ticket.status}</p>
      <p className="text-sm text-gray-500">Priority: {ticket.priority}</p>
    </article>
  );
}