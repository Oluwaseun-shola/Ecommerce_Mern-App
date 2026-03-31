import { motion } from "framer-motion";
import EmptyCart from "../components/EmptyCart.jsx";
import CartItem from "../components/CartItem.jsx";
import PeopleAlsoBought from "../components/PeopleAlsoBought.jsx";
import OrderSummary from "../components/OrderSummary.jsx";
import GiftCouponCard from "../components/GiftCouponCard.jsx";

import { useCartStore } from "../stores/useCartStores.js";

const CartPage = () => {
  const { cartItems } = useCartStore();
  return (
    <div className="container mx-auto py-10 md:py-20 px-5">
      <div className="mx-auto max-w-7xl px-4 2xl:px-0">
        <div className="mt-6 sm:mt-8 md:gap-6 lg:flex lg:items-start xl:gap-8">
          <motion.div
            className="w-full mx-auto lg:max-w-2xl flex-none xl:max-w-4xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            {cartItems.length === 0 ? (
              <EmptyCart />
            ) : (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <CartItem key={item._id} item={item} />
                ))}
              </div>
            )}
            {cartItems.length > 0 && <PeopleAlsoBought />}
          </motion.div>

          {cartItems.length > 0 && (
            <motion.div
              className="mx-auto mt-6 max-w-4xl flex-1 space-y-6 lg:mt-0 lg-w-full"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <OrderSummary />
              <GiftCouponCard />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
