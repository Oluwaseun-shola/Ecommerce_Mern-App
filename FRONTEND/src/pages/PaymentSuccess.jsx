import { useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { usePaymentStore } from "../stores/usePaymentStore";
import { useCartStore } from "../stores/useCartStores";
import { ArrowRight, CheckCircle, HandHeart } from "lucide-react";
import Confetti from "react-confetti";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const reference = searchParams.get("reference");

  const { removeAllFromCart } = useCartStore();
  const { clearPayment, verifyPayment } = usePaymentStore();

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await verifyPayment(reference);

        console.log(res);

        if (res.success) {
          removeAllFromCart();
          clearPayment();
        }
      } catch (error) {
        console.log(error);
      }
    };

    if (reference) verify();
  }, [reference, verifyPayment, removeAllFromCart, clearPayment, navigate]);

  return (
    <div className="flex justify-center items-center h-screen px-4">
      <Confetti 
        width={window.innerWidth}
        height={window.innerHeight}
        gravity={0.1}
        numberOfPieces={700}
        recycle={false}
        style={{ zIndex: 20 }}
      />
      <div className="max-w-md w-full bg-gray-800 rounded-lg shadow-xl overflow-hidden relative z-10">
        <div className="p-6 sm:p-8 ">
          <div className="flex justify-center">
            <CheckCircle className="text-emerald-400 w-16 h-16 mb-4" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-center text-emerald-400 mb-2">
            Purchase Successful!
          </h1>

          <p className="text-gray-300 text-center mb-2">
            Thank you for your order. We are now processing your items.
          </p>
          <p className="text-emerald-500 text-center mb-6 ">
            Check your email for a receipt and updates on your order status.
          </p>
          <div className="bg-gray-700 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">Order Number</span>
              <span className="text-sm font-semibold text-emerald-400">
                #12345
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Estimated delivery </span>
              <span className="text-sm font-semibold text-emerald-400">
                3 - 5 business days
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-md px-4 font-bold transition duration-300 flex items-center justify-center">
              {" "}
              <HandHeart className="mr-2" size={18} /> Thanks for trusting us!
            </button>
            <Link
              to="/"
              className="w-full bg-gray-700 hover:bg-gray-600 text-emerald-400 py-2 rounded-md px-4 font-bold transition duration-300 flex items-center justify-center"
            >
              Continue Shopping <ArrowRight className="ml-2" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
