import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { CreditCard } from "lucide-react";

export default function RazorpayRedirectButton() {
  const [, setLocation] = useLocation();

  return (
    <div className="w-full px-4 fixed bottom-6 left-0 z-50">
      <Button
        onClick={() => setLocation("/razorpay-checkout")}
        className="bg-brand-blue hover:bg-brand-dark-blue text-white w-100 py-4 rounded-lg shadow-lg flex items-center justify-center gap-2"
      >
        Pay With Razorpay <CreditCard className="w-6 h-6" />
      </Button>
    </div>
  );
}
