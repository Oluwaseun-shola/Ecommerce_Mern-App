import { create } from "zustand";
import { toast } from "react-hot-toast";
import axios from "../lib/axios.js";

export const useUserStore = create((set, get) => ({
  user: null,
  loading: false,
  // later when implementing check auth so that the app shows home page when user is logged in and token has been passed
  checkingAuth: true,

  signUp: async ({ name, email, password, confirmPassword }) => {
    set({ loading: true });

    if (password !== confirmPassword) {
      set({ loading: false });
      return toast.error("Passwords do not match");
    }

    try {
      const res = await axios.post("/auth/signup", { name, email, password });
      set({ user: res.data.user, loading: false });
      toast.success("Account created successfully 🎉");
    } catch (error) {
      set({ loading: false });
      const message = error.response?.data?.message || "Something went wrong";
      toast.error(message);
    }
  },

  login: async ({ email, password }) => {
    set({ loading: true });

    try {
      const res = await axios.post("/auth/login", { email, password });
      set({ user: res.data.user });
      toast.success("Logged in successfully 🎉");
    } catch (error) {
      const message = error.response?.data?.message || "Something went wrong";
      toast.error(message);
    } finally {
      set({ loading: false });
    }
  },

  checkAuth: async () => {
    set({ checkingAuth: true });
    try {
      const response = await axios.get("/auth/profile");
      set({ user: response.data, checkingAuth: false });
    } catch (error) {
      set({ user: null, checkingAuth: false });
      console.log(error);
    }
  },

  logOut: async () => {
    try {
      await axios.post("/auth/logout");
      set({ user: null });
    } catch (error) {
      const message = error.response?.data?.message || "Something went wrong";
      toast.error(message);
    }
  },

  refreshToken: async () => {
    if (get().checkingAuth) return;
    set({ checkingAuth: true });
    try {
      const response = await axios.get("/auth/refresh-token");
      return response.data;
    } catch (error) {
      set({ user: null });
      throw error;
    } finally {
      set({ checkingAuth: false });
    }
  },
}));

// Todo At the end of everything
// Implement the axios interceptors for refreshing access token

// Axios interceptors for refresh token
let refreshPromise = null;

axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const prevRequest = error?.config;
    if (error?.response?.status === 401 && !prevRequest?._retry) {
      prevRequest._retry = true;

      try {
        // if a refresh is already in progress, wait until it finishes
        if (refreshPromise) {
          await refreshPromise;
          return axios(prevRequest);
        }

        // if no refresh is in progress, start a new one
        refreshPromise = useUserStore.getState().refreshToken();
        await refreshPromise;
        refreshPromise = null;

        return axios(prevRequest);
      } catch (error) {
        // if the refresh token fails, log the user out
        useUserStore.getState().logOut();
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);
