'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { cn } from '@/lib/cn';
import { DashIcon } from '@/components/dashboard/dash-icon';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message?: string;
}

interface ToastContextValue {
  showToast: (toast: Omit<Toast, 'id'>) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback(({ type, title, message }: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2, 9);
    const newToast: Toast = { id, type, title, message };

    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast Overlay */}
      <div className="fixed bottom-6 end-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 sm:px-0">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              'pointer-events-auto flex items-start gap-3 rounded-xl border p-4 shadow-3 animate-scale-in transition-colors',
              toast.type === 'success' && 'border-success bg-success-soft text-success',
              toast.type === 'error' && 'border-danger bg-danger-soft text-danger',
              toast.type === 'info' && 'border-navy/20 bg-cream-card text-navy-deep'
            )}
          >
            <DashIcon
              name={toast.type === 'success' ? 'success' : toast.type === 'error' ? 'error' : 'info'}
              className="mt-0.5 h-5 w-5 shrink-0"
            />

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-small">{toast.title}</p>
              {toast.message && (
                <p className="mt-0.5 text-xs opacity-90">{toast.message}</p>
              )}
            </div>

            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => removeToast(toast.id)}
              className="p-1 text-base font-bold leading-none opacity-60 hover:opacity-100"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}
