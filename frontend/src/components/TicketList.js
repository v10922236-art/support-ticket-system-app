import { useEffect, useState } from "react";
import axios from "axios";

function TicketList() {

  const [tickets, setTickets] = useState([]);
  const [responses, setResponses] = useState({});
  const [replyText, setReplyText] = useState({});

  const fetchTickets = async () => {
    const res = await axios.get("http://localhost:5000/api/tickets");
    setTickets(res.data);
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const updateStatus = async (id, newStatus) => {
    await axios.put(
      `http://localhost:5000/api/tickets/${id}/status`,
      { status: newStatus }
    );
    fetchTickets();
  };

  const fetchResponses = async (ticketId) => {
    const res = await axios.get(
      `http://localhost:5000/api/responses/${ticketId}`
    );

    setResponses(prev => ({
      ...prev,
      [ticketId]: res.data
    }));
  };

  const submitResponse = async (ticketId) => {
    await axios.post("http://localhost:5000/api/responses", {
      ticketId,
      message: replyText[ticketId]
    });

    setReplyText(prev => ({
      ...prev,
      [ticketId]: ""
    }));

    fetchResponses(ticketId);
  };

  return (
    <div className="mt-4">
      <h4>All Tickets</h4>

      {tickets.map(ticket => (
        <div key={ticket._id} className="card p-3 mb-3">

          <h5>{ticket.title}</h5>
          <p>{ticket.description}</p>

          <p><b>Status:</b> {ticket.status}</p>

          <select
            className="form-select mb-2"
            value={ticket.status}
            onChange={(e) =>
              updateStatus(ticket._id, e.target.value)
            }
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>

          <textarea
            className="form-control mb-2"
            placeholder="Write response..."
            value={replyText[ticket._id] || ""}
            onChange={(e) =>
              setReplyText({
                ...replyText,
                [ticket._id]: e.target.value
              })
            }
          />

          <button
            className="btn btn-success mb-2"
            onClick={() => submitResponse(ticket._id)}
          >
            Reply
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => fetchResponses(ticket._id)}
          >
            View Responses
          </button>

          {responses[ticket._id] &&
            responses[ticket._id].map(r => (
              <div key={r._id} className="border p-2 mt-2">
                {r.message}
              </div>
          ))}

        </div>
      ))}

    </div>
  );
}

export default TicketList;