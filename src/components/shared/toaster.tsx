"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useToastStore } from "@/lib/store/toast-store";
import { CheckCircle2, Info, XCircle } from "lucide-react";

const icons = {
  success: CheckCircle2,
  info: Info,
  error: XCircle,
};

const colors = {
  success: "text-mint border-mint/30",
  info: "text-sky border-sky/30",
  error: "text-rose border-rose/30",
};

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 w-72">
      <AnimatePresence>
        {toasts.map((t) => {
          const Icon = icons[t.variant];
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className={`glass flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${colors[t.variant]}`}
            >
              <Icon className="size-4 shrink-0" />
              <span className="text-text-primary">{t.message}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
