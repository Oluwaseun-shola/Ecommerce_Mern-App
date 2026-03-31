import axios from "axios";
import dotenv from "dotenv";
import Coupon from "../models/coupon.model.js";
import Order from "../models/order.model.js";
// import User from "../models/user.model.js";

dotenv.config();

const PAYSTACK_BASE_URL = "https://api.paystack.co";

// INITIALIZE PAYMENT
export const initializePayment = async (req, res) => {
  try {
    const { products, couponCode } = req.body;
    const email = req.user.email;

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ error: "Products array is required" });
    }

    let totalAmount = 0;

    const orderProducts = products.map((item) => {
      totalAmount += Math.round(item.price * item.quantity);
      return {
        product: item._id, // Fix "Path product is required" error
        quantity: item.quantity,
        price: item.price,
        image: item.image,
      };
    });

    // 1️⃣ Apply user-entered coupon if provided
    if (couponCode) {
      const coupon = await Coupon.findOne({
        code: couponCode,
        userId: req.user._id,
        isActive: true,
      });

      if (coupon) {
        const discountAmount = (totalAmount * coupon.discountPercentage) / 100;
        totalAmount -= discountAmount;

        //delete coupon from database
        await Coupon.findByIdAndDelete(coupon._id);
        await coupon.save();
      } else {
        return res.status(400).json({ error: "Invalid coupon code" });
      }
    }

    // 3️⃣ Create the order in the database before initializing payment
    const newOrder = await Order.create({
      user: req.user._id,
      products: orderProducts,
      totalAmount,
      status: "pending",
    });

    // 4️⃣ Initialize payment with Paystack
    const response = await axios.post(
      `${PAYSTACK_BASE_URL}/transaction/initialize`,
      {
        email,
        amount: totalAmount * 100,
        callback_url: `${process.env.CLIENT_URL}/payment/success`,
        metadata: { orderId: newOrder._id },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Update order with session/reference
    newOrder.paystackSessionId = response.data.data.reference;
    await newOrder.save();

    res.json(response.data);
  } catch (error) {
    console.error(
      "Error initializing payment:",
      error.response ? error.response.data : error.message
    );
    res.status(500).json({ error: "Failed to initialize payment" });
  }
};

// VERIFY PAYMENT
export const verifyPayment = async (req, res) => {
  try {
    const { reference } = req.query;

    if (!reference) {
      return res.status(400).json({ error: "No reference provided" });
    }

    const response = await axios.get(
      `${PAYSTACK_BASE_URL}/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    console.log("Paystack Verification Response:", response.data);

    const { status, data } = response.data;

    if (status && data.status === "success") {
      const orderId = data.metadata?.orderId;

      if (!orderId) return res.status(400).json({ error: "Order ID missing" });

      const updatedOrder = await Order.findByIdAndUpdate(
        orderId,
        {
          status: "paid",
          $unset: { paystackSessionId: "" },
        },
        { new: true }
      );

      if (!updatedOrder)
        return res.status(404).json({ error: "Order not found" });

      // 1️⃣ Create loyalty coupon for next purchase if total > 10,000
      if (updatedOrder.totalAmount > 1000) {
        const nextCoupon = new Coupon({
          code: `LOYALTY-${Date.now()}`,
          userId: updatedOrder.user,
          discountPercentage: 10,
          isActive: true,
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        });

        await nextCoupon.save();
      }

      return res.json({
        success: true,
        message: "Payment verified and order updated",
        order: updatedOrder,
      });
    } else {
      return res.status(400).json({ error: "Payment was not successful" });
    }
  } catch (error) {
    console.error("Verification Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to verify payment" });
  }
};

// PAYMENT SUCCESS
export const paymentSuccess = async (req, res) => {
  try {
    const { orderId } = req.query;

    res.json({
      message: "Order received!",
      nextSteps:
        "Check your email for a receipt. We are now processing your items.",
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to load success page" });
  }
};
