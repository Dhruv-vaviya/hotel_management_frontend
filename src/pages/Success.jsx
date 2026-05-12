import BookingSteps from "@/components/BookingSteps";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Success() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">

            {/* Logo */}
            <h1 className="text-xl font-bold mb-6">
                <span className="text-blue-600">Lanka</span>Stay.
            </h1>

            <BookingSteps step={3} />

            {/* Title */}
            <h2 className="text-2xl font-semibold text-center mb-6">
                Yay! Payment Completed
            </h2>

            {/* Illustration Circle */}
            <div className="relative flex items-center justify-center mb-6">

                {/* Background Circle */}
                <div className="w-48 h-48 rounded-full bg-gray-100 flex items-center justify-center">

                    {/* Fake Card Illustration */}
                    <div className="w-32 h-24 bg-white rounded-lg shadow flex flex-col justify-between p-3">

                        <div className="h-2 bg-gray-300 rounded w-3/4" />
                        <div className="flex gap-2">
                            <div className="w-6 h-6 bg-gray-300 rounded-full" />
                            <div className="h-2 bg-gray-300 rounded w-1/2" />
                        </div>

                        <div className="flex gap-2">
                            <div className="h-3 bg-gray-200 rounded w-1/3" />
                            <div className="h-3 bg-gray-200 rounded w-1/4" />
                        </div>

                    </div>
                </div>

                {/* Check Icon */}
                <div className="absolute bottom-4 right-4 bg-green-500 text-white rounded-full p-2 shadow">
                    <CheckCircle size={16} />
                </div>
            </div>

            {/* Description */}
            <p className="text-center text-sm text-gray-500 mb-6">
                Please check your email & phone message.
                <br />
                <span className="text-blue-600">
                    We have sent all the information
                </span>
            </p>

            {/* Button */}
            <button
                onClick={() => navigate("/")}
                className="text-gray-400 text-sm hover:text-black transition"
            >
                Go to Dashboard
            </button>
        </div>
    );
}