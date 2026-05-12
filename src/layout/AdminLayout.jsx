import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
    return (
        <div className="flex h-screen bg-gray-50">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 flex flex-col">

                <Topbar />

                <div className="p-6 bg-gray-100 min-h-screen">
                    <Outlet /> {/* 🔥 Child pages render here */}
                </div>

            </div>
        </div>
    );
}