import { initialTickets } from "./data/tickets";
import TicketList from "./components/TicketList";

function App() {
  return (
    <main>
      <header>
        <h1>PulseDesk</h1>
        <p>Customer Support Triage Dashboard</p>
      </header>

      <TicketList tickets={initialTickets} />
    </main>
  );
}

export default App;