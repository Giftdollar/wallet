import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Home, Search, Plus, MessageCircle, User } from "lucide-react";
import { Button } from "./ui/button";

const BottomNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Search, label: "Discover", path: "/discover" },
    { icon: Plus, label: "Create", path: "/create", special: true },
    { icon: MessageCircle, label: "Messages", path: "/messages" },
    { icon: User, label: "Profile", path: "/profile/me" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => (
          <Button
            key={item.path}
            variant="ghost"
            size="sm"
            className={`flex flex-col items-center space-y-1 px-2 py-2 ${
              item.special
                ? "bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg"
                : location.pathname === item.path
                ? "text-white"
                : "text-gray-400"
            }`}
            onClick={() => navigate(item.path)}
          >
            <item.icon className={`h-6 w-6 ${item.special ? "h-5 w-5" : ""}`} />
            <span className="text-xs">{item.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default BottomNavigation;