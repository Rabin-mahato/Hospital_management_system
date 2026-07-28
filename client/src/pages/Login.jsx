import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        try {
            const response = await api.post("/auth/login", form);
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("role", response.data.role);
            localStorage.setItem("username", response.data.username);
            window.dispatchEvent(new Event("auth:changed"));
            const redirectPath = response.data.role === "admin" ? "/admin" : response.data.role === "doctor" ? "/doctor" : "/dashboard";
            navigate(redirectPath, { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || "Unable to login. Please check your credentials.");
        }
    };

    return (
        <section className="page page-auth">
            <div className="card auth-card">
                <div className="auth-card__hero">
                    <span className="auth-chip">Welcome back</span>
                    <h1>Hospital login</h1>
                </div>
                <form onSubmit={handleSubmit} className="form-grid">
                    <label>
                        Email
                        <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" />
                    </label>
                    <label>
                        Password
                        <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="Enter your password" />
                    </label>
                    {error && <p className="form-error">{error}</p>}
                    <button type="submit" className="button button-primary">Sign In</button>
                    <p className="form-note">Need an account? <Link to="/register">Create one</Link>.</p>
                </form>
            </div>
        </section>
    );
}
