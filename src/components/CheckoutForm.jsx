import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: "#32325d",
      fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
      fontSmoothing: "antialiased",
      fontSize: "16px",
      "::placeholder": {
        color: "#aab7c4",
      },
    },
    invalid: {
      color: "#fa755a",
      iconColor: "#fa755a",
    },
  },
  hidePostalCode: true,
};

const bookingId = "6a3556c6e7cc1f5aed4d8278";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (event) => {
    event.preventDefault();
    // Handle form submission logic here
    if (!stripe || !elements) {
      // Stripe.js has not yet loaded.
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      return;
    }

    try {
      // Step 1: Create a Stripe Token from the card details
      const { token, error: tokenError } =
        await stripe.createToken(cardElement);
      if (tokenError) {
        console.error(tokenError);
      }

      if (!token) {
        console.error("Failed to create token");
      }
      console.log("Generated Stripe token:", token);

      const response = await axios.post(
        `https://upskilling-egypt.com:3000/api/v0/portal/booking/${bookingId}/pay`,
        { token: token.id },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTI5OTU5M2IyMjdiZDViOWM0ODFhOWQiLCJyb2xlIjoiYWRtaW4iLCJ2ZXJpZmllZCI6ZmFsc2UsImlhdCI6MTc4MTcxMDM1OSwiZXhwIjoxNzgyOTE5OTU5fQ.gZcS_GgZLAiRbdAhBGwZru_N7FxX5HYMd2xV_wWa4Ag",
          },
        },
      );
      console.log("Payment response:", response.data);
    } catch (error) {
      console.error("Error occurred while processing payment:", error);
    }
  };
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Stripe Checkout Demo
          </h1>
          <p className="text-slate-500 mt-2">
            Learn how payment forms work with Stripe
          </p>
        </div>

        {/* Checkout Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-200">
          {/* Fake Credit Card Preview */}
          <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-xl p-5 text-white mb-6">
            <div className="flex justify-between items-center mb-8">
              <span className="text-sm font-medium">Demo Card</span>
              <span className="font-bold">STRIPE</span>
            </div>

            <p className="text-xl tracking-widest mb-4">•••• •••• •••• 4242</p>

            <div className="flex justify-between text-sm">
              <div>
                <p className="opacity-70">Card Holder</p>
                <p>John Doe</p>
              </div>

              <div>
                <p className="opacity-70">Expires</p>
                <p>12/30</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* <CardElement id="card-element" options={CARD_ELEMENT_OPTIONS} /> */}
            <div className="card-element-container">
              <label htmlFor="card-element">Card Details</label>
              <CardElement
                id="card-element"
                options={CARD_ELEMENT_OPTIONS}
              />
            </div>

            {/* Order Summary */}
            <div className="bg-slate-50 rounded-lg p-4 mt-6">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Course Access</span>
                <span>$49.00</span>
              </div>

              <div className="flex justify-between text-sm text-slate-600 mt-2">
                <span>Processing Fee</span>
                <span>$1.00</span>
              </div>

              <div className="border-t mt-3 pt-3 flex justify-between font-bold text-slate-800">
                <span>Total</span>
                <span>$50.00</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 transition-colors text-white font-semibold py-3 rounded-lg mt-4"
            >
              Pay $50.00
            </button>

            <p className="text-center text-xs text-slate-500">
              🔒 This is a demo checkout form for learning Stripe integration.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
