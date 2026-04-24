import { useModalStore } from "@/stores/modal.store";
import { Modal as UIModal } from "@/components/ui/modal";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function Modal() {
  const { content, isOpen, closeModal, title, maxWidth } = useModalStore();

  return (
    <UIModal 
      isOpen={isOpen} 
      onClose={closeModal} 
      maxWidth={maxWidth}
    >
      <div className="flex flex-col gap-4">
        {title && (
          <DialogHeader className="p-0 pb-2 border-b border-zinc-100">
            <DialogTitle className="text-sm font-bold text-black tracking-tight">
              {title}
            </DialogTitle>
          </DialogHeader>
        )}
        {content}
      </div>
    </UIModal>
  );
}
