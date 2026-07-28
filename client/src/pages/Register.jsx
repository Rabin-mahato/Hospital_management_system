import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function Register() {
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        try {
            await api.post("/auth/register", form);
            setSuccess("Registration successful. You can now log in.");
            setForm({ username: "", email: "", password: "" });
            setTimeout(() => navigate("/"), 1000);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to register. Please try again.");
        }
    };

    return (
        <section className="page page-auth">
            <div className="card auth-card">
                <div className="auth-card__hero">
                    <span className="auth-chip">Create your account</span>
                    <h1>Register for access</h1>
                    <p>Join the hospital management portal to book appointments, manage schedules, and stay connected.</p>
                </div>
                <form onSubmit={handleSubmit} className="form-grid">
                    <label>
                        Name
                        <input type="text" name="username" value={form.username} onChange={handleChange} required placeholder="Your full name" />
                    </label>
                    <label>
                        Email
                        <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" />
                    </label>
                    <label>
                        Password
                        <input type="password" name="password" value={form.password} onChange={handleChange} required minLength={6} placeholder="Create a secure password" />
                    </label>
                    {error && <p className="form-error">{error}</p>}
                    {success && <p className="form-success">{success}</p>}
                    <button type="submit" className="button button-primary">Create Account</button>
                    <p className="form-note">Already registered? <Link to="/">Login</Link>.</p>
                </form>
            </div>
        </section>
    );
}
