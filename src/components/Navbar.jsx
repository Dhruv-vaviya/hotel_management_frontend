import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const linkClass = ({ isActive }) =>
        `px-3 py-2 rounded ${
            isActive
                ? "text-blue-600 font-semibold"
                : "text-gray-600 hover:text-black"
        }`;

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="bg-white shadow sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">

                {/* LOGO */}
                <h1
                    onClick={() => navigate("/")}
                    className="text-xl font-bold cursor-pointer"
                >
                    <span className="text-blue-600">Lanka</span>Stay.
                </h1>

                {/* DESKTOP MENU */}
                <div className="hidden md:flex items-center gap-4">

                    <NavLink to="/" className={linkClass}>Home</NavLink>
                    <NavLink to="/hotels" className={linkClass}>Hotels</NavLink>
                    <NavLink to="/my-bookings" className={linkClass}>My Bookings</NavLink>

                    {!user ? (
                        <>
                            <NavLink to="/login" className={linkClass}>Login</NavLink>
                            <NavLink to="/register" className={linkClass}>Register</NavLink>
                        </>
                    ) : (
                        <>
                            <span className="text-sm text-gray-500">
                                Hi, {user.name}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="bg-red-500 text-white px-3 py-1 rounded"
                            >
                                Logout
                            </button>
                        </>
                    )}

                </div>

                {/* MOBILE MENU BUTTON */}
                <button
                    className="md:hidden"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </button>
            </div>

            {/* MOBILE MENU */}
            {open && (
                <div className="md:hidden flex flex-col items-center px-4 py-2 bg-white shadow">

                    <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>Home</NavLink>
                    <NavLink to="/hotels" className={linkClass} onClick={() => setOpen(false)}>Hotels</NavLink>
                    <NavLink to="/my-bookings" className={linkClass} onClick={() => setOpen(false)}>My Bookings</NavLink>

                    {!user ? (
                        <>
                            <NavLink to="/login" onClick={() => setOpen(false)}>Login</NavLink>
                            <NavLink to="/register" onClick={() => setOpen(false)}>Register</NavLink>
                        </>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="text-red-500"
                        >
                            Logout
                        </button>
                    )}

                </div>
            )}
        </nav>
    );
}