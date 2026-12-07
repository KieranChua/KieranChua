"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  /** Called with -1 or 1 when the left or right arrow key is pressed. */
  onArrow?: (direction: 1 | -1) => void;
  /** Read out by screen readers when the modal opens. */
  label: string;
  className?: string;
  children: ReactNode;
};

/**
 * Built on the native <dialog>, which handles Escape, keeps focus inside and
 * makes the page behind it inert.
 */
export function Modal({ open, ...props }: ModalProps) {
  return <AnimatePresence>{open && <ModalDialog {...props} />}</AnimatePresence>;
}

function ModalDialog({
  onClose,
  onArrow,
  label,
  className = "",
  children,
}: Omit<ModalProps, "open">) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      dialog?.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <motion.dialog
      ref={ref}
      aria-label={label}
      onCancel={(event) => {
        // Let the exit animation play instead of closing instantly.
        event.preventDefault();
        onClose();
      }}
      onClose={(event) => {
        // React Strict Mode closes and reopens the dialog on mount; ignore that one.
        if (!event.currentTarget.open) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") onArrow?.(1);
        if (event.key === "ArrowLeft") onArrow?.(-1);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none items-center justify-center overflow-hidden bg-black/80 p-3 text-zinc-100 backdrop-blur-md backdrop:bg-transparent sm:p-6"
    >
      <motion.div
        initial={reduceMotion ? false : { y: 24, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={reduceMotion ? undefined : { y: 12, scale: 0.99 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`relative flex max-h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl shadow-black ${className}`}
      >
        {/* First in the DOM so it takes focus on open. An embedded video would swallow Escape. */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full border border-white/15 bg-zinc-950/80 text-zinc-200 backdrop-blur transition-colors hover:bg-zinc-800 hover:text-white"
        >
          <X className="size-5" aria-hidden />
        </button>
        <div className="min-h-0 overflow-y-auto overscroll-contain">{children}</div>
      </motion.div>
    </motion.dialog>
  );
}
