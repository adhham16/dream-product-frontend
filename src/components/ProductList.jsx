import React, { useEffect, useState } from "react";
import { getProducts } from "../api/api";
import { FaSortUp, FaSortDown } from "react-icons/fa"; // icons for sort

const ProductList = ({ token, refresh }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: "",
        stock_status: "",
        min_price: "",
        max_price: "",
        sort_by: "created_at",
        sort_dir: "desc",
        page: 1,
        per_page: 10,
    });
    const [pagination, setPagination] = useState({});

    // Build params to send only filled values
    const buildParams = () => {
        const params = {};
        if (filters.category) params.category = filters.category;
        if (filters.stock_status) params.stock_status = filters.stock_status;
        if (filters.min_price) params.min_price = filters.min_price;
        if (filters.max_price) params.max_price = filters.max_price;
        params.page = filters.page;
        params.per_page = filters.per_page;
        params.sort_by = filters.sort_by;
        params.sort_dir = filters.sort_dir;
        return params;
    };

    const fetchProducts = async () => {
        if (!token) return;
        setLoading(true);
        try {
            const res = await getProducts(buildParams(), token);
            setProducts(res.data.data);
            setPagination(res.data.meta || {});
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [token, refresh, filters]);

    const handleSort = (column) => {
        setFilters((prev) => ({
            ...prev,
            sort_by: column,
            sort_dir: prev.sort_by === column && prev.sort_dir === "asc" ? "desc" : "asc",
            page: 1,
        }));
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({
            ...prev,
            [name]: value,
            page: 1,
        }));
    };

    const handlePageChange = (page) => {
        setFilters((prev) => ({ ...prev, page }));
    };

    if (!token) return <p>Please login first.</p>;
    if (loading) return <p>Loading products...</p>;

    const renderSortIcon = (column) => {
        if (filters.sort_by !== column) return null;
        return filters.sort_dir === "asc" ? <FaSortUp className="inline ml-1" /> : <FaSortDown className="inline ml-1" />;
    };

    return (
        <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-bold mb-4">Products</h2>

            {/* Filters */}
            <div className="flex gap-2 mb-4 flex-wrap items-center">
                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={filters.category}
                    onChange={handleFilterChange}
                    className="border px-2 py-1 rounded"
                />
                <select
                    name="stock_status"
                    value={filters.stock_status}
                    onChange={handleFilterChange}
                    className="border px-2 py-1 rounded"
                >
                    <option value="">All Stock</option>
                    <option value="in_stock">In Stock</option>
                    <option value="out_of_stock">Out of Stock</option>
                </select>
                <input
                    type="number"
                    name="min_price"
                    placeholder="Min Price"
                    value={filters.min_price}
                    onChange={handleFilterChange}
                    className="border px-2 py-1 rounded"
                />
                <input
                    type="number"
                    name="max_price"
                    placeholder="Max Price"
                    value={filters.max_price}
                    onChange={handleFilterChange}
                    className="border px-2 py-1 rounded"
                />
                {/* Per Page Selector */}
                <label className="flex items-center gap-2">
                    Per Page:
                    <select
                        name="per_page"
                        value={filters.per_page}
                        onChange={(e) =>
                            setFilters((prev) => ({
                                ...prev,
                                per_page: parseInt(e.target.value),
                                page: 1,
                            }))
                        }
                        className="border px-2 py-1 rounded"
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>
                </label>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200">
                <thead className="bg-gray-100">
                <tr>
                    {["name", "category", "price", "stock_status"].map((col) => (
                        <th
                            key={col}
                            className="px-4 py-2 cursor-pointer"
                            onClick={() => handleSort(col)}
                        >
                            {col.charAt(0).toUpperCase() + col.slice(1)}
                            {renderSortIcon(col)}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {products.length > 0 ? (
                    products.map((p) => (
                        <tr key={p.id} className="border-t">
                            <td className="px-4 py-2">{p.name}</td>
                            <td className="px-4 py-2">{p.category}</td>
                            <td className="px-4 py-2">{p.price}</td>
                            <td className="px-4 py-2">{p.stock_status}</td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={4} className="text-center py-4">
                            No products found
                        </td>
                    </tr>
                )}
                </tbody>
            </table>
            </div>

            {/* Pagination */}
            {pagination.last_page > 1 && (
                <div className="flex gap-2 mt-4 flex-wrap items-center">
                    <button
                        disabled={pagination.current_page === 1}
                        onClick={() => handlePageChange(pagination.current_page - 1)}
                        className={`px-3 py-1 border rounded ${pagination.current_page === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                        Prev
                    </button>

                    {Array.from({ length: pagination.last_page }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-3 py-1 border rounded ${page === pagination.current_page ? "bg-blue-500 text-white" : "bg-white"}`}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        disabled={pagination.current_page === pagination.last_page}
                        onClick={() => handlePageChange(pagination.current_page + 1)}
                        className={`px-3 py-1 border rounded ${pagination.current_page === pagination.last_page ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProductList;
