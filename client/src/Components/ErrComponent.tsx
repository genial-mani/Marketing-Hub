'use client';

import React, { useState } from "react";
import { IconAlertCircle, IconX } from "@tabler/icons-react";

interface ErrComponentProps {
  err: string;
}

const ErrComponent: React.FC<ErrComponentProps> = ({ err }) => {
  const [visible, setVisible] = useState(true);

  if (!visible || !err) return null;

  return (
    <div className="flex items-center justify-between gap-3 p-3 rounded-xl border border-destructive/30 bg-destructive/10 text-destructive text-xs font-semibold animate-in fade-in duration-200">
      <div className="flex items-center gap-2">
        <IconAlertCircle size={16} className="shrink-0" />
        <span>{err}</span>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="p-1 rounded-md hover:bg-destructive/20 text-destructive"
        aria-label="Dismiss error"
      >
        <IconX size={14} />
      </button>
    </div>
  );
};

export default ErrComponent;
