import axiosInstance from "../../api/axiosInstance"

// Get all products
export const fetchProducts = async () => {
    const res = await axiosInstance.get('/products');
    return res.data;
}

// Get single product by ID
export const fetchProductById = async (id) => {
    const res = await axiosInstance.get(`/products/${id}`);
    return res.data;
}