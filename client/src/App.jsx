import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Doctors from "./pages/Doctors";
import MyAppointments from "./pages/MyAppointments";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import ManageDoctors from "./pages/ManageDoctors";
import ManageAppointments from "./pages/ManageAppointments";
import "./App.css";

const getToken = () => localStorage.getItem("token");
const getRole = () => localStorage.getItem("role");
const getUsername = () => localStorage.getItem("username");

function ProtectedRoute({ children, isAuthenticated }) {
  return isAuthenticated ? children : <Navigate to="/" replace />;
}

function RoleRoute({ children, allowedRoles, role }) {
  return allowedRoles.includes(role) ? children : <Navigate to="/dashboard" replace />;
}

function getRedirectPath(role) {
  if (role === "admin") {
    return "/admin";
  }

  return "/dashboard";
}

export default function App() {
  const [auth, setAuth] = useState(() => ({
    token: getToken(),
    role: getRole(),
    username: getUsername(),
  }));

  useEffect(() => {
    const syncAuth = () => {
      setAuth({
        token: getToken(),
        role: getRole(),
        username: getUsername(),
      });
    };

    window.addEventListener("auth:changed", syncAuth);
    window.addEventListener("storage", syncAuth);

    return () => {
      window.removeEventListener("auth:changed", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  const token = auth.token;
  const role = auth.role;
  const username = auth.username;

  return (
    <BrowserRouter>
      <Navbar isAuthenticated={Boolean(token)} role={role} username={username} />
      <main className="app-shell">
        <Routes>
          <Route path="/" element={token ? <Navigate to={getRedirectPath(role)} replace /> : <Login />} />
          <Route path="/register" element={token ? <Navigate to={getRedirectPath(role)} replace /> : <Register />} />
          <Route path="/dashboard" element={<ProtectedRoute isAuthenticated={Boolean(token)}><Dashboard /></ProtectedRoute>} />
          <Route path="/doctors" element={<ProtectedRoute isAuthenticated={Boolean(token)}><Doctors /></ProtectedRoute>} />
          <Route path="/appointments" element={<ProtectedRoute isAuthenticated={Boolean(token)}><MyAppointments /></ProtectedRoute>} />

          <Route path="/profile" element={<ProtectedRoute isAuthenticated={Boolean(token)}><Profile /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute isAuthenticated={Boolean(token)}><RoleRoute allowedRoles={["admin"]} role={role}><AdminDashboard /></RoleRoute></ProtectedRoute>} />
          <Route path="/admin/doctors" element={<ProtectedRoute isAuthenticated={Boolean(token)}><RoleRoute allowedRoles={["admin"]} role={role}><ManageDoctors /></RoleRoute></ProtectedRoute>} />
          <Route path="/admin/appointments" element={<ProtectedRoute isAuthenticated={Boolean(token)}><RoleRoute allowedRoles={["admin"]} role={role}><ManageAppointments /></RoleRoute></ProtectedRoute>} />
          <Route path="*" element={<Navigate to={token ? getRedirectPath(role) : "/"} replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
