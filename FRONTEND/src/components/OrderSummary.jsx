import React from "react";
import { motion } from "framer-motion";
import { useCartStore } from "../stores/useCartStores.js";
import { usePaymentStore } from "../stores/usePaymentStore.js";
import { MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

const OrderSummary = () => {
  const { total, subTotal, coupon, isCouponApplied, cartItems } =
    useCartStore();
  const savings = subTotal - total;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(amount);
  };

  const { initializePayment, setPayment } = usePaymentStore();

  const initializeCheckout = async () => {
    try {
      const paymentData = {
        products: cartItems,
        couponCode: coupon ? coupon.code : null,
      };

      const payment = await initializePayment(paymentData);

      setPayment(payment);

      if (payment?.data?.authorization_url) {
        window.location.href = payment.data.authorization_url;
      } else {
        console.error("Invalid Paystack response");
      }
    } catch (error) {
      console.error("Checkout failed:", error);
    }
  };

  return (
    <motion.div
      className="space-y-4 rounded-lg border border-gray-700 bg-gray-900 p-4 shadow-sm sm:p-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-lg font-bold text-emerald-400">Order Summary</h2>

      <div className="space-y-4">
        <div className="space-y-2">
          <dl className="flex items-center justify-between">
            <dt className="text-base font-normal text-gray-400">
              Original Price
            </dt>
            <dd className="text-base font-medium">
              {formatCurrency(subTotal)}
            </dd>
          </dl>

          {savings > 0 && (
            <dl className="flex items-center justify-between">
              <dt className="text-base font-normal text-gray-400">Savings</dt>
              <dd className="text-base font-medium text-emerald-400">
                -{formatCurrency(subTotal - savings)}
              </dd>
            </dl>
          )}

          {coupon && isCouponApplied && (
            <dl className="flex items-center justify-between">
              <dt className="text-base font-normal text-gray-400">
                Coupon ({coupon.code})
              </dt>
              <dd className="text-base font-medium text-emerald-400">
                {coupon.discountPercentage}% off
              </dd>
            </dl>
          )}

          <dl className="flex items-center justify-between border-t border-gray-700 pt-4">
            <dt className="text-base font-medium text-gray-400">Total</dt>
            <dd className="text-base font-medium text-emerald-400">
              {formatCurrency(subTotal - total )}
            </dd>
          </dl>
        </div>

        <motion.button
          className="w-full rounded bg-emerald-400 px-4 py-2 text-sm font-medium text-gray-900 transition hover:bg-emerald-500"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
          onClick={initializeCheckout}
        >
          Proceed to Checkout
        </motion.button>

        <div className="text-center flex items-center justify-center gap-2">
          <span className="text-sm text-gray-400">or</span>
          <Link
            to="/"
            className="text-sm text-gray-400 hover:text-emerald-400 hover:underline"
          >
            Continue Shopping
            <MoveRight size={16} className="inline-block ml-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default OrderSummary;
