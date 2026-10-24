'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloseIcon, CubeIcon } from '@/components/ui/Icons';

// three.js is heavy — only load it when someone opens a model.
const ModelViewer = dynamic(() => import('./ModelViewer'), { ssr: false });

export default function ModelModal({
  open,
  title,
  model,
  onClose,
}: {
  open: boolean;
  title: string;
  model: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — 3D model`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex flex-col bg-black"
        >
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-2 bg-red" />
          <span aria-hidden="true" className="absolute inset-y-0 right-0 w-2 bg-green" />
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 md:px-10">
            <div className="flex items-center gap-3">
              <CubeIcon />
              <span className="font-anton text-xl uppercase tracking-[0.04em]">{title}</span>
              <span className="serif-i text-lg text-white/70">— 3D model</span>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close 3D model"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-colors hover:bg-white hover:text-black"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="flex-1">
            <ModelViewer url={model} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
