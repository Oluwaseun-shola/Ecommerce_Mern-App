import User from "../models/user.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";

const getAnalytics = async () => {
  const totalUsers = await User.countDocuments();
  const totalProducts = await Product.countDocuments();
  const salesData = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalSales: { $sum: 1 },
        totalRevenue: { $sum: "$totalAmount" },
      },
    },
  ]);

  const { totalSales, totalRevenue } = salesData[0] || {
    totalSales: 0,
    totalRevenue: 0,
  };

  return {
    users: totalUsers,
    products: totalProducts,
    totalSales,
    totalRevenue,
  };
};

export const getSalesAnalytics = async (req, res) => {
  try {
    // get analytics data
    const analytics = await getAnalytics();

    // get daily sales data for the last 7 days
    const endDate = new Date(); // Current date
    const startDate = new Date(); // Start date is 7 days ago
    startDate.setDate(endDate.getDate() - 6); // Include today and the last 6 days

    startDate.setHours(0, 0, 0, 0); // Set to the start of the day
    endDate.setHours(23, 59, 59, 999); // Set to the end of the day

    const getDailySalesData = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
          },
          totalSales: { $sum: 1 },
          totalRevenue: { $sum: "$totalAmount" },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Format daily sales data
    const dailySales = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(endDate.getDate() - i);
      const dateString = date.toISOString().split("T")[0];
      const salesData = getDailySalesData.find(
        (data) => data._id === dateString
      );
      dailySales.unshift({
        date: dateString,
        totalSales: salesData ? salesData.totalSales : 0,
        totalRevenue: salesData ? salesData.totalRevenue : 0,
      });
    }

    return res.status(200).json({ analytics, dailySales });
    
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};
