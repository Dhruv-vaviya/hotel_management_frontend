import { useEffect, useState } from "react";
import API from "@/services/api";
import { Card } from "@/components/ui/card";

export default function AdminBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await API.get("/bookings");
                setBookings(res.data);
            } catch (err) {
                console.log("ERROR:", err.response?.data || err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    if (loading) {
        return <p className="text-center mt-10">Loading...</p>;
    }

    return (
        <div className="p-6 bg-gray-100 min-h-screen">

            <h1 className="text-xl font-semibold text-blue-600 mb-6">
                Admin Booking Panel
            </h1>

            {bookings.length === 0 ? (
                <p>No bookings found</p>
            ) : (
                <div className="grid gap-4">
                    {bookings.map((b) => (
                        <Card key={b._id} className="p-5 rounded-xl shadow">

                            <div className="grid grid-cols-2 gap-4">

                                {/* USER */}
                                <div>
                                    <p className="text-sm text-gray-500">User</p>
                                    <p className="font-semibold">{b.userId?.name}</p>
                                    <p className="text-sm">{b.userId?.email}</p>
                                </div>

                                {/* HOTEL */}
                                <div>
                                    <p className="text-sm text-gray-500">Hotel</p>
                                    <p className="font-semibold">{b.hotelId?.name}</p>
                                    <p className="text-sm">{b.hotelId?.location}</p>
                                </div>

                                {/* BOOKING INFO */}
                                <div>
                                    <p className="text-sm text-gray-500">Days</p>
                                    <p>{b.days}</p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Total</p>
                                    <p className="text-blue-600 font-semibold">
                                        ${b.totalAmount}
                                    </p>
                                </div>

                                {/* STATUS */}
                                <div>
                                    <p className="text-sm text-gray-500">Status</p>
                                    <span
                                        className={`px-2 py-1 rounded text-xs ${
                                            b.status === "paid"
                                                ? "bg-green-100 text-green-600"
                                                : "bg-yellow-100 text-yellow-600"
                                        }`}
                                    >
                                        {b.status}
                                    </span>
                                </div>

                            </div>

                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}