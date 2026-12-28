import React, { useState } from "react";
import AppointmentForm from "./AppointmentForm";

function DoctorCard({
  id,
  name,
  speciality,
  experience,
  ratings,
  onCancelAppointment,
}) {
  const [showModal, setShowModal] = useState(false);
  const [appointment, setAppointment] = useState(null);

  const handleBook = (bookingDetails) => {
    const record = {
      doctorId: id,
      doctorName: name,
      speciality,
      ...bookingDetails,
    };
    setAppointment(record);
    setShowModal(false);
  };

  const handleCancelAppointment = () => {
    const cancelled = appointment;
    setAppointment(null);
    if (onCancelAppointment) {
      onCancelAppointment(cancelled);
    }
  };

  return (
    <div className="doctor-card">
      <div className="doctor-card-details">
        <h3>{name}</h3>
        <p className="speciality">{speciality}</p>
        {experience && <p className="experience">{experience} years experience</p>}
        {ratings && <p className="ratings">Rating: {ratings}</p>}
      </div>

      <div className="doctor-card-actions">
        {appointment ? (
          <div className="booked-appointment">
            <p className="appointment-summary">
              Booked for {appointment.name} on {appointment.date} at{" "}
              {appointment.time}
            </p>
            <button
              type="button"
              className="cancel-appointment-btn"
              onClick={handleCancelAppointment}
            >
              Cancel Appointment
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="book-appointment-btn"
            onClick={() => setShowModal(true)}
          >
            Book Appointment
          </button>
        )}
      </div>

      {showModal && !appointment && (
        <div className="appointment-modal">
          <AppointmentForm
            doctorName={name}
            doctorSpecialty={speciality}
            onBookAppointment={handleBook}
          />
          <button type="button" onClick={() => setShowModal(false)}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default DoctorCard;
