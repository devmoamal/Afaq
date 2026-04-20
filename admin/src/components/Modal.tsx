import React from "react";

export function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        {children}
        <button onClick={onClose} className="mt-4 w-full py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white transition text-sm">
          Cancel
        </button>
      </div>
    </div>
  );
}
