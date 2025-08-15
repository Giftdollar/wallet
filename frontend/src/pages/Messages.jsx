import React, { useState } from "react";
import { Search, MoreHorizontal, Send } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState("");

  const conversations = [
    {
      id: 1,
      user: {
        username: "rickastley",
        displayName: "Rick Astley",
        avatar: "https://yt3.ggpht.com/a/AATXAJwFt03RAznOHkIkpKdxQFSWJF_5XmX4q7tVhw=s240-c-k-c0x00ffffff-no-rj",
        verified: true,
        online: true
      },
      lastMessage: "Thanks for the collaboration! 🎵",
      timestamp: "2m",
      unread: 2
    },
    {
      id: 2,
      user: {
        username: "psy",
        displayName: "PSY",
        avatar: "https://yt3.ggpht.com/a/AATXAJx2wWFe-gBR6lQhTSXD2LAoNZzfjjb3C4f_Gw=s240-c-k-c0x00ffffff-no-rj",
        verified: true,
        online: false
      },
      lastMessage: "Gangnam Style forever! 🐎",
      timestamp: "1h",
      unread: 0
    },
    {
      id: 3,
      user: {
        username: "adele",
        displayName: "Adele",
        avatar: "https://yt3.ggpht.com/a/AATXAJwOI7YqcmXJUU5nGvFMJM4Z8y7sGTfFJDxFjQ=s240-c-k-c0x00ffffff-no-rj",
        verified: true,
        online: true
      },
      lastMessage: "Hello from the other side 💕",
      timestamp: "3h",
      unread: 1
    }
  ];

  const messages = [
    {
      id: 1,
      senderId: 1,
      content: "Hey! Love your latest video! 🔥",
      timestamp: "10:30 AM",
      isMe: false
    },
    {
      id: 2,
      senderId: "me",
      content: "Thank you so much! 😊",
      timestamp: "10:32 AM",
      isMe: true
    },
    {
      id: 3,
      senderId: 1,
      content: "Would you like to collaborate on something?",
      timestamp: "10:35 AM",
      isMe: false
    },
    {
      id: 4,
      senderId: "me", 
      content: "Absolutely! I'd love to work together! ✨",
      timestamp: "10:37 AM",
      isMe: true
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Add message logic here
      setNewMessage("");
    }
  };

  return (
    <div className="h-full bg-black">
      {!selectedChat ? (
        // Chat List
        <div className="h-full">
          <div className="p-4 border-b border-gray-800">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search messages..."
                className="pl-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400 rounded-xl"
              />
            </div>
            <h1 className="text-white text-xl font-bold">Messages</h1>
          </div>

          <div className="overflow-y-auto">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className="flex items-center space-x-3 p-4 hover:bg-gray-900 cursor-pointer transition-colors"
                onClick={() => setSelectedChat(conversation)}
              >
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={conversation.user.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white">
                      {conversation.user.displayName[0]}
                    </AvatarFallback>
                  </Avatar>
                  {conversation.user.online && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-black rounded-full"></div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-1">
                    <p className="text-white font-medium truncate">
                      {conversation.user.displayName}
                    </p>
                    {conversation.user.verified && (
                      <Badge className="bg-blue-500 text-white text-xs px-1 py-0">✓</Badge>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm truncate">
                    {conversation.lastMessage}
                  </p>
                </div>

                <div className="flex flex-col items-end">
                  <p className="text-gray-400 text-xs mb-1">
                    {conversation.timestamp}
                  </p>
                  {conversation.unread > 0 && (
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">
                        {conversation.unread}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Chat View
        <div className="h-full flex flex-col">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                className="text-white"
                onClick={() => setSelectedChat(null)}
              >
                ←
              </Button>
              <Avatar className="w-10 h-10">
                <AvatarImage src={selectedChat.user.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white">
                  {selectedChat.user.displayName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center space-x-1">
                  <p className="text-white font-medium">
                    {selectedChat.user.displayName}
                  </p>
                  {selectedChat.user.verified && (
                    <Badge className="bg-blue-500 text-white text-xs px-1 py-0">✓</Badge>
                  )}
                </div>
                <p className="text-gray-400 text-sm">
                  {selectedChat.user.online ? "Active now" : "Last seen recently"}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-white">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-2xl ${
                    message.isMe
                      ? "bg-gradient-to-r from-pink-500 to-red-500 text-white"
                      : "bg-gray-800 text-white"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    message.isMe ? "text-pink-100" : "text-gray-400"
                  }`}>
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-gray-800">
            <div className="flex items-center space-x-2">
              <Input
                type="text"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1 bg-gray-900 border-gray-700 text-white placeholder-gray-400 rounded-full"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <Button
                size="sm"
                className="bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-full w-10 h-10 p-0"
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Messages;