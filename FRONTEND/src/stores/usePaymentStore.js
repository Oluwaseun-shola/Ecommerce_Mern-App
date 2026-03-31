import { create } from "zustand";
import axios from "../lib/axios.js";

export const usePaymentStore = create((set) => ({
  payment: null,
  setPayment: (payment) => set({ payment }),
  clearPayment: () => set({ payment: null }),
  initializePayment: async (paymentData) => {
    try {
      const response = await axios.post("/payments/pay", paymentData);
      console.log(response.data);
      return response.data;
    } catch (error) {
      console.error("Payment initialization failed:", error);
      throw error;
    }
  },

  verifyPayment: async (paymentId) => {
    try {
      const response = await axios.get(
        `/payments/verify?reference=${paymentId}`
      );
      console.log(response.data);

      return response.data;
    } catch (error) {
      console.error("Payment verification failed:", error);
      throw error;
    }
  },
}));
