import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({ doctors: 0, appointments: 0 });
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");

  useEffect(() => {
    async function loadStats() {
      try {
        const [doctorsResponse, appointmentsResponse] = await Promise.all([
          api.get("/doctors"),
          api.get("/appointments"),
        ]);
        setStats({ doctors: doctorsResponse.data.length, appointments: appointmentsResponse.data.length });
      } catch (error) {
        console.error(error);
      }
    }

    loadStats();
  }, []);

  return (
    <section className="page page-dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h1>Hi {username || "there"},</h1>
          <p>Manage hospital appointments and doctors from one dashboard.</p>
        </div>
        <div className="stat-grid">
          <div className="stat-card">
            <p>Doctors</p>
            <strong>{stats.doctors}</strong>
          </div>
          <div className="stat-card">
            <p>Appointments</p>
            <strong>{stats.appointments}</strong>
          </div>
        </div>
      </div>

      <div className="grid cards-grid">
        {role === "admin" ? (
          <>
            <Link className="card card-action" to="/admin/doctors">
              <h2>Manage Doctors</h2>
              <p>Add, update, and remove doctors in the system.</p>
            </Link>
            <Link className="card card-action" to="/admin/appointments">
              <h2>Manage Appointments</h2>
              <p>Review and update appointment statuses.</p>
            </Link>
          </>
        ) : (
          <>
            <Link className="card card-action" to="/doctors">
              <h2>Browse Doctors</h2>
              <p>View available doctors by specialty and department.</p>
            </Link>
            <Link className="card card-action" to="/book">
              <h2>Book Appointment</h2>
              <p>Schedule your next visit with a doctor.</p>
            </Link>
            <Link className="card card-action" to="/appointments">
              <h2>My Appointments</h2>
              <p>See your booked appointments and statuses.</p>
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
