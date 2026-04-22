import React, { useEffect } from "react";
import { X } from "lucide-react";
import { createPortal } from "react-dom";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-100 flex items-center justify-center p-6 sm:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-[#0a0a0a] border border-[#1a1a1a] rounded-3xl w-full max-w-xl overflow-hidden animate-fade-in shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between px-10 py-8 border-b border-[#111]">
          {title && <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] italic">{title}</h3>}
          <button 
            onClick={onClose}
            className="p-3 rounded-xl text-neutral-600 hover:text-white hover:bg-white/5 transition-all active:scale-95 border border-transparent hover:border-[#333]"
          >
            <X size={18} strokeWidth={3} />
          </button>
        </div>
        
        <div className="px-10 py-10 max-h-[75vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
