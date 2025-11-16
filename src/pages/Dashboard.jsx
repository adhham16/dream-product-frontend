import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductList from "../components/ProductList";
import AddProduct from "../components/AddProduct";
import { logoutUser } from "../api/api";

const Dashboard = ({ token, setToken }) => {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false); // toggle form/table
    const [refresh, setRefresh] = useState(false);   // refresh table after adding

    if (!token) return <p className="p-6">Please login first.</p>;

    const handleLogout = async () => {
        try {
            await logoutUser(token);
        } catch (err) {
            console.error("Error logging out:", err);
        } finally {
            localStorage.removeItem("token");
            if (setToken) setToken(null);
            navigate("/");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Sticky Header */}
            <header className="bg-blue-600 text-white p-4 flex justify-between items-center sticky top-0 z-50 shadow">
                <h1 className="text-2xl font-bold">My Admin Dashboard</h1>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                >
                    Logout
                </button>
            </header>

            {/* Dashboard Content */}
            <main className="p-6">
                {/* Toggle Button */}
                <div className="mb-4">
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className={`px-4 py-2 rounded text-white ${
                            showForm ? "bg-blue-500 hover:bg-blue-600" : "bg-green-500 hover:bg-green-600"
                        }`}
                    >
                        {showForm ? "Show Products" : "Add Product"}
                    </button>
                </div>

                {/* Conditional Rendering */}
                {showForm ? (
                    <AddProduct
                        token={token}
                        onAdd={() => {
                            setRefresh(!refresh); // refresh table after adding
                            setShowForm(false);   // hide form and show table
                        }}
                    />
                ) : (
                    <ProductList token={token} refresh={refresh} />
                )}
            </main>
        </div>
    );
};

export default Dashboard;
