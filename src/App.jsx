import "./App.css";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "./components/CheckoutForm";

const stripePromise = loadStripe(
  "pk_test_51OTjURBQWp069pqTmqhKZHNNd3kMf9TTynJtLJQIJDOSYcGM7xz3DabzCzE7bTxvuYMY0IX96OHBjsysHEKIrwCK006Mu7mKw8",
);

const defaultOptions = {
  appearance: {
    theme: "stripe",
    variables: {
      colorPrimary: "#0066cc",
      colorBackground: "#f6f9fc",
      colorText: "#30313d",
      colorDanger: "#df1b41",
      fontFamily: "Ideal Sans, system-ui, sans-serif",
      spacingUnit: "4px",
      borderRadius: "4px",
    },
  },
};

function App() {
  return (
    <Elements stripe={stripePromise} options={defaultOptions}>
      <div className="min-h-screen flex items-center justify-center bg-gray-150">
        <CheckoutForm />
      </div>
    </Elements>
  );
}

export default App;
