
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        window.location.reload();
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">CareerConnect</Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/jobs">Find Jobs</Link>
                <Link to="/post-job">Post a Job</Link>

                {token ? (
                    <>
                        <span>Hi, {user?.name}</span>
                        <button
                          type="button"
                          className="logout-link"
                          onClick={handleLogout}
                        >
                         Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
