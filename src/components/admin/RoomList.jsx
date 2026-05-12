import { useEffect, useState } from "react";
import API from "@/services/api";
import { Pencil, Trash2 } from "lucide-react";

export default function RoomList() {
    const [hotels, setHotels] = useState([]);
    const [editingHotel, setEditingHotel] = useState(null);

    useEffect(() => {
        const fetchHotels = async () => {
            try {
                const res = await API.get("/hotels");
                setHotels(res.data.hotels || res.data);
            } catch (err) {
                console.log(err);
            }
        };

        fetchHotels();
    }, []);

    // ✅ DELETE
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this hotel?")) return;

        try {
            await API.delete(`/hotels/${id}`);
            setHotels((prev) => prev.filter((h) => h._id !== id));
        } catch (err) {
            console.log(err);
        }
    };

    // ✅ UPDATE
    const handleUpdate = async () => {
        try {
            const res = await API.put(`/hotels/${editingHotel._id}`, editingHotel);

            setHotels((prev) =>
                prev.map((h) =>
                    h._id === editingHotel._id ? res.data.hotel : h
                )
            );

            setEditingHotel(null);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-sm text-gray-500 mb-4">List of Hotels</h2>

            {/* Header */}
            <div className="grid grid-cols-4 text-sm text-gray-400 mb-3">
                <p>Name</p>
                <p>Location</p>
                <p>Price</p>
                <p className="text-right">Actions</p>
            </div>

            {/* Data */}
            {hotels.map((hotel) => (
                <div
                    key={hotel._id}
                    className="grid grid-cols-4 items-center py-3 border-t"
                >
                    <p>{hotel.name}</p>
                    <p className="text-gray-500">{hotel.location}</p>
                    <p>${hotel.price}</p>

                    <div className="flex justify-end gap-3">
                        <Pencil
                            size={16}
                            className="cursor-pointer text-blue-600"
                            onClick={() => setEditingHotel(hotel)}
                        />

                        <Trash2
                            size={16}
                            className="cursor-pointer text-red-500"
                            onClick={() => handleDelete(hotel._id)}
                        />
                    </div>
                </div>
            ))}

            {/* ================= MODAL ================= */}
            {editingHotel && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 w-96 shadow-lg">
                        <h2 className="text-lg font-semibold mb-4">
                            Edit Hotel
                        </h2>

                        <div className="space-y-3">
                            <input
                                value={editingHotel.name}
                                onChange={(e) =>
                                    setEditingHotel({
                                        ...editingHotel,
                                        name: e.target.value,
                                    })
                                }
                                className="w-full border px-3 py-2 rounded"
                                placeholder="Name"
                            />

                            <input
                                value={editingHotel.location}
                                onChange={(e) =>
                                    setEditingHotel({
                                        ...editingHotel,
                                        location: e.target.value,
                                    })
                                }
                                className="w-full border px-3 py-2 rounded"
                                placeholder="Location"
                            />

                            <input
                                value={editingHotel.price}
                                onChange={(e) =>
                                    setEditingHotel({
                                        ...editingHotel,
                                        price: e.target.value,
                                    })
                                }
                                className="w-full border px-3 py-2 rounded"
                                placeholder="Price"
                            />
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-end gap-3 mt-5">
                            <button
                                onClick={() => setEditingHotel(null)}
                                className="px-4 py-2 text-gray-500"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleUpdate}
                                className="bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}