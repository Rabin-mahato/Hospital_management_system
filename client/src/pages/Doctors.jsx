import { useEffect, useState } from "react";
import api from "../services/api";
import BackButton from "../components/BackButton";
import DoctorCard from "../components/DoctorCard";

export default function Doctors() {

    const [doctors, setDoctors] = useState([]);

    const [error, setError] = useState("");


    useEffect(() => {

        loadDoctors();

    }, []);


    async function loadDoctors() {

        try {

            const response = await api.get("/doctors");

            setDoctors(response.data);

        } catch (err) {

            setError(
                "Unable to load doctors at this time."
            );

        }

    }


    return (

        <section className="page page-list">

            <div className="page-header">

                <div>

                    <p className="eyebrow">
                        Doctors
                    </p>


                    <h1>
                        Available Doctors
                    </h1>


                    <p>
                        Select a doctor and book your appointment.
                    </p>


                </div>


                <BackButton
                    to="/dashboard"
                    label="Back to dashboard"
                />


            </div>



            {error && (

                <p className="form-error">
                    {error}
                </p>

            )}



            <div className="grid cards-grid">

                {doctors.length === 0 ? (

                    <p>
                        No doctors available.
                    </p>

                ) : (

                    doctors.map((doctor) => (

                        <DoctorCard

                            key={doctor.doctor_id}

                            doctor={doctor}

                        />

                    ))

                )}

            </div>


        </section>

    );

}