import { useEffect, useState } from "react";
import api from "../services/api";
import AppointmentCard from "../components/AppointmentCard";

export default function ManageAppointments() {

  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadAppointments();
  }, []);

  async function loadAppointments() {

    try {

      const res = await api.get("/appointments");

      setAppointments(res.data);

    } catch {

      setError("Unable to load appointments.");

    }

  }

  async function updateStatus(id, status) {

    setError("");
    setMessage("");

    try {

      await api.put(
        `/appointments/${id}/status`,
        {
          status
        }
      );

      setMessage("Appointment updated.");

      loadAppointments();

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to update appointment."
      );

    }

  }

  async function deleteAppointment(id) {

    if (!window.confirm("Delete this appointment?")) {
      return;
    }

    try {

      await api.delete(`/appointments/${id}`);

      setMessage("Appointment deleted.");

      loadAppointments();

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to delete appointment."
      );

    }

  }

  return (

    <section className="page page-list">

      <div className="page-header">

        <div>

          <p className="eyebrow">
            Admin
          </p>

          <h1>
            Manage Appointments
          </h1>

        </div>

      </div>

      {error &&
        <p className="form-error">
          {error}
        </p>
      }

      {message &&
        <p className="form-success">
          {message}
        </p>
      }

      <div className="grid cards-grid">

        {appointments.map((appointment) => (

          <AppointmentCard

            key={appointment.appointment_id}

            appointment={appointment}

            actionLabel="Approve"

            onAction={() =>
              updateStatus(
                appointment.appointment_id,
                "Approved"
              )
            }

            secondaryLabel="Reject"

            onSecondary={() =>
              updateStatus(
                appointment.appointment_id,
                "Rejected"
              )
            }

          />

        ))}

      </div>

      <br />

      <div className="grid cards-grid">

        {appointments.map((appointment) => (

          <button

            key={appointment.appointment_id}

            className="button button-danger"

            onClick={() =>
              deleteAppointment(
                appointment.appointment_id
              )
            }

          >

            Delete Appointment

          </button>

        ))}

      </div>

    </section>

  );

}