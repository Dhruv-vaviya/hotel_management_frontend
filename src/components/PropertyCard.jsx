import { Card } from "@/components/ui/card";
import { MapPin, Heart, Star } from "lucide-react";
import { useState } from "react";

export default function PropertyCard({ image, title, location, price, onClick }) {
    const [isLiked, setIsLiked] = useState(false);

    // ✅ WORKING FALLBACK IMAGE (no more placeholder error)
    const fallback =
        "https://images.unsplash.com/photo-1501117716987-c8e1ecb210e0";

    return (
        <Card
            onClick={onClick}
            className="group cursor-pointer overflow-hidden rounded-2xl border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
        >
            {/* IMAGE */}
            <div className="relative">
                <img
                    src={image || fallback}
                    alt={title}
                    className="h-56 w-full object-cover"
                />

                {/* PRICE */}
                <span className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold shadow">
                    ${price} <span className="text-gray-500 text-xs">/ night</span>
                </span>

                {/* HEART */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsLiked(!isLiked);
                    }}
                    className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow"
                >
                    <Heart
                        size={18}
                        className={
                            isLiked
                                ? "text-red-500 fill-red-500"
                                : "text-gray-600"
                        }
                    />
                </button>
            </div>

            {/* CONTENT */}
            <div className="p-4 space-y-2">
                <h3 className="text-lg font-semibold text-gray-800">
                    {title}
                </h3>

                <div className="flex items-center text-sm text-gray-500 gap-1">
                    <MapPin size={14} />
                    {location}
                </div>

                {/* ⭐ Rating */}
                <div className="flex items-center gap-1 text-sm">
                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    <span className="font-medium">4.5</span>
                    <span className="text-gray-400">(120 reviews)</span>
                </div>
            </div>
        </Card>
    );
}