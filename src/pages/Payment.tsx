import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function Payment() {
  const navigate = useNavigate();
  const [selectedPayment, setSelectedPayment] = useState<"credit" | "debit">("credit");
  const [saveCard, setSaveCard] = useState(true);

  const handlePayment = () => {
    // Show success message and redirect
    alert("Payment successful! 🎉");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white pb-8">
      <Header showBack={true} showSearch={false} />

      <div className="px-4">
        <h1 className="mb-6 text-2xl font-bold">Order summary</h1>

        {/* Order Details */}
        <div className="mb-6 space-y-4">
          <div className="flex justify-between">
            <span className="text-gray-600">Order</span>
            <span className="font-semibold">$16.48</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Taxes</span>
            <span className="font-semibold">$0.3</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Delivery fees</span>
            <span className="font-semibold">$1.5</span>
          </div>
          
          <Separator />
          
          <div className="flex justify-between text-lg">
            <span className="font-semibold">Total:</span>
            <span className="font-bold">$18.19</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Estimated delivery time:</span>
            <span className="font-medium">15 - 30mins</span>
          </div>
        </div>

        {/* Payment Methods */}
        <h2 className="mb-4 text-xl font-bold">Payment methods</h2>

        <div className="mb-6 space-y-3">
          <Card
            onClick={() => setSelectedPayment("credit")}
            className={`flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition-all ${
              selectedPayment === "credit" ? "border-primary bg-primary/5" : "border-gray-100"
            }`}
          >
            <div className="text-4xl">💳</div>
            <div className="flex-1">
              <div className="font-semibold">Credit card</div>
              <div className="text-sm text-gray-600">5105 **** **** 0505</div>
            </div>
            <div
              className={`h-5 w-5 rounded-full border-2 ${
                selectedPayment === "credit"
                  ? "border-primary bg-primary"
                  : "border-gray-300"
              } flex items-center justify-center`}
            >
              {selectedPayment === "credit" && (
                <div className="h-2 w-2 rounded-full bg-white"></div>
              )}
            </div>
          </Card>

          <Card
            onClick={() => setSelectedPayment("debit")}
            className={`flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition-all ${
              selectedPayment === "debit" ? "border-primary bg-primary/5" : "border-gray-100"
            }`}
          >
            <div className="text-4xl">💳</div>
            <div className="flex-1">
              <div className="font-semibold">Debit card</div>
              <div className="text-sm text-gray-600">3566 **** **** 0505</div>
            </div>
            <div
              className={`h-5 w-5 rounded-full border-2 ${
                selectedPayment === "debit"
                  ? "border-primary bg-primary"
                  : "border-gray-300"
              } flex items-center justify-center`}
            >
              {selectedPayment === "debit" && (
                <div className="h-2 w-2 rounded-full bg-white"></div>
              )}
            </div>
          </Card>
        </div>

        {/* Save Card Checkbox */}
        <div className="mb-8 flex items-center gap-3">
          <button
            onClick={() => setSaveCard(!saveCard)}
            className={`flex h-5 w-5 items-center justify-center rounded border-2 transition-colors ${
              saveCard ? "border-primary bg-primary" : "border-gray-300"
            }`}
          >
            {saveCard && <span className="text-xs text-white">✓</span>}
          </button>
          <span className="text-sm text-gray-700">
            Save card details for future payments
          </span>
        </div>

        {/* Payment Button */}
        <div className="flex gap-3">
          <div className="flex flex-col justify-center rounded-2xl bg-gray-50 px-6">
            <span className="text-xs text-gray-600">Total price</span>
            <span className="text-xl font-bold">$18.19</span>
          </div>
          <Button
            onClick={handlePayment}
            className="h-16 flex-1 rounded-2xl bg-primary text-base font-semibold hover:bg-primary/90"
          >
            Pay Now
          </Button>
        </div>
      </div>
    </div>
  );
}


