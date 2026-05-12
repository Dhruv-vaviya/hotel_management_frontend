import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "@/services/api";

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async () => {
        try {
            await API.post("/auth/register", form);

            alert("Registered successfully");

            // 👉 Redirect to login
            navigate("/login");

        } catch (err) {
            console.log(err);
            // alert("Registration failed");
        }
    };

    return (
        <div className="min-h-screen flex">

            {/* LEFT IMAGE SIDE */}
            <div className="hidden md:flex w-1/2 h-screen relative items-center justify-center">

                <img
                    src="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/10" />

                <div className="relative z-10 bg-white/10 backdrop-blur-sm border border-white/30 
                    rounded-3xl px-40 py-70 shadow-2xl">

                    <h1 className="text-5xl font-bold tracking-wide">
                        <span className="text-blue-600">Lanka</span>
                        <span className="text-gray-800">Stay.</span>
                    </h1>

                </div>
            </div>

            {/* RIGHT FORM SIDE */}
            <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-50 p-6">
                <Card className="w-full max-w-md p-8 rounded-2xl shadow-lg border border-gray-100 bg-white">

                    <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
                        Create Account
                    </h2>

                    <div className="space-y-4">

                        {/* Name */}
                        <div>
                            <label className="text-sm text-gray-600">Name</label>
                            <Input
                                name="name"
                                placeholder="Enter your name"
                                onChange={handleChange}
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="text-sm text-gray-600">Email</label>
                            <Input
                                name="email"
                                placeholder="name@gmail.com"
                                onChange={handleChange}
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="text-sm text-gray-600">Password</label>
                            <Input
                                type="password"
                                name="password"
                                placeholder="6+ characters"
                                onChange={handleChange}
                            />
                        </div>

                        {/* Role */}
                        <div>
                            <label className="text-sm text-gray-600">Role</label>
                            <select
                                name="role"
                                onChange={handleChange}
                                className="w-full border rounded-md px-3 py-2 text-sm"
                            >
                                <option value="">Select Role</option>
                                <option value="admin">Admin</option>
                                <option value="user">User</option>
                            </select>
                        </div>

                        {/* Terms */}
                        <p className="text-xs text-gray-500 mt-2">
                            By signing up you agree to terms and conditions at zoho.
                        </p>

                        <div className="flex flex-col gap-4 mt-4">

                            {/* 🔥 REGISTER BUTTON */}
                            <Button
                                onClick={handleRegister}
                                className="flex-1 bg-blue-400 border-gray-300 text-gray-700 hover:bg-blue-500 rounded-lg py-2 font-semibold"
                            >
                                Register
                            </Button>

                            {/* Login */}
                            <p className="text-sm text-gray-600 text-center">
                                Already have an account?{" "}
                                <Link to="/login" className="text-blue-600 hover:underline">
                                    Sign In
                                </Link>
                            </p>

                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}