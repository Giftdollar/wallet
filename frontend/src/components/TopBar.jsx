import React, { useState } from "react";
import { Search, Plus } from "lucide-react";
import { Button } from "./ui/button";

const TopBar = () => {
  const [activeTab, setActiveTab] = useState("foryou");

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-90 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3">
        <Button variant="ghost" size="sm" className="text-white">
          <Search className="h-6 w-6" />
        </Button>
        
        <div className="flex items-center space-x-8">
          <button
            className={`text-lg font-semibold transition-colors ${
              activeTab === "following" 
                ? "text-white" 
                : "text-gray-400"
            }`}
            onClick={() => setActiveTab("following")}
          >
            Following
          </button>
          <button
            className={`text-lg font-semibold transition-colors relative ${
              activeTab === "foryou" 
                ? "text-white" 
                : "text-gray-400"
            }`}
            onClick={() => setActiveTab("foryou")}
          >
            For You
            {activeTab === "foryou" && (
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-white rounded-full"></div>
            )}
          </button>
        </div>

        <Button variant="ghost" size="sm" className="text-white">
          <Plus className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
};

export default TopBar;