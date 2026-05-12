import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import API from "@/services/api";

export default function Booking() {
    const { state } = useLocation();
    const navigate = useNavigate();

    const hotel = state?.hotel;

    // ✅ ALWAYS declare hooks first
    const [days, setDays] = useState(1);

    const total = hotel.price * days;

const handleBooking = async () => {
    try {
        const total = (hotel.price || 0) * days;

        const res = await API.post("/bookings", {
            hotelId: hotel._id,
            days,
            totalAmount: total
        });

        const booking = res.data;

        navigate("/payment", {
            state: { booking, hotel }
        });

    } catch (err) {
        console.log("ERROR:", err.response?.data || err.message);
    }
};

    // ✅ THEN condition
    if (!hotel) {
        return (
            <div className="p-6 text-center">
                <p>No hotel selected</p>
                <button
                    onClick={() => navigate("/")}
                    className="text-blue-600 underline mt-2"
                >
                    Go back
                </button>
            </div>
        );
    }


    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">

            <h1 className="text-xl font-bold mb-6">
                <span className="text-blue-600">Lanka</span>Stay.
            </h1>

            {/* Steps */}
            <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">1</div>
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">2</div>
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">3</div>
            </div>

            <h2 className="text-2xl font-semibold mb-6">
                Booking Information
            </h2>

            <Card className="w-[500px] p-6 rounded-2xl shadow-sm">

                <div className="space-y-4">

                    <div>
                        <p className="text-sm text-gray-500">Hotel</p>
                        <p className="font-semibold">{hotel.name}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p>{hotel.location}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Price per night</p>
                        <p>${hotel.price}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Days</p>
                        <input
                            type="number"
                            min="1"
                            value={days}
                            onChange={(e) => setDays(Number(e.target.value))}
                            className="w-full border px-3 py-2 rounded-lg"
                        />
                    </div>

                    <div className="text-lg font-bold text-blue-600">
                        Total: ${total}
                    </div>

                </div>
            </Card>

            <div className="mt-6">
                <Button
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={handleBooking}
                >
                    Continue to Payment
                </Button>
            </div>

        </div>
    );
}