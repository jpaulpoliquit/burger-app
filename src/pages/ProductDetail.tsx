import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Star, Minus, Plus } from "lucide-react";
import { useState } from "react";

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [portion, setPortion] = useState(2);
  const [spicyLevel, setSpicyLevel] = useState(50);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header with Back and Search */}
      <div className="flex items-center justify-between px-3 pt-6 pb-2">
        <button
          onClick={() => navigate(-1)}
          className="flex h-7 w-7 items-center justify-center transition-transform active:scale-90"
        >
          <ArrowLeft className="h-7 w-7 text-[#3c2f2f] dark:text-gray-200" />
        </button>
        <button className="flex h-5 w-5 items-center justify-center">
          <Search className="h-5 w-5 text-[#3c2f2f] dark:text-gray-200" />
        </button>
      </div>

      {/* Product Image with Shadow */}
      <div className="relative px-10 pt-2 pb-12">
        <div className="relative">
          {/* Shadow ellipse */}
          <div className="absolute bottom-0 left-1/2 h-7 w-[268px] -translate-x-1/2 rounded-full bg-gradient-to-b from-gray-300/40 to-transparent blur-xl" />
          {/* Burger Image */}
          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=600&fit=crop"
            alt="Cheeseburger"
            className="relative z-10 h-[355px] w-full object-contain drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Product Info */}
      <div className="px-5">
        <h1 className="mb-2 w-[362px] font-roboto text-[25px] font-semibold leading-[1.35] text-[#3c2f2f] dark:text-gray-100">
          Cheeseburger Wendy's Burger
        </h1>
        
        <div className="mb-5 flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-[#fbbf24] text-[#fbbf24]" />
            <span className="font-roboto text-[15px] font-medium text-gray-500 dark:text-gray-400">4.9</span>
          </div>
          <div className="h-3 w-[1px] bg-gray-300 dark:bg-gray-700" />
          <span className="font-roboto text-[15px] font-medium text-gray-500 dark:text-gray-400">26 mins</span>
        </div>

        <p className="mb-8 w-[392px] font-roboto text-base font-normal leading-[1.465] text-[#6a6a6a] dark:text-gray-400">
          The Cheeseburger Wendy's Burger is a classic fast food burger that packs a punch of 
          flavor in every bite. Made with a juicy beef patty cooked to perfection, it's topped 
          with melted American cheese, crispy lettuce, ripe tomato, and crunchy pickles.
        </p>

        {/* Spicy and Portion Row */}
        <div className="mb-8 flex items-start justify-between">
          {/* Spicy Level */}
          <div className="flex-1">
            <h3 className="mb-4 font-roboto text-[14px] font-medium text-[#3c2f2f] dark:text-gray-200">Spicy</h3>
            <div className="relative w-[165px]">
              <input
                type="range"
                min="0"
                max="100"
                value={spicyLevel}
                onChange={(e) => setSpicyLevel(Number(e.target.value))}
                className="spicy-slider mb-3 h-1 w-full cursor-pointer appearance-none rounded-full"
                style={{
                  background: `linear-gradient(to right, #1cc019 0%, #ef2a39 100%)`
                }}
              />
              <div className="flex justify-between text-xs">
                <span className="font-roboto text-[12px] font-medium text-[#1cc019]">Mild</span>
                <span className="font-roboto text-[12px] font-medium text-[#ef2a39]">Hot</span>
              </div>
            </div>
          </div>

          {/* Portion */}
          <div className="flex flex-col items-end">
            <h3 className="mb-3 font-roboto text-[14px] font-medium text-[#3c2f2f] dark:text-gray-200">Portion</h3>
            <div className="flex items-center gap-3.5">
              <button
                onClick={() => setPortion(Math.max(1, portion - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-gray-300 transition-transform active:scale-90 dark:border-gray-700"
              >
                <Minus className="h-5 w-5 text-[#3c2f2f] dark:text-gray-300" strokeWidth={2.5} />
              </button>
              <span className="font-inter text-lg font-medium text-[#3c2f2f] dark:text-gray-200">{portion}</span>
              <button
                onClick={() => setPortion(portion + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#ef2a39] shadow-[0px_7px_13px_rgba(255,153,0,0.31)] transition-transform active:scale-90 dark:shadow-none"
              >
                <Plus className="h-5 w-5 text-white" strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pb-6">
          <div className="flex h-[70px] w-[104px] items-center justify-center rounded-[20px] bg-[#ef2a39] shadow-[0px_9px_30px_rgba(0,0,0,0.25)] dark:shadow-none">
            <span className="font-roboto text-[22px] font-semibold leading-[1.35] text-white">$8.24</span>
          </div>
          <button
            onClick={() => navigate(`/customize/${id}`)}
            className="flex h-[70px] flex-1 items-center justify-center rounded-[20px] bg-[#3c2f2f] shadow-[0px_9px_30px_rgba(0,0,0,0.25)] transition-transform active:scale-[0.98] dark:bg-gray-700 dark:shadow-none"
          >
            <span className="font-inter text-lg font-semibold text-white">ORDER NOW</span>
          </button>
        </div>
      </div>
    </div>
  );
}

