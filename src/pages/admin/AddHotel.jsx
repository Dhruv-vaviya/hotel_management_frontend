import { useState } from "react";
import API from "@/services/api";

export default function AddHotel() {
    const [form, setForm] = useState({
        name: "",
        location: "",
        description: "",
        price: "",
    });

    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("name", form.name);
        data.append("location", form.location);
        data.append("description", form.description);
        data.append("price", form.price);
        data.append("image", image);

        try {
            await API.post("/hotels", data, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            alert("Hotel created!");
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="">

            <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 flex flex-col gap-4">

                <input
                    placeholder="Name"
                    className="border p-2 rounded"
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                />

                <input
                    placeholder="Location"
                    className="border p-2 rounded"
                    onChange={(e) =>
                        setForm({ ...form, location: e.target.value })
                    }
                />

                <input
                    placeholder="Price"
                    type="number"
                    className="border p-2 rounded"
                    onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                    }
                />

                <textarea
                    placeholder="Description"
                    className="border p-2 rounded"
                    onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                    }
                />

                <input
                    type="file"
                    className="border p-2 rounded"
                    onChange={(e) => setImage(e.target.files[0])}
                />

                <button type="submit" className="bg-blue-500 text-white p-2 rounded">
                    Create Hotel
                </button>

            </form>
        </div>
    );
}