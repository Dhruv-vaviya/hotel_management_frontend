import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";
import RoomList from "@/components/admin/RoomList";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "@/services/api";

export default function Dashboard() {
    const [stats, setStats] = useState({
        hotels: 0,
        bookings: 0,
        users: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await API.get("/admin/stats"); 
                setStats(res.data);
            } catch (err) {
                console.log(err);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Main */}
            <div className="flex-1 flex flex-col">

                <div className="p-6 space-y-6 bg-gray-100 min-h-screen">

                    {/* Title */}
                    <h1 className="text-xl font-semibold text-blue-600">
                        Admin Dashboard
                    </h1>

                    {/* 🔥 STATS CARDS */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <div className="bg-white p-5 rounded-xl shadow">
                            <p className="text-gray-500 text-sm">Total Hotels</p>
                            <h2 className="text-2xl font-bold">
                                {stats.hotels}
                            </h2>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow">
                            <p className="text-gray-500 text-sm">Bookings</p>
                            <h2 className="text-2xl font-bold">
                                {stats.bookings}
                            </h2>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow">
                            <p className="text-gray-500 text-sm">Users</p>
                            <h2 className="text-2xl font-bold">
                                {stats.users}
                            </h2>
                        </div>

                    </div>

                    {/* Search + Actions */}
                    <div className="flex justify-between items-center flex-wrap gap-4">

                        <input
                            placeholder="Search"
                            className="px-4 py-2 border rounded-lg w-72 bg-white"
                        />

                        <div className="flex items-center gap-3">

                            <Link to="/admin/add-hotel">
                                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition">
                                    Add Hotel +
                                </button>
                            </Link>

                            <select className="px-3 py-2 border rounded-lg text-sm bg-white">
                                <option>Saved search</option>
                            </select>
                        </div>
                    </div>

                    {/* Table */}
                    <RoomList />

                </div>
            </div>
        </div>
    );
}