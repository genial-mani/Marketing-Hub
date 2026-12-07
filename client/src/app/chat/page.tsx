'use client';

import React, { useContext, useEffect, useRef, useState } from "react";
import { UserContext } from "@/Context/UserContext";
import { useRouter } from "next/navigation";
import axios from "axios";
import Conversation from "@/Components/Chat/Conversation";
import Chatbox from "@/Components/Chat/Chatbox";
import { io, Socket } from "socket.io-client";
import Loader from "@/Components/Loader";
import { Badge } from "@/Components/ui/badge";
import { IconMessageDots, IconSparkles } from "@/Components/Icons";

export default function ChatPage() {
  const [chats, setChats] = useState<any[]>([]);
  const [currentChat, setCurrentChat] = useState<any>(null);
  const [onlineUsers, setOnlineUsers] = useState<any[]>([]);
  const [sendMessage, setSendMessage] = useState<any>(null);
  const [recieveMessage, setRecieveMessage] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { currentUser } = useContext(UserContext) || {};
  const token = currentUser?.token;
  const router = useRouter();

  const socket = useRef<Socket | null>(null);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';
  const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:8800";

  // send msg to socket server
  useEffect(() => {
    if (sendMessage !== null && socket.current) {
      socket.current.emit("send-message", sendMessage);
    }
  }, [sendMessage]);

  useEffect(() => {
    if (!currentUser?.id) return;

    socket.current = io(socketUrl);
    socket.current.emit("new-user-add", currentUser?.id);
    socket.current.on("get-users", (users) => {
      setOnlineUsers(users);
    });

    socket.current.on("recieve-mesage", (data) => {
      setRecieveMessage(data);
    });

    socket.current.on("recieve-message", (data) => {
      setRecieveMessage(data);
    });

    return () => {
      if (socket.current) {
        socket.current.disconnect();
      }
    };
  }, [currentUser?.id, socketUrl]);

  useEffect(() => {
    const getChats = async () => {
      try {
        if (!currentUser?.id) return;
        setIsLoading(true);
        const response = await axios.get(
          `${baseUrl}/chat/${currentUser?.id}`,
          {
            headers: { Authorization: `Bearer ${currentUser?.token}` },
          }
        );
        const data = Array.isArray(response?.data) ? response.data : [];
        setChats(data);
        if (data.length > 0 && !currentChat) {
          setCurrentChat(data[0]);
        }
        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setIsLoading(false);
      }
    };
    getChats();
  }, [currentUser?.id, currentUser?.token, baseUrl]);

  const checkOnlineStatus = (chat: any) => {
    const chatMember = chat?.members?.find((id: string) => id !== currentUser?.id);
    const online = onlineUsers.find((user) => user.userId === chatMember);
    return Boolean(online);
  };

  useEffect(() => {
    if (!currentUser && !token) {
      router.push("/login");
    }
  }, [currentUser, token, router]);

  if (isLoading && (!chats || chats.length === 0)) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 h-[calc(100vh-76px)]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-full">
        {/* Left: Chat List Panel */}
        <div className="md:col-span-4 lg:col-span-4 rounded-3xl border border-border/80 bg-card/90 p-4 flex flex-col shadow-sm backdrop-blur-md overflow-hidden">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-border/60">
            <div className="flex items-center gap-2">
              <IconMessageDots size={18} className="text-sunset-500" />
              <h2 className="text-sm font-bold text-foreground">
                Active Discussions
              </h2>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
              {chats.length}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
            {chats.length > 0 ? (
              chats.map((chat, index) => (
                <div key={chat._id || index} onClick={() => setCurrentChat(chat)}>
                  <Conversation
                    currentUser={currentUser}
                    chat={chat}
                    online={checkOnlineStatus(chat)}
                    isActive={currentChat?._id === chat._id}
                  />
                </div>
              ))
            ) : (
              <div className="text-center py-12 px-4 text-xs text-muted-foreground">
                No active conversations yet. Visit a creator or brand profile to initiate a direct proposal discussion.
              </div>
            )}
          </div>
        </div>

        {/* Right: Active Chatbox */}
        <div className="md:col-span-8 lg:col-span-8 h-full rounded-3xl overflow-hidden">
          {currentChat ? (
            <Chatbox
              key={currentChat._id}
              chat={currentChat}
              currentUser={currentUser?.id}
              authToken={currentUser?.token}
              setSendMessage={setSendMessage}
              recieveMessage={recieveMessage}
              checkOnlineStatus={checkOnlineStatus}
            />
          ) : (
            <div className="h-full rounded-3xl border border-border/80 bg-card/60 flex flex-col items-center justify-center text-center p-6 space-y-3">
              <IconSparkles size={36} className="text-muted-foreground/60" />
              <h3 className="text-base font-bold text-foreground">
                Select a conversation
              </h3>
              <p className="text-xs text-muted-foreground max-w-xs">
                Pick a thread from the left panel to review contract deliverables, campaign scopes, and negotiate terms.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
