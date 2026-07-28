import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ doctors: 0, appointments: 0 });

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
          <p className="eyebrow">Admin panel</p>
          <h1>Hospital Management</h1>
          <p>Review doctor profiles and control appointment workflows.</p>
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
        <Link className="card card-action" to="/admin/doctors">
          <h2>Manage Doctors</h2>
          <p>Add doctors, update profiles, or remove inactive staff.</p>
        </Link>
        <Link className="card card-action" to="/admin/appointments">
          <h2>Manage Appointments</h2>
          <p>Approve, confirm, or cancel patient bookings.</p>
        </Link>
      </div>
    </section>
  );
}
