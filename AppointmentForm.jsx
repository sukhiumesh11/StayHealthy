import React, { useState } from "react";

function AppointmentForm({ doctorName, doctorSpecialty, onBookAppointment }) {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phoneNumber.trim() || !date || !time) return;

    const appointment = {
      doctorName,
      doctorSpecialty,
      name: name.trim(),
      phoneNumber: phoneNumber.trim(),
      date,
      time,
    };

    if (onBookAppointment) {
      onBookAppointment(appointment);
    }
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="appointment-form">
      <h3>
        Book Appointment{doctorName ? ` — ${doctorName}` : ""}
      </h3>
      {doctorSpecialty && <p className="specialty">{doctorSpecialty}</p>}

      <label htmlFor="appt-name">Name</label>
      <input
        id="appt-name"
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label htmlFor="appt-phone">Phone Number</label>
      <input
        id="appt-phone"
        type="tel"
        placeholder="Enter your phone number"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
        required
      />

      <label htmlFor="appt-date">Date</label>
      <input
        id="appt-date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <label htmlFor="appt-time">Time</label>
      <input
        id="appt-time"
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        required
      />

      <button type="submit">Book Appointment</button>

      {submitted && (
        <p className="confirmation">
          Appointment confirmed for {name} on {date} at {time}.
        </p>
      )}
    </form>
  );
}

export default AppointmentForm;
