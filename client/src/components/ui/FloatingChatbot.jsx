import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function FloatingChatbot() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            className="mb-3 w-80 rounded-2xl border border-border bg-surface p-4 shadow-soft"
          >
            <p className="mb-2 text-sm text-zinc-300">Hi! Ask about my process, stack, or availability.</p>
            <div className="space-y-2 text-sm">
              <motion.div initial={{ x: 10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="rounded-lg bg-bg p-2">
                I design and build production-ready products.
              </motion.div>
              <div className="flex gap-1 p-1">
                <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400 [animation-delay:120ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400 [animation-delay:240ms]" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-full bg-accentBlue px-5 py-3 text-sm font-medium text-white shadow-soft"
      >
        AI Chat
      </button>
    </div>
  );
}

export default FloatingChatbot;
