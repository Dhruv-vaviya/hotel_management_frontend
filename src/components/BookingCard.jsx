import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function BookingCard({ hotel }) {
    const navigate = useNavigate();

    return (
        <Card className="p-5 rounded-2xl shadow-sm space-y-4">

            <h2 className="text-lg font-semibold">
                Start Booking
            </h2>

            <p className="text-2xl font-bold text-blue-600">
                ${hotel.price}{" "}
                <span className="text-sm text-gray-500">/ night</span>
            </p>

            <Button
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={() =>
                    navigate("/booking", {
                        state: { hotel }   // ✅ FULL DATA
                    })
                }
            >
                Book Now
            </Button>

        </Card>
    );
}