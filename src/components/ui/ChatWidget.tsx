"use client";

import { useState } from "react";
import Chatbot from "react-chatbot-kit";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import "react-chatbot-kit/build/main.css";

import config from "@/chatbot/config";
import ActionProvider from "@/chatbot/ActionProvider";
import MessageParser from "@/chatbot/MessageParser";

// Custom styles to inject into global
const chatbotStyles = `
  .react-chatbot-kit-chat-container {
    width: 380px !important;
    border-radius: 24px !important;
    overflow: hidden !important;
    box-shadow: 0 20px 50px rgba(0,0,0,0.1) !important;
    border: 1px solid #f1f5f9 !important;
  }
  .react-chatbot-kit-chat-header {
    background-color: #2563eb !important;
    padding: 20px !important;
    font-weight: bold !important;
    font-size: 1.1rem !important;
  }
  .react-chatbot-kit-chat-bot-message {
    background-color: #2563eb !important;
    font-size: 0.9rem !important;
    border-radius: 16px !important;
    border-top-left-radius: 4px !important;
  }
  .react-chatbot-kit-chat-bot-message-arrow {
    border-right: 8px solid #2563eb !important;
  }
  .react-chatbot-kit-user-chat-message-container {
    font-size: 0.9rem !important;
  }
  .react-chatbot-kit-user-chat-message {
     border-radius: 16px !important;
     border-top-right-radius: 4px !important;
  }
  .react-chatbot-kit-chat-input {
    border-radius: 12px !important;
    margin: 10px !important;
    padding: 12px !important;
    border: 1px solid #e2e8f0 !important;
    width: calc(100% - 20px) !important;
  }
`;

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      <style>{chatbotStyles}</style>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="mb-4"
          >
            <Chatbot
              config={config}
              messageParser={MessageParser}
              actionProvider={ActionProvider}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-[#2563eb] text-white rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 relative"
      >
        <span className="sr-only">Toggle AI Assistant</span>
        {isOpen ? (
          <ChevronDown size={28} />
        ) : (
          <div className="relative">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5L2 22l5.001-1.339c1.468.847 3.171 1.339 4.999 1.339 5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.477 0-2.854-.396-4.041-1.083l-2.614.701.7-2.613A7.954 7.954 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
              <rect x="7" y="10" width="10" height="2" rx="1" fill="white" />
              <path d="M9 15c1 1.5 3.5 1.5 4.5 0" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
            <div className="absolute -top-3 -right-3 w-5 h-5 bg-[#ef4444] text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">1</div>
          </div>
        )}
      </button>
    </div>
  );
};
