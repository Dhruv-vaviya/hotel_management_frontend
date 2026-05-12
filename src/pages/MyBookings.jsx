import { useEffect, useState } from "react";
import API from "@/services/api";
import { Card } from "@/components/ui/card";

export default function     MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        try {
            const res = await API.get("/bookings/me");

            console.log("BOOKINGS:", res.data); // ✅ DEBUG

            setBookings(res.data); // ✅ IMPORTANT (no .bookings)

        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    if (loading) {
        return <p className="text-center mt-10">Loading...</p>;
    }

    return (
        <div className="p-6 bg-gray-50 min-h-screen">

            <h1 className="text-2xl font-semibold text-blue-600 mb-6">
                My Bookings
            </h1>

            {/* ✅ EMPTY STATE */}
            {bookings.length === 0 ? (
                <p className="text-gray-500">No bookings found</p>
            ) : (
                <div className="grid gap-4">

                    {bookings.map((b) => (
                        <Card
                            key={b._id}
                            className="p-5 rounded-xl shadow-sm flex justify-between items-center"
                        >
                            <div>
                                <h2 className="font-semibold text-lg">
                                    {b.hotelId?.name}
                                </h2>

                                <p className="text-gray-500 text-sm">
                                    {b.hotelId?.location}
                                </p>

                                <p className="text-sm mt-2">
                                    {b.days} Days
                                </p>

                                <p className="text-blue-600 font-bold">
                                    ${b.totalAmount}
                                </p>
                            </div>

                            <div>
                                <span
                                    className={`px-3 py-1 rounded-full text-sm ${
                                        b.status === "paid"
                                            ? "bg-green-100 text-green-600"
                                            : "bg-yellow-100 text-yellow-600"
                                    }`}
                                >
                                    {b.status}
                                </span>
                            </div>
                        </Card>
                    ))}

                </div>
            )}
        </div>
    );
}