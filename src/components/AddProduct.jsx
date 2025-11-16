import React, { useState } from "react";
import { addProduct } from "../api/api";
import toast from "react-hot-toast"; // import toast

const AddProduct = ({ token, onAdd }) => {
    const [form, setForm] = useState({
        name: "",
        category: "",
        price: "",
        stock_status: "in_stock",
    });

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addProduct(form, token);
            toast.success(" Product added successfully!"); // beautiful toast
            setForm({ name: "", category: "", price: "", stock_status: "in_stock" });
            if (onAdd) onAdd(); // refresh table + hide form if needed
        } catch (err) {
            console.error(err);
            toast.error(" Failed to add product");
        }
    };

    return (
        <div className="bg-white p-4 rounded shadow mb-6">
            <h2 className="text-lg font-bold mb-4">Add Product</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                    required
                />
                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                    required
                />
                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                    required
                />
                <select
                    name="stock_status"
                    value={form.stock_status}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                >
                    <option value="in_stock">In Stock</option>
                    <option value="out_of_stock">Out of Stock</option>
                </select>
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Add Product
                </button>
            </form>
        </div>
    );
};

export default AddProduct;
