import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 p-4">
      <div className="relative flex items-center justify-center">
        {/* Outer ambient pulse ring */}
        <div className="absolute h-12 w-12 rounded-full border border-sunset-500/30 animate-ping opacity-50" />
        {/* Spinning gradient ring */}
        <div className="h-10 w-10 rounded-full border-2 border-border border-t-sunset-500 border-r-secondary animate-spin" />
      </div>
      <span className="text-xs font-semibold text-muted-foreground tracking-wider uppercase animate-pulse">
        Loading Telemetry...
      </span>
    </div>
  );
};

export default Loader;
