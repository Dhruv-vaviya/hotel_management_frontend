import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import API from "@/services/api";
import BookingSteps from "@/components/BookingSteps";

export default function Payment() {
    const navigate = useNavigate();
    const { state } = useLocation();

    const { booking, hotel } = state || {};

    if (!booking || !hotel) {
        return <p className="text-center mt-10">No payment data</p>;
    }

    const initialPayment = Math.floor(booking.totalAmount / 2);

    const handlePayment = async () => {
        try {
            await API.put(`/bookings/pay/${booking._id}`);
            navigate("/success");
        } catch (err) {
            console.log(err);
        }
    };

    const handleCancel = () => {
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">

            <h1 className="text-xl font-bold mb-6">
                <span className="text-blue-600">Lanka</span>Stay.
            </h1>

            <BookingSteps step={2} />

            <h2 className="text-2xl font-semibold">Payment</h2>
            <p className="text-gray-400 text-sm mb-8">
                Kindly follow the instructions below
            </p>

            <Card className="w-[600px] p-6 rounded-2xl shadow-sm">

                <div className="grid grid-cols-2 gap-6">

                    {/* LEFT */}
                    <div className="space-y-3 text-sm text-gray-600">
                        <p>Transfer LankaStay:</p>

                        {/* ✅ FIX */}
                        <p>{booking.days} Days at {hotel.name}</p>

                        <p>{hotel.location}</p>

                        <p className="mt-4">
                            {/* ✅ FIX */}
                            Total: <span className="font-semibold">${booking.totalAmount} USD</span>
                        </p>

                        <p>
                            Initial Payment:{" "}
                            <span className="font-semibold">${initialPayment}</span>
                        </p>
                    </div>

                    {/* RIGHT FORM */}
                    <div className="space-y-4">
                        <input className="w-full border px-3 py-2 rounded-lg text-sm" placeholder="Payment card number" />
                        <input className="w-full border px-3 py-2 rounded-lg text-sm" placeholder="Select bank" />
                        <input className="w-full border px-3 py-2 rounded-lg text-sm" placeholder="Validation date" />
                        <input className="w-full border px-3 py-2 rounded-lg text-sm" placeholder="CVV" />
                    </div>

                </div>
            </Card>

            <div className="mt-8 flex flex-col items-center gap-3">

                <Button
                    className="bg-blue-600 hover:bg-blue-700 w-48"
                    onClick={handlePayment}
                >
                    Pay Now
                </Button>

                <button
                    className="text-gray-400 text-sm"
                    onClick={handleCancel}
                >
                    Cancel
                </button>

            </div>
        </div>
    );
}