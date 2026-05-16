"use client";

import { useCallback, useEffect, useState } from "react";

import type { ChatMessage, Conversation } from "@/types/chat";

const STORAGE_KEY = "ai_dev_workspace_chat_history";

export function useChatHistory() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Conversation[];
        setConversations(parsed.sort((a, b) => b.updatedAt - a.updatedAt));
      }
    } catch (e) {
      console.error("Failed to load chat history", e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    } catch (e) {
      console.error("Failed to save chat history", e);
    }
  }, [conversations, isLoaded]);

  const currentConversation = conversations.find((c) => c.id === currentId) || null;

  const createConversation = useCallback((initialMessages: ChatMessage[] = [], title: string = "New Conversation") => {
    const id = typeof crypto !== "undefined" && "randomUUID" in crypto 
      ? crypto.randomUUID() 
      : `conv-${Date.now()}`;
    const newConv: Conversation = {
      id,
      title,
      updatedAt: Date.now(),
      messages: initialMessages,
    };
    setConversations((prev) => [newConv, ...prev]);
    setCurrentId(id);
    return id;
  }, []);

  const updateConversation = useCallback((id: string, messages: ChatMessage[], title?: string) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        
        let newTitle = title || c.title;
        if (c.title === "New Conversation" && messages.length > 0) {
          const firstUserMsg = messages.find(m => m.role === "user");
          if (firstUserMsg) {
             newTitle = firstUserMsg.content.slice(0, 32) + (firstUserMsg.content.length > 32 ? "..." : "");
          }
        }
        
        return {
          ...c,
          title: newTitle,
          messages,
          updatedAt: Date.now(),
        };
      }).sort((a, b) => b.updatedAt - a.updatedAt)
    );
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (currentId === id) setCurrentId(null);
  }, [currentId]);

  const selectConversation = useCallback((id: string | null) => {
    setCurrentId(id);
  }, []);

  const clearHistory = useCallback(() => {
    setConversations([]);
    setCurrentId(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    conversations,
    currentConversation,
    currentId,
    isLoaded,
    createConversation,
    updateConversation,
    deleteConversation,
    selectConversation,
    clearHistory,
  };
}
