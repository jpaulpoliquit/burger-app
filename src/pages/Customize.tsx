import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Minus, Plus } from "lucide-react";

const toppings = [
  { id: "1", name: "Tomato", emoji: "🍅" },
  { id: "2", name: "Onions", emoji: "🧅" },
  { id: "3", name: "Pickles", emoji: "🥒" },
  { id: "4", name: "Bacons", emoji: "🥓" },
  { id: "5", name: "Cheese", emoji: "🧀" },
  { id: "6", name: "Mushroom", emoji: "🍄" },
  { id: "7", name: "Avocado", emoji: "🥑" },
];

const sides = [
  { id: "1", name: "Fries", emoji: "🍟" },
  { id: "2", name: "Coleslaw", emoji: "🥗" },
  { id: "3", name: "Salad", emoji: "🥬" },
  { id: "4", name: "Onion", emoji: "🧅" },
  { id: "5", name: "Mozzarella", emoji: "🧀" },
];

export function Customize() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [portion, setPortion] = useState(2);
  const [spicyLevel, setSpicyLevel] = useState(50);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [selectedSides, setSelectedSides] = useState<string[]>([]);

  const toggleTopping = (toppingId: string) => {
    setSelectedToppings((prev) =>
      prev.includes(toppingId)
        ? prev.filter((id) => id !== toppingId)
        : [...prev, toppingId]
    );
  };

  const toggleSide = (sideId: string) => {
    setSelectedSides((prev) =>
      prev.includes(sideId) ? prev.filter((id) => id !== sideId) : [...prev, sideId]
    );
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      <Header showBack={true} />

      <div className="px-4">
        {/* Product Preview */}
        <div className="mb-6 flex items-center gap-4">
          <div className="text-8xl">🍔</div>
          <div className="flex-1">
            <h2 className="mb-2 text-lg font-bold">
              Customize Your Burger to Your Tastes. Ultimate Experience
            </h2>
          </div>
        </div>

        {/* Spicy Level */}
        <div className="mb-6">
          <h3 className="mb-3 font-semibold">Spicy</h3>
          <input
            type="range"
            min="0"
            max="100"
            value={spicyLevel}
            onChange={(e) => setSpicyLevel(Number(e.target.value))}
            className="mb-2 h-2 w-full appearance-none rounded-full"
            style={{
              background: `linear-gradient(to right, #FF4D6D ${spicyLevel}%, #e5e7eb ${spicyLevel}%)`,
            }}
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>Mild</span>
            <span>Hot</span>
          </div>
        </div>

        {/* Portion */}
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-semibold">Portion</h3>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setPortion(Math.max(1, portion - 1))}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="text-xl font-semibold">{portion}</span>
            <button
              onClick={() => setPortion(portion + 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Toppings */}
        <div className="mb-6">
          <h3 className="mb-3 text-lg font-semibold">Toppings</h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {toppings.map((topping) => (
              <Card
                key={topping.id}
                onClick={() => toggleTopping(topping.id)}
                className={`relative flex min-w-[84px] cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 p-3 transition-all ${
                  selectedToppings.includes(topping.id)
                    ? "border-primary bg-primary/5"
                    : "border-gray-100"
                }`}
              >
                <div className="text-4xl">{topping.emoji}</div>
                <span className="text-xs font-medium">{topping.name}</span>
                {selectedToppings.includes(topping.id) && (
                  <div className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">
                    ✓
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Side Options */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-semibold">Side options</h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {sides.map((side) => (
              <Card
                key={side.id}
                onClick={() => toggleSide(side.id)}
                className={`relative flex min-w-[84px] cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 p-3 transition-all ${
                  selectedSides.includes(side.id)
                    ? "border-primary bg-primary/5"
                    : "border-gray-100"
                }`}
              >
                <div className="text-4xl">{side.emoji}</div>
                <span className="text-xs font-medium">{side.name}</span>
                {selectedSides.includes(side.id) && (
                  <div className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">
                    ✓
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Total and Order Button */}
        <div className="flex gap-3">
          <div className="flex flex-col justify-center rounded-2xl bg-gray-50 px-6">
            <span className="text-xs text-gray-600">Total</span>
            <span className="text-2xl font-bold">$16.49</span>
          </div>
          <Button
            onClick={() => navigate("/payment")}
            className="h-16 flex-1 rounded-2xl bg-primary text-base font-semibold hover:bg-primary/90"
          >
            ORDER NOW
          </Button>
        </div>
      </div>
    </div>
  );
}


