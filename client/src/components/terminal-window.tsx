import { ReactNode } from "react";

interface TerminalWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
  showStatus?: boolean;
  status?: "active" | "inactive";
}

export default function TerminalWindow({ 
  title, 
  children, 
  className = "", 
  showStatus = false, 
  status = "inactive" 
}: TerminalWindowProps) {
  return (
    <div className={`terminal-window rounded-lg overflow-hidden ${className}`}>
      <div className="terminal-header px-4 py-3 flex items-center justify-between">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-terminal-amber"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-terminal-green"></div>
        </div>
        <div className="font-mono text-xs text-gh-text-secondary">{title}</div>
        <div className="flex space-x-1">
          {showStatus && (
            <div className={`w-2 h-2 rounded-full ${
              status === "active" 
                ? "bg-terminal-green animate-pulse" 
                : "bg-gh-border"
            }`}></div>
          )}
        </div>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
}
