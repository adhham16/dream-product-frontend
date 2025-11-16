import axios from "axios";

const API = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
});

export const getProducts = (params = {}, token) =>
    API.get("/products", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        params, // query parameters go here
    });

export const addProduct = (data, token) =>
    API.post("/products", data, {
        headers: { Authorization: `Bearer ${token}` },
    });

export const loginAdmin = (data) => API.post("/admin/login", data);
export const logoutUser = (token) => {
    return API.post(
        "/admin/logout",
        {},
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );
};
