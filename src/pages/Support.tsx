import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";

const mockMessages = [
  { id: 1, from: "support", text: "Hi, how can I help you?", time: "10:30 AM" },
  {
    id: 2,
    from: "user",
    text: "Hello, I ordered two fried chicken burgers. can I know how much time it will get to arrive?",
    time: "10:32 AM",
  },
  { id: 3, from: "support", text: "Ok, please let me check!", time: "10:33 AM" },
  { id: 4, from: "user", text: "Sure...", time: "10:34 AM" },
  {
    id: 5,
    from: "support",
    text: "It'll get 25 minutes to arrive to your address",
    time: "10:35 AM",
  },
  { id: 6, from: "user", text: "Ok, thanks you for your support", time: "10:36 AM" },
];

export function Support() {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      // Handle send message
      setMessage("");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white pb-24">
      <Header showBack={true} showSearch={false} />

      {/* Chat Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto px-4 pt-6">
        {mockMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.from === "user" ? "flex-row-reverse" : ""}`}
          >
            <Avatar className="h-12 w-12 flex-shrink-0">
              <AvatarFallback className={msg.from === "support" ? "bg-gray-100" : "bg-primary/10"}>
                {msg.from === "support" ? "👤" : "SP"}
              </AvatarFallback>
            </Avatar>
            
            <div
              className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                msg.from === "user"
                  ? "rounded-tr-none bg-primary/10"
                  : "rounded-tl-none bg-gray-100"
              }`}
            >
              <p className="text-sm leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
        
        <div className="text-center text-xs text-gray-400">26 minutes ago</div>
      </div>

      {/* Input Area */}
      <div className="px-4 pt-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type here..."
              className="h-16 rounded-2xl border-2 pr-16"
            />
          </div>
          <Button
            onClick={handleSend}
            size="icon"
            className="h-16 w-16 rounded-2xl bg-primary hover:bg-primary/90"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}


