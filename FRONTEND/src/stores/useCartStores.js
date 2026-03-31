import { create } from "zustand";
import axios from "../lib/axios.js";
import { toast } from "react-hot-toast";

export const useCartStore = create((set, get) => ({
  cartItems: [],
  coupon: null,
  loading: false,
  total: 0,
  subTotal: 0,
  isCouponApplied: false,

  // Implement coupon functions after all
  getCoupon: async () => {
    try {
      const response = await axios.get("/coupons");
      const firstCode = response.data[0];

      set({ coupon: firstCode });
    } catch (error) {
      console.error(error.response?.data?.error || "failed to fetch coupon");
    }
  },

  applyCoupon: async (couponCode) => {
    try {
      const response = await axios.post("/coupons/validate", {
        code: couponCode,
      });
      set({ coupon: response.data, isCouponApplied: true });
    

      get().calculateTotal();
      toast.success("Coupon applied successfully");
    } catch (error) {
      console.error(error.response?.data?.message || "failed to apply coupon");
    }
  },

  removeCoupon: () => {
    set({ coupon: null, isCouponApplied: false });
    get().calculateTotal();
    toast.success("Coupon removed successfully");
  },

  fetchCartItems: async () => {
    set({ loading: true });
    try {
      const response = await axios.get("/cart");
      set({ cartItems: response.data.cartItems });
    } catch (error) {
      set({ cartItems: [] });
      toast.error(error.response.data.error || "failed to fetch cart items");
    } finally {
      get().calculateTotal();
      set({ loading: false });
    }
  },

  addItemToCart: async (product) => {
    set({ loading: true });

    try {
      const response = await axios.post("/cart", {
        productId: product._id,
      });
      set((PrevState) => {
        const existingItem = PrevState.cartItems.find(
          (item) => item._id === product._id
        );

        if (existingItem) {
          return {
            cartItems: PrevState.cartItems.map((item) =>
              item._id === product._id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          };
        }

        return {
          cartItems: [...PrevState.cartItems, { ...product, quantity: 1 }],
        };
      });
      toast.success(response.data.message);
    } catch (error) {
      console.log("FULL ERROR:", error.response);
      console.log("ERROR DATA:", error.response?.data);
      toast.error(
        error.response?.data?.message || "Failed to add item to cart"
      );
    } finally {
      get().calculateTotal();
      set({ loading: false });
    }
  },

  removeItemFromCart: async (id) => {
    set({ loading: true });
    try {
      const response = await axios.delete("/cart", {
        data: { productId: id },
      });

      set((PrevState) => ({
        cartItems: PrevState.cartItems.filter((item) => item._id !== id),
      }));
      toast.success(response.data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.error || "failed to remove item from cart"
      );
    } finally {
      get().calculateTotal();
      set({ loading: false });
    }
  },

  updateItemQuantity: async (productId, quantity) => {
    set({ loading: true });
    try {
      const response = await axios.put(`/cart/${productId}`, {
        quantity,
      });
      if (quantity <= 0) {
        set((PrevState) => ({
          cartItems: PrevState.cartItems.filter(
            (item) => item._id !== productId
          ),
        }));
        toast.success(response.data.message);
        return;
      }
      set((PrevState) => ({
        cartItems: PrevState.cartItems.map((item) =>
          item._id === productId ? { ...item, quantity } : item
        ),
      }));
      toast.success(response.data.message);
    } catch (error) {
      toast.error(error.response?.data?.error || "failed to update cart item");
    } finally {
      get().calculateTotal();
      set({ loading: false });
    }
  },

  removeAllFromCart: async () => {
    set({ loading: true });
    try {
      await axios.delete("/cart/");
      set({ cartItems: [] });
      // toast.success(response.data.message);
    } catch (error) {
      toast.error(error.response?.data?.error || "failed to remove all items");
    } finally {
      get().calculateTotal();
      set({ loading: false });
    }
  },

  //   utility functions to calculate total
  calculateTotal: () => {
    const { cartItems, coupon } = get();
    const subTotal = cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    let total = subTotal;
    if (coupon) {
      const discount = subTotal - (subTotal * coupon.discountPercentage) / 100;
      total = subTotal - discount;
    }
    set({ subTotal, total });
  },
}));
