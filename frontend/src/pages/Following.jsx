import React from "react";
import VideoCard from "../components/VideoCard";
import { mockTikTokVideos } from "../data/tiktokMockData";

const Following = () => {
  // Filter to show only verified creators for "Following" page
  const followingVideos = mockTikTokVideos.filter(video => video.user.verified);

  return (
    <div className="h-full overflow-y-auto snap-y snap-mandatory scrollbar-hide">
      {followingVideos.length > 0 ? (
        followingVideos.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            isActive={index === 0}
          />
        ))
      ) : (
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-2">No videos yet</h2>
            <p className="text-gray-400 mb-4">Follow some creators to see their videos here</p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium">
              Discover people
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Following;