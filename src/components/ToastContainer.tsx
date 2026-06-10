import React from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertOctagon, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let bgColor = 'bg-white text-neutral-900 border-neutral-900';
          let icon = <Info className="w-5 h-5 text-neutral-500" />;

          if (toast.type === 'success') {
            bgColor = 'bg-orange-50 text-orange-950 border-[#1C1917] dark:bg-[#431407]/40 dark:text-orange-200 dark:border-orange-950';
            icon = <CheckCircle className="w-5 h-5 text-[#F97316]" />;
          } else if (toast.type === 'warning') {
            bgColor = 'bg-amber-50 text-amber-950 border-amber-900 dark:bg-amber-950 dark:text-amber-100';
            icon = <AlertOctagon className="w-5 h-5 text-amber-500" />;
          } else if (toast.type === 'info') {
            bgColor = 'bg-sky-50 text-sky-950 border-sky-900 dark:bg-sky-950 dark:text-sky-100';
            icon = <Info className="w-5 h-5 text-sky-500" />;
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
              className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border-2 shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.7)] ${bgColor}`}
            >
              <div className="flex-shrink-0 mt-0.5">{icon}</div>
              <div className="flex-1 text-sm font-semibold pr-2 leading-relaxed">
                {toast.message}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 p-1 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
