import React, { useState } from "react";

function AppointmentFormIC({ doctorName, doctorSpecialty, onBookAppointment }) {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phoneNumber.trim()) return;

    if (onBookAppointment) {
      onBookAppointment({ name: name.trim(), phoneNumber: phoneNumber.trim() });
    }
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="appointment-form-ic">
      <h3>
        Instant Consultation{doctorName ? ` — ${doctorName}` : ""}
      </h3>
      {doctorSpecialty && <p className="specialty">{doctorSpecialty}</p>}

      <label htmlFor="ic-name">Name</label>
      <input
        id="ic-name"
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label htmlFor="ic-phone">Phone Number</label>
      <input
        id="ic-phone"
        type="tel"
        placeholder="Enter your phone number"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
        required
      />

      <button type="submit">Book Now</button>

      {submitted && (
        <p className="confirmation">
          Appointment requested for {name} ({phoneNumber}).
        </p>
      )}
    </form>
  );
}

export default AppointmentFormIC;
