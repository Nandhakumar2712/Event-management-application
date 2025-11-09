import React, { useState } from "react";
import API_BASE_URL from "../config";

function EventRegistration() {
  const [eventId, setEventId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please log in first.");
      return;
    }

    const res = await fetch(`${API_BASE_URL}/api/registrations/${eventId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (res.ok) {
      alert("Event registration successful!");
      setEventId("");
    } else {
      alert(data.message || "Registration failed.");
    }
  };

  return (
    <div>
      <h2>Register for an Event</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Event ID"
          value={eventId}
          onChange={(e) => setEventId(e.target.value)}
          required
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default EventRegistration;
