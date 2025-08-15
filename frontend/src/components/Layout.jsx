import React from "react";
import BottomNavigation from "./BottomNavigation";
import TopBar from "./TopBar";

const Layout = ({ children }) => {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <TopBar />
      <main className="pt-16 pb-20 h-full">
        {children}
      </main>
      <BottomNavigation />
    </div>
  );
};

export default Layout;