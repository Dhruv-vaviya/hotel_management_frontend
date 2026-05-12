import PropertyCard from "./PropertyCard";
import { useEffect, useState } from "react";
import API from "@/services/api";
import { useNavigate } from "react-router-dom";

export default function Properties() {
    const [hotels, setHotels] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchHotels = async () => {
            try {
                const res = await API.get("/hotels");

                const data = res.data.hotels || res.data;

                setHotels(data);
            } catch (err) {
                console.log(err);
            }
        };

        fetchHotels();
    }, []);

    // ✅ DEBUG (correct way)
    useEffect(() => {
        console.log("HOTELS:", hotels);
    }, [hotels]);

    const mostPicked = hotels.slice(0, 3);
    const popular = hotels.slice(3, 8);

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

            {/* ================= Most Picked ================= */}
            <div className="mb-16">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Most Picked
                    </h2>
                    <p className="mt-1 text-gray-500">
                        Handpicked stays, loved by guests
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {mostPicked.map((item) => (
                        <PropertyCard
                            key={item._id}
                            image={item.images?.[0]}   // ✅ FIX
                            title={item.name}
                            location={item.location}
                            price={item.price}
                            onClick={() =>
                                navigate(`/hotel/${item._id}`)
                            }
                        />
                    ))}
                </div>
            </div>

            {/* ================= Popular ================= */}
            <div>
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Popular Choice
                    </h2>
                    <p className="mt-1 text-gray-500">
                        Trending accommodations
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {popular.map((item) => (
                        <PropertyCard
                            key={item._id}
                            image={item.images?.[0]}   // ✅ FIX (IMPORTANT)
                            title={item.name}
                            location={item.location}
                            price={item.price}
                            onClick={() =>
                                navigate(`/hotel/${item._id}`)
                            }
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}