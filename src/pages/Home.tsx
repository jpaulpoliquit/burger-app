import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { Card } from "@/components/ui/card";
import { Heart, Star, Search, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "Combos", "Sliders", "Classic"];

const mockBurgers = [
  {
    id: "1",
    name: "Cheeseburger",
    subtitle: "Wendy's Burger",
    price: 8.24,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop",
    category: "Classic"
  },
  {
    id: "2",
    name: "Hamburger",
    subtitle: "Veggie Burger",
    price: 9.99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=300&h=300&fit=crop",
    category: "Veggie"
  },
  {
    id: "3",
    name: "Hamburger",
    subtitle: "Chicken Burger",
    price: 12.48,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=300&h=300&fit=crop",
    category: "Chicken"
  },
  {
    id: "4",
    name: "Hamburger",
    subtitle: "Fried Chicken Burger",
    price: 26.99,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1562547846-97b6e5fc5f77?w=300&h=300&fit=crop",
    category: "Classic"
  },
];

export function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white pb-28 dark:bg-gray-900">
      <Header />
      
      {/* Search Bar */}
      <div className="px-5 pt-8">
        <div className="flex gap-3">
          <div className="flex flex-1 items-center gap-4 rounded-[20px] bg-white px-5 py-4 shadow-[0px_4px_19px_rgba(0,0,0,0.15)] dark:bg-gray-800 dark:shadow-none">
            <Search className="h-6 w-6 text-gray-400 dark:text-gray-500" />
            <span className="font-roboto text-lg font-medium text-[#3c2f2f] dark:text-gray-200">Search</span>
          </div>
          <button className="flex h-[60px] w-[60px] items-center justify-center rounded-[20px] bg-[#ef2a39] shadow-[0px_4px_19px_rgba(0,0,0,0.15)] transition-transform active:scale-95 dark:shadow-none">
            <SlidersHorizontal className="h-6 w-6 text-white" />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="overflow-x-auto px-5 pt-8 scrollbar-hide">
        <div className="flex gap-3.5">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "h-[50px] whitespace-nowrap rounded-[20px] px-7 font-inter text-base font-medium transition-all",
                selectedCategory === category
                  ? "bg-[#ef2a39] text-white shadow-[0px_10px_18px_-1px_rgba(0,0,0,0.25)] dark:shadow-none"
                  : "bg-gray-100 text-[#6a6a6a] dark:bg-gray-800 dark:text-gray-400"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Burger Grid */}
      <div className="grid grid-cols-2 gap-5 px-5 pt-10 pb-4">
        {mockBurgers.map((burger) => (
          <Card
            key={burger.id}
            onClick={() => navigate(`/product/${burger.id}`)}
            className="relative cursor-pointer overflow-hidden rounded-[20px] border-0 bg-white p-0 shadow-[0px_6px_17px_rgba(0,0,0,0.13)] transition-shadow hover:shadow-lg dark:bg-gray-800 dark:shadow-none"
          >
            {/* Heart Icon */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="absolute right-3 top-[156px] z-10 transition-transform active:scale-90"
            >
              <Heart className="h-6 w-6 text-gray-400 hover:fill-red-500 hover:text-red-500 dark:text-gray-500" />
            </button>
            
            {/* Burger Image */}
            <div className="relative h-[122px] overflow-hidden">
              <img 
                src={burger.image} 
                alt={burger.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            
            {/* Content */}
            <div className="px-3 pb-4 pt-2">
              <h3 className="mb-0 font-roboto text-base font-semibold leading-tight text-[#3c2f2f] dark:text-gray-100">
                {burger.name}
              </h3>
              <p className="mb-3 font-roboto text-base font-normal leading-tight text-[#3c2f2f] dark:text-gray-300">
                {burger.subtitle}
              </p>
              
              {/* Rating */}
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#fbbf24] text-[#fbbf24]" />
                <span className="font-roboto text-base font-medium text-[#3c2f2f] dark:text-gray-200">{burger.rating}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}

