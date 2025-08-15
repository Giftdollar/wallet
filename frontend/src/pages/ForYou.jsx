import React, { useState, useEffect, useRef } from "react";
import VideoCard from "../components/VideoCard";
import { mockTikTokVideos } from "../data/tiktokMockData";

const ForYou = () => {
  const [videos] = useState(mockTikTokVideos);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const scrollTop = containerRef.current.scrollTop;
        const videoHeight = window.innerHeight - 96; // Account for top and bottom bars
        const newIndex = Math.round(scrollTop / videoHeight);
        if (newIndex !== currentVideoIndex && newIndex >= 0 && newIndex < videos.length) {
          setCurrentVideoIndex(newIndex);
        }
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [currentVideoIndex, videos.length]);

  const scrollToVideo = (index) => {
    if (containerRef.current) {
      const videoHeight = window.innerHeight - 96;
      containerRef.current.scrollTo({
        top: index * videoHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div 
      ref={containerRef}
      className="h-full overflow-y-auto snap-y snap-mandatory scrollbar-hide"
      style={{ scrollBehavior: 'smooth' }}
    >
      {videos.map((video, index) => (
        <VideoCard
          key={video.id}
          video={video}
          isActive={index === currentVideoIndex}
          onVideoClick={() => scrollToVideo(index)}
        />
      ))}
    </div>
  );
};

export default ForYou;