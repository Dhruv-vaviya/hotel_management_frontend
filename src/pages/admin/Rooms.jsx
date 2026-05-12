import { useEffect, useState, useCallback } from "react";
import API from "@/services/api";
import { Pencil, Trash2 } from "lucide-react";

export default function Rooms() {
    const [rooms, setRooms] = useState([]);
    const [hotels, setHotels] = useState([]);       

    const [open, setOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editId, setEditId] = useState(null);

    const [form, setForm] = useState({
        hotelId: "",
        type: "",
        price: "",
        capacity: "",
        totalRooms: ""
    });

    // ================= FETCH FUNCTIONS =================

    const fetchRooms = useCallback(async () => {
        try {
            const res = await API.get("/rooms");
            setRooms(res.data.rooms || res.data);
        } catch (err) {
            console.log(err);
        }
    }, []);

    const fetchHotels = useCallback(async () => {
        try {
            const res = await API.get("/hotels");
            setHotels(res.data.hotels || res.data);
        } catch (err) {
            console.log(err);
        }
    }, []);

    // ================= USE EFFECT =================

    useEffect(() => {
        const loadData = async () => {
            await Promise.all([
                fetchRooms(),
                fetchHotels()
            ]);
        };

        loadData();
    }, [fetchRooms, fetchHotels]);

    // ================= HANDLERS =================

    const handleChange = (e) => {
        setForm(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleAdd = () => {
        setIsEdit(false);
        setOpen(true);
        setForm({
            hotelId: "",
            type: "",
            price: "",
            capacity: "",
            totalRooms: ""
        });
    };

    const handleEdit = (room) => {
        setIsEdit(true);
        setEditId(room._id);
        setOpen(true);

        setForm({
            hotelId: room.hotelId?._id || room.hotelId,
            type: room.type,
            price: room.price,
            capacity: room.capacity,
            totalRooms: room.totalRooms
        });
    };

    const handleSubmit = async () => {
        try {
            if (isEdit) {
                const res = await API.put(`/rooms/${editId}`, form);

                setRooms(prev =>
                    prev.map(r => r._id === editId ? res.data : r)
                ); 
            } else {
                const res = await API.post("/rooms", form);

                setRooms(prev => [...prev, res.data]);
            }

            setOpen(false);

        } catch (err) {
            console.log(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await API.delete(`/rooms/${id}`);
            setRooms(prev => prev.filter(r => r._id !== id));
        } catch (err) {
            console.log(err);
        }
    };

    // ================= UI =================

    return (
        <div className="p-6 bg-gray-100 min-h-screen">

            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-semibold text-blue-600">
                    Room Management
                </h1>

                <button
                    onClick={handleAdd}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
                >
                    Add Room +
                </button>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow p-5">

                <div className="grid grid-cols-5 text-sm text-gray-400 mb-3">
                    <p>Type</p>
                    <p>Price</p>
                    <p>Capacity</p>
                    <p>Total Rooms</p>
                    <p className="text-right">Actions</p>
                </div>

                {rooms.map((room) => (
                    <div
                        key={room._id}
                        className="grid grid-cols-5 items-center py-3 border-t"
                    >
                        <p className="font-medium">{room.type}</p>
                        <p>${room.price}</p>
                        <p>{room.capacity}</p>
                        <p>{room.totalRooms}</p>

                        <div className="flex justify-end gap-3">
                            <Pencil
                                size={16}
                                className="cursor-pointer text-blue-600"
                                onClick={() => handleEdit(room)}
                            />
                            <Trash2
                                size={16}
                                className="cursor-pointer text-red-500"
                                onClick={() => handleDelete(room._id)}
                            />
                        </div>
                    </div>
                ))}

            </div>

            {/* ================= MODAL ================= */}
            {open && (
                <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">

                    <div className="bg-white rounded-2xl p-6 w-[400px] shadow-lg">

                        <h2 className="text-lg font-semibold mb-4">
                            {isEdit ? "Edit Room" : "Add Room"}
                        </h2>

                        <div className="space-y-3">

                            {/* HOTEL */}
                            <select
                                name="hotelId"
                                value={form.hotelId}
                                onChange={handleChange}
                                className="w-full border px-3 py-2 rounded-lg"
                            >
                                <option value="">Select Hotel</option>
                                {hotels.map((h) => (
                                    <option key={h._id} value={h._id}>
                                        {h.name}
                                    </option>
                                ))}
                            </select>

                            {/* TYPE */}
                            <select
                                name="type"
                                value={form.type}
                                onChange={handleChange}
                                className="w-full border px-3 py-2 rounded-lg"
                            >
                                <option value="">Select Type</option>
                                <option value="single">Single</option>
                                <option value="double">Double</option>
                                <option value="deluxe">Deluxe</option>
                                <option value="suite">Suite</option>
                            </select>

                            <input
                                name="price"
                                placeholder="Price"
                                value={form.price}
                                onChange={handleChange}
                                className="w-full border px-3 py-2 rounded-lg"
                            />

                            <input
                                name="capacity"
                                placeholder="Capacity"
                                value={form.capacity}
                                onChange={handleChange}
                                className="w-full border px-3 py-2 rounded-lg"
                            />

                            <input
                                name="totalRooms"
                                placeholder="Total Rooms"
                                value={form.totalRooms}
                                onChange={handleChange}
                                className="w-full border px-3 py-2 rounded-lg"
                            />

                        </div>

                        {/* Buttons */}
                        <div className="flex justify-end gap-3 mt-5">

                            <button
                                onClick={() => setOpen(false)}
                                className="px-4 py-2 text-gray-500"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                            >
                                {isEdit ? "Update" : "Save"}
                            </button>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}