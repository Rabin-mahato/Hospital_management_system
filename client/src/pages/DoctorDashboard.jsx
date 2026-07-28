import { useEffect, useState } from "react";
import api from "../services/api";
import AppointmentCard from "../components/AppointmentCard";
import BackButton from "../components/BackButton";

export default function DoctorDashboard() {
    const [appointments, setAppointments] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadAppointments() {
            try {
                const response = await api.get("/appointments");
                setAppointments(response.data);
            } catch (err) {
                setError("Unable to load doctor appointments.");
            }
        }

        loadAppointments();
    }, []);

    return (
        <section className="page page-dashboard">
            <div className="page-header">
                <div>
                    <p className="eyebrow">Doctor portal</p>
                    <h1>Today's appointments</h1>
                    <p>Review your schedule and patient consultation requests.</p>
                </div>
                <BackButton label="Go back" />
            </div>

            {error && <p className="form-error">{error}</p>}
            <div className="grid cards-grid">
                {appointments.length === 0 ? (
                    <div className="card">
                        <p>No appointments found for your account.</p>
                    </div>
                ) : (
                    appointments.map((appointment) => (
                        <AppointmentCard key={appointment.appointment_id} appointment={appointment} />
                    ))
                )}
            </div>
        </section>
    );
}
