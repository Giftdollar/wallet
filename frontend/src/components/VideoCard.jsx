import React, { useState, useRef } from "react";
import { Heart, MessageCircle, Share, Music, MoreHorizontal, Play, Pause } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";

const VideoCard = ({ video, isActive, onVideoClick }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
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
    <div className="relative w-full h-full snap-start flex items-center justify-center bg-black">
      {/* Video Background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full max-w-sm h-full bg-gray-900 rounded-2xl overflow-hidden">
          {/* YouTube Embed */}
          <iframe
            ref={videoRef}
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${video.videoUrl}?autoplay=0&mute=1&controls=0&rel=0&loop=1&playlist=${video.videoUrl}`}
            title={video.description}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full object-cover"
          ></iframe>
          
          {/* Play/Pause Overlay */}
          <div 
            className="absolute inset-0 flex items-center justify-center cursor-pointer z-10"
            onClick={handlePlayPause}
          >
            {!isPlaying && (
              <div className="bg-black bg-opacity-50 rounded-full p-4">
                <Play className="h-12 w-12 text-white fill-white" />
              </div>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="absolute right-3 bottom-20 flex flex-col items-center space-y-4 z-20">
            {/* Profile */}
            <div className="relative">
              <Avatar className="w-12 h-12 border-2 border-white">
                <AvatarImage src={video.user.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white">
                  {video.user.displayName[0]}
                </AvatarFallback>
              </Avatar>
              {!isFollowing && (
                <Button
                  size="sm"
                  className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-red-500 hover:bg-red-600 text-white p-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFollowing(true);
                  }}
                >
                  +
                </Button>
              )}
            </div>

            {/* Like */}
            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="sm"
                className={`rounded-full p-2 ${
                  isLiked ? "text-red-500" : "text-white"
                } hover:scale-110 transition-transform`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLiked(!isLiked);
                }}
              >
                <Heart className={`h-7 w-7 ${isLiked ? "fill-current" : ""}`} />
              </Button>
              <span className="text-white text-xs font-medium">
                {formatNumber(video.likes + (isLiked ? 1 : 0))}
              </span>
            </div>

            {/* Comment */}
            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="sm"
                className="text-white rounded-full p-2 hover:scale-110 transition-transform"
              >
                <MessageCircle className="h-7 w-7" />
              </Button>
              <span className="text-white text-xs font-medium">
                {formatNumber(video.comments)}
              </span>
            </div>

            {/* Share */}
            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="sm"
                className="text-white rounded-full p-2 hover:scale-110 transition-transform"
              >
                <Share className="h-7 w-7" />
              </Button>
              <span className="text-white text-xs font-medium">
                {formatNumber(video.shares)}
              </span>
            </div>

            {/* More Options */}
            <Button
              variant="ghost"
              size="sm"
              className="text-white rounded-full p-2 hover:scale-110 transition-transform"
            >
              <MoreHorizontal className="h-7 w-7" />
            </Button>

            {/* Music Note */}
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center animate-spin-slow">
              <Music className="h-5 w-5 text-white" />
            </div>
          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent z-20">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-white font-semibold">@{video.user.username}</span>
              {video.user.verified && (
                <Badge className="bg-blue-500 text-white text-xs px-1 py-0">✓</Badge>
              )}
            </div>
            
            <p className="text-white text-sm mb-2 leading-relaxed">
              {video.description}
            </p>

            {/* Hashtags */}
            <div className="flex flex-wrap gap-1 mb-3">
              {video.hashtags.map((tag, index) => (
                <span key={index} className="text-blue-400 text-sm">
                  {tag}
                </span>
              ))}
            </div>

            {/* Music Info */}
            <div className="flex items-center space-x-2 text-white text-sm">
              <Music className="h-4 w-4" />
              <span className="truncate">
                {video.music.title} - {video.music.artist}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;