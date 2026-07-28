export default function AppointmentCard({
    appointment,
    actionLabel,
    onAction,
    secondaryLabel,
    onSecondary
}) {

    const doctorName =
        `Dr. ${appointment.doctor_first_name || ""} ${appointment.doctor_last_name || ""}`;

    const status =
        appointment.status || "Pending";

    const statusClass =
        status.toLowerCase();

    return (

        <article className="card appointment-card">

            <div className="card-row">

                <div>

                    <h3>{doctorName}</h3>

                    <p className="muted-text">
                        {appointment.specialization}
                    </p>

                    {appointment.department_name && (

                        <p>

                            <strong>Department:</strong>{" "}
                            {appointment.department_name}

                        </p>

                    )}

                    <p>

                        <strong>Date:</strong>{" "}
                        {appointment.appointment_date}

                    </p>

                    <p>

                        <strong>Time:</strong>{" "}
                        {appointment.appointment_time}

                    </p>

                    <p>

                        <strong>Reason:</strong>{" "}
                        {appointment.reason}

                    </p>

                    {appointment.patient_first_name && (

                        <p>

                            <strong>Patient:</strong>{" "}
                            {appointment.patient_first_name}
                            {" "}
                            {appointment.patient_last_name}

                        </p>

                    )}

                </div>

                <span
                    className={`status-pill status-${statusClass}`}
                >
                    {status}
                </span>

            </div>

            {(actionLabel || secondaryLabel) && (

                <div className="action-row">

                    {actionLabel && onAction && (

                        <button
                            className="button button-primary"
                            onClick={() =>
                                onAction(appointment)
                            }
                        >
                            {actionLabel}
                        </button>

                    )}

                    {secondaryLabel && onSecondary && (

                        <button
                            className="button button-secondary"
                            onClick={() =>
                                onSecondary(appointment)
                            }
                        >
                            {secondaryLabel}
                        </button>

                    )}

                </div>

            )}

        </article>

    );

}