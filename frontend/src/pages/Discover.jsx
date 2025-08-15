import React, { useState } from "react";
import { Search, TrendingUp, Hash, Music, Gamepad2, Heart } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { mockTikTokVideos } from "../data/tiktokMockData";

const Discover = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const trendingHashtags = [
    { tag: "#fyp", count: "125.2B", icon: TrendingUp },
    { tag: "#viral", count: "89.5B", icon: TrendingUp },
    { tag: "#dance", count: "67.8B", icon: Music },
    { tag: "#comedy", count: "54.3B", icon: Heart },
    { tag: "#music", count: "98.7B", icon: Music },
    { tag: "#gaming", count: "43.2B", icon: Gamepad2 },
    { tag: "#food", count: "76.1B", icon: Heart },
    { tag: "#travel", count: "32.9B", icon: TrendingUp },
  ];

  const categories = [
    { name: "Trending", color: "bg-gradient-to-r from-pink-500 to-red-500" },
    { name: "Music", color: "bg-gradient-to-r from-purple-500 to-blue-500" },
    { name: "Dance", color: "bg-gradient-to-r from-green-500 to-teal-500" },
    { name: "Comedy", color: "bg-gradient-to-r from-yellow-500 to-orange-500" },
    { name: "Gaming", color: "bg-gradient-to-r from-indigo-500 to-purple-500" },
    { name: "Food", color: "bg-gradient-to-r from-red-500 to-pink-500" },
  ];

  const discoverUsers = [
    {
      username: "tiktoker1",
      displayName: "Amazing Creator",
      followers: "2.3M",
      avatar: "https://picsum.photos/80/80?random=10",
      verified: true
    },
    {
      username: "tiktoker2", 
      displayName: "Dance Master",
      followers: "1.8M",
      avatar: "https://picsum.photos/80/80?random=11",
      verified: true
    },
    {
      username: "tiktoker3",
      displayName: "Comedy Queen",
      followers: "3.1M", 
      avatar: "https://picsum.photos/80/80?random=12",
      verified: true
    },
  ];

  return (
    <div className="h-full overflow-y-auto bg-black">
      <div className="p-4 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search users, hashtags, sounds..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400 rounded-xl h-12"
          />
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-white text-lg font-bold mb-3">Categories</h2>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category, index) => (
              <Button
                key={category.name}
                className={`${category.color} text-white font-medium h-12 rounded-xl`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Trending Hashtags */}
        <div>
          <h2 className="text-white text-lg font-bold mb-3">Trending Hashtags</h2>
          <div className="space-y-2">
            {trendingHashtags.map((hashtag, index) => (
              <div
                key={hashtag.tag}
                className="flex items-center justify-between p-3 bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Hash className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{hashtag.tag}</p>
                    <p className="text-gray-400 text-sm">{hashtag.count} views</p>
                  </div>
                </div>
                <hashtag.icon className="h-5 w-5 text-gray-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Users */}
        <div>
          <h2 className="text-white text-lg font-bold mb-3">Suggested for you</h2>
          <div className="space-y-3">
            {discoverUsers.map((user, index) => (
              <div
                key={user.username}
                className="flex items-center justify-between p-3 bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={user.avatar}
                    alt={user.displayName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center space-x-1">
                      <p className="text-white font-medium">{user.displayName}</p>
                      {user.verified && (
                        <Badge className="bg-blue-500 text-white text-xs px-1 py-0">✓</Badge>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm">@{user.username}</p>
                    <p className="text-gray-400 text-sm">{user.followers} followers</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  className="bg-red-500 hover:bg-red-600 text-white px-6"
                >
                  Follow
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Sounds */}
        <div>
          <h2 className="text-white text-lg font-bold mb-3">Trending Sounds</h2>
          <div className="space-y-2">
            {mockTikTokVideos.slice(0, 5).map((video, index) => (
              <div
                key={video.id}
                className="flex items-center justify-between p-3 bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Music className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{video.music.title}</p>
                    <p className="text-gray-400 text-sm">{video.music.artist}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-sm">{formatNumber(video.views)} videos</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

export default Discover;