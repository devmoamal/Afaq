import * as React from "react";
import { create } from "zustand";

interface ModalStore {
  content: React.ReactNode | null;
  isOpen: boolean;
  title?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "xs";
  openModal: (content: React.ReactNode, options?: { title?: string; maxWidth?: "sm" | "md" | "lg" | "xl" | "xs" }) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  content: null,
  isOpen: false,
  title: undefined,
  maxWidth: "sm",
  openModal: (content, options = {}) => set({ 
    content, 
    isOpen: true, 
    title: options.title, 
    maxWidth: options.maxWidth || "sm" 
  }),
  closeModal: () => set({ content: null, isOpen: false, title: undefined }),
}));
