import BookingCard from "@/components/BookingCard";
import FacilityItem from "@/components/FacilityItem";
import TreasureCard from "@/components/TreasureCard";
import { Bed, Bath, Wifi, Tv, Refrigerator, Wind, Coffee } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "@/services/api";

export default function HotelDetails() {
    const { id } = useParams();

    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        if (!id) {
            setLoading(false);
            return;
        }

        const fetchHotel = async () => {
            try {
                const res = await API.get(`/hotels/${id}`);
                const data = res.data.hotel || res.data.data || res.data;

                console.log("HOTEL DATA:", data); // 🔍 debug

                setHotel(data);
            } catch (err) {
                console.log(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchHotel();
    }, [id]);

    // ✅ STATES
    if (loading) return <p className="text-center mt-10">Loading...</p>;

    if (error || !hotel) {
        return <p className="text-center mt-10 text-red-500">Failed to load hotel</p>;
    }

    // ✅ SAFE IMAGES ARRAY
    const images = hotel.images || [];

    const fallback =
        "https://images.unsplash.com/photo-1501117716987-c8e1ecb210e0";

    const facilities = [
        { label: "2 bedrooms", icon: Bed },
        { label: "1 living room", icon: Coffee },
        { label: "1 bathroom", icon: Bath },
        { label: "Dining room", icon: Coffee },
        { label: "WiFi", icon: Wifi },
        { label: "AC", icon: Wind },
        { label: "Refrigerator", icon: Refrigerator },
        { label: "Television", icon: Tv },
    ];

    const treasures = [
        {
            title: "Green Lake",
            location: "Nature",
            image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500",
        },
        {
            title: "Dog Clubs",
            location: "Pool",
            image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500",
        },
        {
            title: "Labour and Wait",
            location: "Shopping",
            badge: true,
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500",
        },
        {
            title: "Snorkeling",
            location: "Beach",
            image: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=500",
        },
    ];

    return (
        <>
            <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">

                {/* HEADER */}
                <div>
                    <p className="text-sm text-gray-400">
                        Home / <span className="text-gray-600">Hotel Details</span>
                    </p>

                    <h1 className="text-3xl font-bold text-center mt-3">
                        {hotel.name}
                    </h1>

                    <p className="text-center text-gray-500 text-sm mt-1">
                        {hotel.location}
                    </p>
                </div>

                {/* 🔥 IMAGE GALLERY */}
                <div className="grid md:grid-cols-2 gap-6">

                    {/* MAIN IMAGE */}
                    <img
                        src={images[0] || fallback}
                        onClick={() => setSelectedImage(images[0] || fallback)}
                        className="cursor-pointer rounded-2xl w-full h-80 object-cover"
                    />

                    {/* SIDE IMAGES */}
                    <div className="grid grid-rows-2 gap-6">
                        <img
                            src={images[1] || images[0] || fallback}
                            onClick={() =>
                                setSelectedImage(images[1] || images[0] || fallback)
                            }
                            className="cursor-pointer rounded-2xl h-40 w-full object-cover"
                        />
                        <img
                            src={images[2] || images[0] || fallback}
                            onClick={() =>
                                setSelectedImage(images[2] || images[0] || fallback)
                            }
                            className="cursor-pointer rounded-2xl h-40 w-full object-cover"
                        />
                    </div>
                </div>

                {/* CONTENT */}
                <div className="grid md:grid-cols-3 gap-10">

                    <div className="md:col-span-2 space-y-8">

                        {/* DESCRIPTION */}
                        <div>
                            <h2 className="text-xl font-semibold mb-3">
                                About the place
                            </h2>
                            <p className="text-gray-600 text-sm">
                                {hotel.description || "No description available"}
                            </p>
                        </div>

                        {/* FACILITIES */}
                        <div>
                            <h2 className="text-xl font-semibold mb-4">
                                Facilities
                            </h2>

                            <div className="grid sm:grid-cols-3 gap-6">
                                {facilities.map((f, i) => (
                                    <FacilityItem key={i} {...f} />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* BOOKING */}
                    <div>
                        <BookingCard hotel={hotel} />
                    </div>
                </div>

                {/* TREASURE */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">
                        Treasure to Choose
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                        {treasures.map((item, i) => (
                            <TreasureCard key={i} {...item} />
                        ))}
                    </div>
                </div>
            </div>

            {/* 🔥 IMAGE MODAL */}
            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                    onClick={() => setSelectedImage(null)}
                >
                    <img
                        src={selectedImage}
                        className="max-h-[90%] max-w-[90%] rounded-xl"
                    />
                </div>
            )}
        </>
    );
}