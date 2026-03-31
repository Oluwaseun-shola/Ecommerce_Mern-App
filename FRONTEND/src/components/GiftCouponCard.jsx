import React, { useEffect, useState } from "react";
import { useCartStore } from "../stores/useCartStores"; // Adjust the path as needed
import { motion } from "framer-motion";

const GiftCouponCard = () => {
  const [voucherCode, setVoucherCode] = useState("");
  const { coupon, isCouponApplied, applyCoupon, removeCoupon, getCoupon } =
    useCartStore();

  useEffect(() => {
    getCoupon();
  }, [getCoupon]);

  // use effect to update set voucher code
  useEffect(() => {
    if (coupon) setVoucherCode(coupon.code);
  }, [coupon]);

  function handleApplyVoucher() {
    if (!voucherCode) return alert("Please enter a voucher code");
    applyCoupon(voucherCode);
  }

  async function handleRemoveVoucher() {
    await removeCoupon();
  }

  return (
    <motion.div
      className="space-y-4 rounded-lg border border-gray-700 bg-gray-900 p-4 shadow-sm sm:p-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
    >
      <div className="space-y-4">
        <div>
          <label
            htmlFor="voucher"
            className="text-sm font-medium text-gray-300 mb-2 block"
          >
            Do you have a gift card or coupon code?{" "}
          </label>
          <input
            type="text"
            id="voucher"
            placeholder="Enter your voucher code"
            className="block w-full rounded-md border-gray-700 bg-gray-800 text-gray-300 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm p-2.5"
            value={voucherCode}
            onChange={(e) => setVoucherCode(e.target.value)}
            required
          />
        </div>

        <motion.button
          type="button"
          className="flex w-full items-center justify-center rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors duration-200"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleApplyVoucher}
        >
          Apply Voucher
        </motion.button>
      </div>

      {isCouponApplied && (
        <motion.div
          className="mt-4 rounded-md border border-emerald-700 p-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-lg font-medium text-gray-300">
            Applied Voucher:
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            {coupon.code} - {coupon.discount}% off
          </p>

          <motion.button
            type="button"
            className="flex w-full items-center justify-center rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRemoveVoucher}
          >
            Remove Voucher
          </motion.button>
        </motion.div>
      )}

      {coupon && (
        <motion.div
          className="mt-4 rounded-md border border-emerald-700 p-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-md font-medium text-gray-300">
            Your Available Voucher:
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            {coupon.code} - {coupon.discountPercentage}% off
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default GiftCouponCard;
