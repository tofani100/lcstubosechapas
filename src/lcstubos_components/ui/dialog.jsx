import * as React from "react";
import { cn } from "./utils";
import { X } from "lucide-react";

export function Dialog({ open, onOpenChange, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => onOpenChange?.(false)} />
      <div className="relative z-50 w-full max-w-lg rounded-lg bg-white p-6 shadow-lg sm:rounded-xl">
        {children}
      </div>
    </div>
  );
}

export function DialogContent({ className, children, ...props }) {
  return <div className={cn("space-y-4", className)} {...props}>{children}</div>;
}

export function DialogHeader({ className, children, ...props }) {
  return <div className={cn("flex flex-col space-y-1.5 text-left", className)} {...props}>{children}</div>;
}

export function DialogTitle({ className, children, ...props }) {
  return <h3 className={cn("text-lg font-semibold leading-none tracking-tight", className)} {...props}>{children}</h3>;
}

export function DialogDescription({ className, children, ...props }) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props}>{children}</p>;
}
