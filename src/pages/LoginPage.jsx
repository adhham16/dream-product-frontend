import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../api/api";
import toast, { Toaster } from "react-hot-toast";

const LoginPage = ({ setToken }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("admin@example.com");
    const [password, setPassword] = useState("password123");

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await loginAdmin({ email, password });
            setToken(res.data.token);
            localStorage.setItem("token", res.data.token);
            toast.success("Login successful!");
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            toast.error("Login failed. Wrong credentials!");
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            {/* Toaster container */}
            <Toaster position="top-right" reverseOrder={true} />

            <form
                onSubmit={handleLogin}
                className="bg-white p-6 rounded shadow-md w-96 space-y-4"
            >
                <h2 className="text-xl font-bold">Admin Login</h2>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border px-3 py-2 rounded"
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border px-3 py-2 rounded"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded w-full"
                >
                    Login
                </button>
            </form>
        </div>
    );
};

export default LoginPage;
