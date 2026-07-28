import { useEffect, useState } from "react";
import api from "../services/api";

const initialForm = {
  first_name: "",
  last_name: "",
  specialization: "",
  phone: "",
  department_id: ""
};

export default function ManageDoctors() {

  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState(initialForm);

  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");
  useEffect(() => {

    loadDoctors();
    loadDepartments();

  }, []);

  async function loadDoctors() {

    try {

      const res = await api.get("/doctors");

      setDoctors(res.data);

    } catch {

      setError("Unable to load doctors.");

    }

  }

  async function loadDepartments() {

    try {

      const res = await api.get("/departments");

      setDepartments(res.data);

    } catch {

      setError("Unable to load departments.");

    }

  }
  function handleChange(e) {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  }

  async function handleSubmit(e) {

    e.preventDefault();

    setError("");
    setMessage("");

    try {

      if (editingId) {

        await api.put(
          `/doctors/${editingId}`,
          form
        );

        setMessage("Doctor updated successfully.");

      } else {

        await api.post(
          "/doctors",
          form
        );

        setMessage("Doctor added successfully.");

      }

      setForm(initialForm);

      setEditingId(null);

      loadDoctors();

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to save doctor."
      );

    }

  }
  function handleEdit(doctor) {

    setEditingId(doctor.doctor_id);

    setForm({

      first_name: doctor.first_name,
      last_name: doctor.last_name,
      specialization: doctor.specialization,
      phone: doctor.phone || "",
      department_id: doctor.department_id

    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }

  async function handleDelete(id) {

    if (!window.confirm("Delete this doctor?")) {
      return;
    }

    try {

      await api.delete(`/doctors/${id}`);

      setMessage("Doctor deleted.");

      loadDoctors();

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to delete doctor."
      );

    }

  }
  return (

    <section className="page page-management">

      <div className="page-header">

        <div>

          <p className="eyebrow">
            Doctor Administration
          </p>

          <h1>
            Manage Doctors
          </h1>

          <p>
            Add, edit and delete doctors.
          </p>

        </div>

      </div>

      <div className="card card-form">

        <form
          onSubmit={handleSubmit}
          className="form-grid"
        >

          <label>

            First Name

            <input
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
              required
            />

          </label>

          <label>

            Last Name

            <input
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              required
            />

          </label>

          <label>

            Specialization

            <input
              name="specialization"
              value={form.specialization}
              onChange={handleChange}
              required
            />

          </label>

          <label>

            Department

            <select
              name="department_id"
              value={form.department_id}
              onChange={handleChange}
              required
            >

              <option value="">
                Select Department
              </option>

              {departments.map((department) => (

                <option
                  key={department.department_id}
                  value={department.department_id}
                >

                  {department.department_name}

                </option>

              ))}

            </select>

          </label>

          <label>

            Phone

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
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

          <div className="button-row">

            <button
              className="button button-primary"
              type="submit"
            >

              {editingId
                ? "Update Doctor"
                : "Add Doctor"}

            </button>

            {editingId && (

              <button
                type="button"
                className="button button-secondary"
                onClick={() => {

                  setEditingId(null);

                  setForm(initialForm);

                }}
              >

                Cancel

              </button>

            )}

          </div>

        </form>

      </div>

      <div className="grid cards-grid">

        {doctors.map((doctor) => (

          <div
            key={doctor.doctor_id}
            className="card doctor-card admin-card"
          >

            <h3>

              Dr. {doctor.first_name}
              {" "}
              {doctor.last_name}

            </h3>

            <p>

              {doctor.specialization}

            </p>

            <p>

              {doctor.department_name}

            </p>

            {doctor.phone && (

              <p>

                {doctor.phone}

              </p>

            )}

            <div className="action-row">

              <button
                className="button button-primary"
                onClick={() =>
                  handleEdit(doctor)
                }
              >

                Edit

              </button>

              <button
                className="button button-secondary"
                onClick={() =>
                  handleDelete(
                    doctor.doctor_id
                  )
                }
              >

                Delete

              </button>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}