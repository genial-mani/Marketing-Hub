'use client';

import React, { useEffect, useState } from 'react';
import { IconCheck, IconX } from '@tabler/icons-react';

interface ToastMsgProps {
  message?: string;
  text?: string;
}

const ToastMsg: React.FC<ToastMsgProps> = ({ message, text }) => {
  const [visible, setVisible] = useState(true);
  const content = text || message;

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
    }, 4500);

    return () => clearTimeout(timer);
  }, [content]);

  if (!visible || !content) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl border border-emerald-500/30 bg-card/95 text-foreground shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-3 duration-300">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
        <IconCheck size={18} stroke={2.5} />
      </div>
      <div className="flex flex-col pr-2">
        <span className="text-xs font-bold text-foreground">Notification</span>
        <span className="text-xs text-muted-foreground">{content}</span>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="p-1 rounded-lg text-muted-foreground hover:bg-muted"
      >
        <IconX size={15} />
      </button>
    </div>
  );
};

export default ToastMsg;
