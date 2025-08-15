import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { MoreHorizontal, Share, Plus, Grid, Heart, Bookmark } from "lucide-react";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { mockTikTokVideos } from "../data/tiktokMockData";

const Profile = () => {
  const { username } = useParams();
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState("videos");

  // Mock profile data - in real app this would come from API
  const profile = {
    username: "me",
    displayName: "Your Name",
    bio: "Creating amazing content ✨\nMusic • Dance • Comedy\n📧 contact@email.com",
    avatar: "https://picsum.photos/120/120?random=999",
    verified: false,
    followers: 125678,
    following: 456,
    likes: 2345678,
    videos: mockTikTokVideos.slice(0, 6)
  };

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="h-full overflow-y-auto bg-black">
      <div className="relative">
        {/* Profile Header */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-white text-lg font-medium">@{profile.username}</h1>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="text-white">
                <Share className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="flex items-start space-x-4 mb-6">
            <Avatar className="w-24 h-24">
              <AvatarImage src={profile.avatar} />
              <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white text-2xl">
                {profile.displayName[0]}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h2 className="text-white text-xl font-bold">
                  {profile.displayName}
                </h2>
                {profile.verified && (
                  <Badge className="bg-blue-500 text-white text-xs px-1 py-0">✓</Badge>
                )}
              </div>

              <div className="flex items-center space-x-6 mb-4">
                <div className="text-center">
                  <p className="text-white font-bold">
                    {formatNumber(profile.following)}
                  </p>
                  <p className="text-gray-400 text-sm">Following</p>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold">
                    {formatNumber(profile.followers)}
                  </p>
                  <p className="text-gray-400 text-sm">Followers</p>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold">
                    {formatNumber(profile.likes)}
                  </p>
                  <p className="text-gray-400 text-sm">Likes</p>
                </div>
              </div>

              {username !== "me" ? (
                <div className="flex items-center space-x-2">
                  <Button
                    className={`flex-1 font-medium ${
                      isFollowing
                        ? "bg-gray-800 text-white hover:bg-gray-700"
                        : "bg-red-500 text-white hover:bg-red-600"
                    }`}
                    onClick={() => setIsFollowing(!isFollowing)}
                  >
                    {isFollowing ? "Following" : "Follow"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-600 text-white hover:bg-gray-800"
                  >
                    Message
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  className="w-full border-gray-600 text-white hover:bg-gray-800"
                >
                  Edit Profile
                </Button>
              )}
            </div>
          </div>

          <div className="mb-6">
            <p className="text-white text-sm leading-relaxed whitespace-pre-line">
              {profile.bio}
            </p>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full bg-transparent border-b border-gray-800 rounded-none h-auto p-0">
            <TabsTrigger
              value="videos"
              className="flex-1 bg-transparent text-gray-400 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3"
            >
              <Grid className="h-4 w-4 mr-2" />
              Videos
            </TabsTrigger>
            <TabsTrigger
              value="liked"
              className="flex-1 bg-transparent text-gray-400 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3"
            >
              <Heart className="h-4 w-4 mr-2" />
              Liked
            </TabsTrigger>
            <TabsTrigger
              value="saved"
              className="flex-1 bg-transparent text-gray-400 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3"
            >
              <Bookmark className="h-4 w-4 mr-2" />
              Saved
            </TabsTrigger>
          </TabsList>

          <TabsContent value="videos" className="mt-0">
            <div className="grid grid-cols-3 gap-1 p-1">
              {profile.videos.map((video) => (
                <div
                  key={video.id}
                  className="aspect-[9/16] relative bg-gray-900 rounded-lg overflow-hidden cursor-pointer group"
                >
                  <img
                    src={video.thumbnail}
                    alt={video.description}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-colors"></div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-white text-xs font-medium line-clamp-2">
                      {video.description}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Heart className="h-3 w-3 text-white" />
                      <span className="text-white text-xs">
                        {formatNumber(video.likes)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {profile.videos.length === 0 && (
              <div className="text-center py-12">
                <Plus className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg mb-2">No videos yet</p>
                <p className="text-gray-500 text-sm">
                  Tap the + to create your first video
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="liked" className="mt-0">
            <div className="text-center py-12">
              <Heart className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg mb-2">No liked videos</p>
              <p className="text-gray-500 text-sm">
                Videos you like will appear here
              </p>
            </div>
          </TabsContent>

          <TabsContent value="saved" className="mt-0">
            <div className="text-center py-12">
              <Bookmark className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg mb-2">No saved videos</p>
              <p className="text-gray-500 text-sm">
                Videos you save will appear here
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;