import { useState } from "react";
import axios from "axios";

function TicketForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/tickets", {
      title,
      description
    });

    setTitle("");
    setDescription("");

    window.location.reload();
  };

  return (
    <form onSubmit={submitHandler}>
      <div className="mb-3">
        <input
          className="form-control"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <textarea
          className="form-control"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <button className="btn btn-primary">Submit</button>
    </form>
  );
}

export default TicketForm;