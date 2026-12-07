'use client';

import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import moment from "moment";
import dynamic from 'next/dynamic';
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { IconSend, IconUsers, IconMessageDots } from "../Icons";

const EmojiInput: any = dynamic(() => import("react-input-emoji"), { ssr: false });

interface ChatboxProps {
  chat: any;
  currentUser: any;
  setSendMessage: (msg: any) => void;
  recieveMessage: any;
  authToken: any;
  checkOnlineStatus: (chat: any) => boolean;
}

const Chatbox: React.FC<ChatboxProps> = ({
  chat,
  currentUser,
  setSendMessage,
  recieveMessage,
  authToken,
  checkOnlineStatus,
}) => {
  const [userData, setUserData] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (recieveMessage !== null && recieveMessage.chatId === chat?._id) {
      setMessages((prevMessages) => [...prevMessages, recieveMessage]);
    }
  }, [recieveMessage, chat?._id]);

  useEffect(() => {
    const userId = chat?.members?.find((id: string) => id !== currentUser);
    const getUserData = async () => {
      try {
        if (!userId) return;
        const response = await axios.get(`${baseUrl}/users/${userId}`);
        setUserData(response?.data?.user);
      } catch (error) {
        console.error(error);
      }
    };
    if (chat) getUserData();
  }, [currentUser, chat, baseUrl]);

  useEffect(() => {
    const getMessages = async () => {
      try {
        if (!chat?._id) return;
        const response = await axios.get(
          `${baseUrl}/message/${chat._id}`,
          {
            headers: { Authorization: `Bearer ${authToken}` },
          }
        );
        const data = Array.isArray(response?.data) ? response.data : [];
        setMessages(data);
      } catch (error) {
        console.error(error);
      }
    };
    if (chat) getMessages();
  }, [chat, authToken, baseUrl]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleChangeInput = (text: string) => {
    setNewMessage(text);
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newMessage.trim()) return;

    const message = {
      senderId: currentUser,
      text: newMessage.trim(),
      chatId: chat._id,
    };

    try {
      const response = await axios.post(
        `${baseUrl}/message`,
        message,
        {
          headers: { Authorization: `Bearer ${authToken}` },
        }
      );
      const data = response?.data;
      setMessages((prevMessages) => [...prevMessages, data]);
      setNewMessage("");
    } catch (error) {
      console.error(error);
    }

    const recieverId = chat?.members?.find((id: string) => id !== currentUser);
    setSendMessage({ ...message, recieverId });
  };

  const partnerName = userData?.name || userData?.businessName || userData?.username || "Collaborator";
  const isOnline = checkOnlineStatus(chat);

  return (
    <div className="flex flex-col h-full rounded-2xl bg-card border border-border/70 overflow-hidden shadow-sm">
      {/* Chat Header */}
      <div className="px-5 py-3.5 border-b border-border/60 bg-muted/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-10 w-10 border border-border">
              <AvatarImage src={userData?.profilePicture} />
              <AvatarFallback className="font-bold text-xs">
                {partnerName[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {isOnline && (
              <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-card" />
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-foreground">
              {partnerName}
            </h3>
            <span className="text-[11px] text-muted-foreground">
              @{userData?.username || "partner"} &bull; {isOnline ? <span className="text-emerald-400 font-semibold">Active Now</span> : "Offline"}
            </span>
          </div>
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sunset-500/10 text-sunset-500 border border-sunset-500/20">
          Escrow Workspace
        </span>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
        {messages.map((message, index) => {
          const isOwn = message?.senderId === currentUser;

          return (
            <div
              key={index}
              className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 space-y-1 shadow-sm ${
                  isOwn
                    ? "bg-gradient-to-r from-sunset-500 to-sunset-600 text-white rounded-br-none"
                    : "bg-muted/80 text-foreground border border-border/70 rounded-bl-none"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {message?.text}
                </p>
                <p className={`text-[10px] text-right ${isOwn ? "text-white/70" : "text-muted-foreground"}`}>
                  {moment(message?.createdAt).format("h:mm A")}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={scrollRef} />
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSend} className="p-3 border-t border-border/60 bg-muted/20 flex items-center gap-2">
        <div className="flex-1">
          <EmojiInput
            value={newMessage}
            onChange={handleChangeInput}
            cleanOnEnter
            onEnter={() => handleSend()}
            placeholder="Type your message or proposal..."
          />
        </div>
        <button
          type="submit"
          disabled={!newMessage.trim()}
          className="p-2.5 rounded-xl bg-gradient-to-r from-sunset-500 to-sunset-600 text-white hover:from-sunset-400 transition-all disabled:opacity-40 shadow-glow"
          aria-label="Send message"
        >
          <IconSend size={18} />
        </button>
      </form>
    </div>
  );
};

export default Chatbox;
