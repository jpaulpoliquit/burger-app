import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { Card } from "@/components/ui/card";
import { Heart } from "lucide-react";

export function Favorites() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white pb-24">
      <Header showBack={false} title="Favorites" />
      
      <div className="flex flex-col items-center justify-center px-4 pt-32">
        <div className="mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-primary/10">
          <Heart className="h-16 w-16 text-primary" />
        </div>
        <h2 className="mb-2 text-2xl font-bold">No Favorites Yet</h2>
        <p className="text-center text-gray-600">
          Start adding your favorite burgers by tapping the heart icon!
        </p>
      </div>

      <BottomNav />
    </div>
  );
}


