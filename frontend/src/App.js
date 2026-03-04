import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";

function App() {
  return (
    <div className="container mt-4">
      <h2>Support Ticket System</h2>
      <TicketForm />
      <TicketList />
    </div>
  );
}

export default App;