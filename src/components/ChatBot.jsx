import React, { useState, useEffect, useRef } from "react";
import { Send, Mic, Bot, User, Loader, X, Hand } from "lucide-react";
import IndiaVerseBrand from "./IndiaVerseBrand";
import { callAIGuide } from "../services/geminiService";
import { toast } from "react-hot-toast";

const ChatBot = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Namaste! Welcome to IndiaVerse! I'm your AI heritage guide. Ask me about Indian monuments, festivals, culture, or anything related to our incredible heritage!",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  const placeholders = [
    "Ask me about Indian heritage...",
    "Tell me about the Taj Mahal...",
    "What is the significance of Diwali?",
    "Tell me a folklore about Vikram Betaal...",
    "Ask me about hidden gems in India..."
  ];
  const [phText, setPhText] = useState("");
  const [phIndex, setPhIndex] = useState(0);
  const [isPhDeleting, setIsPhDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentText = placeholders[phIndex];
    if (isPhDeleting) {
      if (phText.length > 0) {
        timer = setTimeout(() => setPhText(currentText.substring(0, phText.length - 1)), 50);
      } else {
        setIsPhDeleting(false);
        setPhIndex((prev) => (prev + 1) % placeholders.length);
      }
    } else {
      if (phText.length < currentText.length) {
        timer = setTimeout(() => setPhText(currentText.substring(0, phText.length + 1)), 100);
      } else {
        timer = setTimeout(() => setIsPhDeleting(true), 2000);
      }
    }
    return () => clearTimeout(timer);
  }, [phText, isPhDeleting, phIndex]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (messageText = inputMessage) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: messageText,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Call backend AI Guide endpoint
      const response = await callAIGuide(messageText, {}, messages);
      const botMessage = {
        id: Date.now() + 1,
        sender: "bot",
        text: response,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const botMessage = {
        id: Date.now() + 1,
        sender: "bot",
        text: "IndiaVerse AI Guide is temporarily unavailable. Please try again later.",
        timestamp: new Date().toISOString(),
        type: "error",
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const startVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window)) {
      toast.error("Voice recognition not supported in this browser");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInputMessage(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
      toast.error("Voice recognition failed");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="bg-white/95 border-b border-gray-200 text-gray-800 p-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <Bot className="text-gray-600" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg"><IndiaVerseBrand /> AI Guide</h3>
              <p className="text-sm text-gray-500">Your heritage companion</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 hover:bg-gray-100 p-2 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"
                }`}
            >
              <div
                className={`flex items-start space-x-2 max-w-[80%] ${message.sender === "user"
                    ? "flex-row-reverse space-x-reverse"
                    : "flex-row"
                  }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.sender === "user"
                      ? "bg-saffron-500 text-white"
                      : "bg-gray-300 text-gray-600"
                    }`}
                >
                  {message.sender === "user" ? (
                    <User size={16} />
                  ) : (
                    <Bot size={16} />
                  )}
                </div>

                <div className={`chat-bubble ${message.sender}`}>
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className="text-xs opacity-60 mt-1">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <Bot size={16} className="text-gray-600" />
                </div>
                <div className="bg-gray-200 px-4 py-2 rounded-2xl">
                  <Loader className="animate-spin" size={16} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <button
              onClick={startVoiceInput}
              disabled={isListening || isLoading}
              className={`p-2 rounded-lg transition-colors ${isListening
                  ? "bg-red-100 text-red-600"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                } disabled:opacity-50`}
            >
              <Mic size={20} />
            </button>
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={phText || "Ask me about Indian heritage..."}
              className="flex-1 resize-none px-4 py-2 border border-white/20 bg-black/60 text-white placeholder-white rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent outline-none max-h-20"
              rows="1"
            />

            <button
              onClick={sendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="btn-heritage p-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-2 text-center">
            Ask about monuments, festivals, culture, architecture, or Indian
            history
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
