import { create } from "zustand";
import { toast } from "react-hot-toast";
import axios from "../lib/axios.js";

export const useProductStore = create((set) => ({
  products: [],
  loading: false,
  recommendedProducts: [],

  setProducts: (products) => set({ products }),

  createProduct: async (productData) => {
    set({ loading: true });
    try {
      const response = await axios.post("/products", productData);
      set((prevState) => ({
        products: [...prevState.products, response.data],
      }));
      toast.success(response.data.message);
    } catch (error) {
      toast.error(error?.response?.data?.error);
    } finally {
      set({ loading: false });
    }
  },

  fetchAllProducts: async () => {
    set({ loading: true });
    try {
      const response = await axios.get("/products");
      set({ products: response.data });
    } catch (error) {
      toast.error(error.response.data.error || "failed to fetch products");
    } finally {
      set({ loading: false });
    }
  },

  fetchProductsByCategory: async (category) => {
    set({ loading: true });

    try {
      const response = await axios.get(`/products/category/${category}`);

      // If response exists and has data, use it
      set({ products: response?.data });
    } catch (error) {
      // If 404 OR no response at all
      if (error.response?.status === 404 || !error.response) {
        set({ products: [] });
      }
    } finally {
      set({ loading: false });
    }
  },

  deleteProduct: async (id) => {
    set({ loading: true });
    try {
      const response = await axios.delete(`/products/${id}`);
      set((prevState) => ({
        products: prevState.products.filter((product) => product._id !== id),
      }));
      toast.success(response.data.message);
    } catch (error) {
      toast.error(error.response.data.message || "failed to fetch products");
    } finally {
      set({ loading: false });
    }
  },

  toggleFeaturedProduct: async (id) => {
    set({ loading: true });
    try {
      const response = await axios.put(`/products/${id}`);
      const updatedProduct = response.data;

      // ✅ Update product inside Zustand state
      set((prevState) => ({
        products: prevState.products.map((product) =>
          product._id === id ? updatedProduct : product
        ),
      }));

      toast.success("Featured status updated");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to update featured status"
      );
    } finally {
      set({ loading: false });
    }
  },

  fetchRecommendedProducts: async () => {
    set({ loading: true });
    try {
      const response = await axios.get("/products/recommendations");
      set({ recommendedProducts: response.data });
    } catch (error) {
      toast.error(error.response.data.error || "failed to fetch products");
    } finally {
      set({ loading: false });
    }
  },

  fetchFeaturedProducts: async () => {
    set({ loading: true });
    try {
      const response = await axios.get("/products/featured");
      set({ products: response.data });
    } catch (error) {
      toast.error(error.response.data.error || "failed to fetch products");
    } finally {
      set({ loading: false });
    }
  },
}));
