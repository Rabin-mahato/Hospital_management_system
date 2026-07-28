import { useEffect, useState } from "react";
import api from "../services/api";
import BackButton from "../components/BackButton";

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProfile() {
            try {
                const response = await api.get("/auth/profile");
                setProfile(response.data);
            } catch (err) {
                setError("Unable to load profile information.");
            }
        }

        fetchProfile();
    }, []);

    return (
        <section className="page page-profile">
            <div className="page-header">
                <div>
                    <p className="eyebrow">Profile</p>
                    <h1>Your account</h1>
                    <p>Manage your hospital profile and view your role information.</p>
                </div>
                <BackButton to="/dashboard" label="Back to dashboard" />
            </div>

            {error && <p className="form-error">{error}</p>}
            {profile ? (
                <div className="card card-profile">
                    <div className="profile-row">
                        <strong>Name</strong>
                        <span>{profile.username}</span>
                    </div>
                    <div className="profile-row">
                        <strong>Email</strong>
                        <span>{profile.email}</span>
                    </div>
                    <div className="profile-row">
                        <strong>Role</strong>
                        <span>{profile.role}</span>
                    </div>
                </div>
            ) : (
                !error && <p>Loading profile...</p>
            )}
        </section>
    );
}
