import { useState } from "react";
import api from "../services/api";

export default function DoctorCard({ doctor }) {

    const [form, setForm] = useState({
        appointment_date: "",
        appointment_time: "",
        reason: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    function handleChange(e) {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    }


    async function handleBooking(e) {

        e.preventDefault();

        setError("");
        setMessage("");

        if (
            !form.appointment_date ||
            !form.appointment_time ||
            !form.reason
        ) {

            setError("Please fill all appointment fields.");
            return;

        }


        try {

            await api.post("/appointments", {

                doctor_id: doctor.doctor_id,

                appointment_date:
                    form.appointment_date,

                appointment_time:
                    form.appointment_time,

                reason:
                    form.reason

            });


            setMessage(
                "Appointment booked successfully."
            );


            setForm({

                appointment_date: "",
                appointment_time: "",
                reason: ""

            });


        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to book appointment."
            );

        }

    }


    const initials =
        `${doctor.first_name?.[0] || ""}${doctor.last_name?.[0] || ""}`;


    return (

        <article className="card doctor-card">

            <div className="card-row">

                <div className="card-avatar">
                    {initials}
                </div>

                <div>

                    <h3>
                        Dr. {doctor.first_name} {doctor.last_name}
                    </h3>

                    <p className="muted-text">
                        {doctor.specialization}
                    </p>

                </div>

            </div>


            <p>
                <strong>Department:</strong>{" "}
                {doctor.department_name}
            </p>


            {doctor.phone && (

                <p>
                    <strong>Phone:</strong>{" "}
                    {doctor.phone}
                </p>

            )}



            <form
                onSubmit={handleBooking}
                className="form-grid"
            >

                <label>

                    Appointment Date

                    <input

                        type="date"

                        name="appointment_date"

                        value={form.appointment_date}

                        onChange={handleChange}

                        required

                    />

                </label>


                <label>

                    Appointment Time

                    <input

                        type="time"

                        name="appointment_time"

                        value={form.appointment_time}

                        onChange={handleChange}

                        required

                    />

                </label>


                <label>

                    Reason

                    <textarea

                        name="reason"

                        value={form.reason}

                        onChange={handleChange}

                        placeholder="Reason for visit"

                        rows="3"

                        required

                    />

                </label>


                {error && (

                    <p className="form-error">
                        {error}
                    </p>

                )}


                {message && (

                    <p className="form-success">
                        {message}
                    </p>

                )}


                <button
                    type="submit"
                    className="button button-primary"
                >

                    Book Appointment

                </button>


            </form>


        </article>

    );

}