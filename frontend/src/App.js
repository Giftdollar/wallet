import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ForYou from "./pages/ForYou";
import Following from "./pages/Following";
import Profile from "./pages/Profile";
import Discover from "./pages/Discover";
import Messages from "./pages/Messages";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App bg-black text-white min-h-screen overflow-hidden">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<ForYou />} />
            <Route path="/following" element={<Following />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/profile/:username" element={<Profile />} />
          </Routes>
        </Layout>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;