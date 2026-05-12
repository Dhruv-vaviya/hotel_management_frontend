import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function Hero() {
    const navigate = useNavigate();

    return (
        <section className="grid md:grid-cols-2 gap-10 items-center px-10 py-16">

            {/* Left */}
            <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                    Forget Busy Work, <br /> Start Next Vacation
                </h1>

                <p className="text-gray-500 mt-4 max-w-md">
                    We provide what you need to enjoy your holiday with family.
                </p>

                {/* 🔥 FIXED BUTTON */}
                <Button 
                    className="mt-6"
                    onClick={() => navigate("/hotels")}
                >
                    Explore Hotels
                </Button>

                {/* Stats */}
                <div className="flex gap-10 mt-10 text-sm">
                    <div>
                        <p>📦</p>
                        <p className="font-semibold">2500 Users</p>
                    </div>
                    <div>
                        <p>📷</p>
                        <p className="font-semibold">200 Treasure</p>
                    </div>
                    <div>
                        <p>📍</p>
                        <p className="font-semibold">100 Cities</p>
                    </div>
                </div>
            </div>

            {/* Right */}
            <div className="relative">
                <div className="absolute inset-0 border rounded-2xl translate-x-4 translate-y-4"></div>

                <img
                    src="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
                    className="relative rounded-2xl shadow-lg w-full h-[350px] object-cover"
                />
            </div>
        </section>
    );
}