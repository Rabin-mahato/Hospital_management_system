import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ isAuthenticated, role, username }) {

    const navigate = useNavigate();


    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("username");

        window.dispatchEvent(new Event("auth:changed"));

        navigate("/", { replace: true });

    };


    return (

        <header className="navbar">

            <div className="brand">

                <Link to="/dashboard">
                    Hospital Management
                </Link>

            </div>


            <nav className="nav-links">

                {isAuthenticated ? (

                    <>

                        <Link to="/dashboard">
                            Dashboard
                        </Link>


                        {role === "admin" ? (

                            <>

                                <Link to="/admin/doctors">
                                    Doctors
                                </Link>

                                <Link to="/admin/appointments">
                                    Appointments
                                </Link>

                                <Link to="/profile">
                                    Profile
                                </Link>

                            </>


                        ) : role === "doctor" ? (

                            <>

                                <Link to="/doctor">
                                    Schedule
                                </Link>

                                <Link to="/profile">
                                    Profile
                                </Link>

                            </>


                        ) : (

                            <>

                                <Link to="/doctors">
                                    Browse Doctors
                                </Link>


                                <Link to="/appointments">
                                    My Appointments
                                </Link>


                                <Link to="/profile">
                                    Profile
                                </Link>

                            </>

                        )}


                        <span className="nav-user">

                            {username
                                ? `Hi, ${username}`
                                : "Logged in"}

                        </span>


                        <button
                            className="button button-secondary"
                            onClick={handleLogout}
                        >

                            Logout

                        </button>


                    </>


                ) : (

                    <>

                        <Link to="/">
                            Login
                        </Link>


                        <Link to="/register">
                            Register
                        </Link>

                    </>

                )}

            </nav>

        </header>

    );

}