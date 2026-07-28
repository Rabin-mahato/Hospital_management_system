import { useEffect, useState } from "react";
import api from "../services/api";
import AppointmentCard from "../components/AppointmentCard";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAppointments() {
      try {
        const response = await api.get("/appointments");
        setAppointments(response.data);
      } catch (err) {
        setError("Unable to load appointments.");
      }
    }

    loadAppointments();
  }, []);

  return (
    <section className="page page-list">
      <div className="page-header">
        <div>
          <p className="eyebrow">My appointments</p>
          <h1>Upcoming visits</h1>
          <p>Track the status of your upcoming and past appointments.</p>
        </div>
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="grid cards-grid">
        {appointments.length === 0 ? (
          <p>No appointments found. Book a new appointment from the doctors page.</p>
        ) : (
          appointments.map((appointment) => (
            <AppointmentCard key={appointment.appointment_id} appointment={appointment} />
          ))
        )}
      </div>
    </section>
  );
}
