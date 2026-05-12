import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api", 
    withCredentials: true,
});

API.interceptors.request.use((req) => {
    const token = localStorage.getItem("token");
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

// ROOM APIs
export const getRooms = (hotelId) => API.get(`/rooms/${hotelId}`);

export const createRoom = (data) => API.post("/rooms", data);

export const updateRoom = (id, data) => API.put(`/rooms/${id}`, data);

export const deleteRoom = (id) => API.delete(`/rooms/${id}`);

export default API;