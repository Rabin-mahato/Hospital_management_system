import { useNavigate } from "react-router-dom";

export default function BackButton({ to, label = "Back" }) {
    const navigate = useNavigate();

    return (
        <button type="button" className="button button-back" onClick={() => (to ? navigate(to) : navigate(-1))}>
            {label}
        </button>
    );
}
