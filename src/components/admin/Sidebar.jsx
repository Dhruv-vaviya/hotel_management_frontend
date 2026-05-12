import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 rounded-lg transition ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-200"
        }`;

    return (
        <>
            {/* 🔥 MOBILE TOP BAR */}
            <div className="md:hidden flex items-center justify-between p-4 bg-white shadow">
                <h1 className="font-bold text-blue-600">Admin</h1>
                <button onClick={() => setMobileOpen(true)}>
                    <Menu />
                </button>
            </div>

            {/* 🔥 OVERLAY (MOBILE) */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 md:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* 🔥 SIDEBAR */}
            <div
                className={`
                fixed md:static z-50 top-0 left-0 h-full bg-white shadow transition-all
                ${collapsed ? "w-20" : "w-64"}
                ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
            `}
            >
                {/* HEADER */}
                <div className="flex items-center justify-between p-4 border-b">
                    {!collapsed && (
                        <h1 className="font-bold text-blue-600">Admin Panel</h1>
                    )}

                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="hidden md:block"
                    >
                        ☰
                    </button>
                </div>

                {/* MENU */}
                <nav className="p-4 space-y-2">

                    <NavLink to="/admin" end className={linkClass}>
                        <span>📊</span>
                        {!collapsed && <span>Dashboard</span>}
                    </NavLink>

                    <NavLink to="/admin/rooms" className={linkClass}>
                        <span>🏨</span>
                        {!collapsed && <span>Rooms</span>}
                    </NavLink>

                    <NavLink to="/admin/add-hotel" className={linkClass}>
                        <span>➕</span>
                        {!collapsed && <span>Add Hotel</span>}
                    </NavLink>

                    <NavLink to="/admin/bookings" className={linkClass}>
                        <span>📅</span>
                        {!collapsed && <span>Bookings</span>}
                    </NavLink>

                </nav>
            </div>
        </>
    );
}