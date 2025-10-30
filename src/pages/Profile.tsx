import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ChevronRight, Edit, LogOut, Settings, Lock } from "lucide-react";

export function Profile() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white pb-24">
      <div className="relative">
        <Header showBack={true} showSearch={false} />
        
        {/* Settings Icon */}
        <button className="absolute right-4 top-5">
          <Settings className="h-6 w-6" />
        </button>
      </div>

      {/* Profile Card */}
      <div className="relative px-4 pt-8">
        <Card className="rounded-3xl border-0 bg-white p-6 shadow-sm">
          {/* Avatar */}
          <div className="mb-6 flex justify-center">
            <Avatar className="h-32 w-32">
              <AvatarFallback className="bg-primary/10 text-4xl text-primary">
                SP
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Profile Fields */}
          <div className="space-y-4">
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-2 text-xs text-gray-600">
                Name
              </label>
              <div className="rounded-xl border border-gray-200 px-4 py-4">
                <p className="font-medium">Sophia Patel</p>
              </div>
            </div>

            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-2 text-xs text-gray-600">
                Email
              </label>
              <div className="rounded-xl border border-gray-200 px-4 py-4">
                <p className="font-medium">sophiapatel@gmail.com</p>
              </div>
            </div>

            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-2 text-xs text-gray-600">
                Delivery address
              </label>
              <div className="rounded-xl border border-gray-200 px-4 py-4">
                <p className="font-medium">123 Main St Apartment 4A, New York, NY</p>
              </div>
            </div>

            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-2 text-xs text-gray-600">
                Password
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-4">
                <Lock className="h-4 w-4 text-gray-400" />
                <p className="flex-1 font-medium">••••••••••••</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Menu Options */}
      <div className="space-y-3 px-4 pt-6">
        <button className="flex w-full items-center justify-between rounded-2xl bg-white px-6 py-4 shadow-sm transition-shadow hover:shadow-md">
          <span className="font-medium">Payment Details</span>
          <ChevronRight className="h-5 w-5 text-gray-400" />
        </button>
        
        <button className="flex w-full items-center justify-between rounded-2xl bg-white px-6 py-4 shadow-sm transition-shadow hover:shadow-md">
          <span className="font-medium">Order history</span>
          <ChevronRight className="h-5 w-5 text-gray-400" />
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 px-4 pt-8">
        <Button
          variant="outline"
          className="flex h-16 flex-1 items-center gap-2 rounded-2xl border-2"
        >
          <Edit className="h-5 w-5" />
          <span className="font-semibold">Edit Profile</span>
        </Button>
        
        <Button
          variant="outline"
          className="flex h-16 flex-1 items-center gap-2 rounded-2xl border-2 text-red-500 hover:text-red-600"
        >
          <span className="font-semibold">Log out</span>
          <LogOut className="h-5 w-5" />
        </Button>
      </div>

      <BottomNav />
    </div>
  );
}


