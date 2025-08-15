import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import Navigation from "../components/navigation";
import Footer from "../components/footer";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const RAZORPAY_KEY_ID = "rzp_live_IyiMAf4oQTSFO8";

export function RazorpayCheckout() {
  const [amount, setAmount] = useState<number>(500);
  const [email, setEmail] = useState<string>("");
  const [isRazorpayLoaded, setIsRazorpayLoaded] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");

  useEffect(() => {
    const loadRazorpay = () => {
      if (document.getElementById("razorpay-script")) {
        setIsRazorpayLoaded(true);
        return;
      }
      const script = document.createElement("script");
      script.id = "razorpay-script";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => setIsRazorpayLoaded(true);
      document.body.appendChild(script);
    };

    loadRazorpay();
  }, []);

  const handlePayment = () => {
    if (!isRazorpayLoaded) {
      setStatusMessage("Razorpay script not loaded yet.");
      setStatusType("error");
      return;
    }

    if (amount <= 0 || !email) {
      setStatusMessage("Please enter a valid amount and email.");
      setStatusType("error");
      return;
    }

    const options = {
      key: RAZORPAY_KEY_ID,
      amount: amount * 100,
      currency: "INR",
      name: "ASHUSENSE",
      description: "Payment",
      image: "https://your-website.com/logo.png",
      prefill: { email },
      theme: { color: "#1E3A8A" },
      handler: (response: any) => {
        setStatusMessage(
          `✅ Payment successful! Payment ID: ${response.razorpay_payment_id}. Please take a screenshot and send it to WhatsApp +91XXXXXXXXXX.`
        );
        setStatusType("success");
      },
      modal: {
        ondismiss: () => {
          setStatusMessage("Payment cancelled.");
          setStatusType("error");
        },
      },
    };

    try {
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      setStatusMessage("Could not open payment gateway. Please try again.");
      setStatusType("error");
    }
  };

  return (
    <>
    <Navigation />
   <div className="max-w-md mx-auto p-6 rounded-xl shadow-lg bg-white my-20">

      <h2 className="text-xl font-semibold mb-2">Pay Now</h2>
      <p className="text-sm text-gray-600 mb-4">
        Enter your details to proceed with the payment.
      </p>

      <div className="grid gap-4 mb-4">
        <div className="grid grid-cols-4 items-center gap-2">
          <Label htmlFor="amount" className="text-right font-medium">
            Amount (₹)
          </Label>
          <Input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="col-span-3"
          />
        </div>

        <div className="grid grid-cols-4 items-center gap-2">
          <Label htmlFor="email" className="text-right font-medium">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="col-span-3"
          />
        </div>

        {statusMessage && (
          <div
            className={`text-sm p-2 rounded-md font-medium ${
              statusType === "success"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {statusMessage}
          </div>
        )}
      </div>

      <Button
        onClick={handlePayment}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold mb-2"
        disabled={!isRazorpayLoaded || !amount || !email}
      >
        {isRazorpayLoaded ? "Pay with Razorpay" : "Loading..."}
      </Button>
    </div>
    <Footer />
    </>
   
  );
}
