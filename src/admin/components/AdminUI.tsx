import { ReactNode, useEffect } from "react";
import { X, CheckCircle2, AlertTriangle, Info } from "lucide-react";
import { useAdmin } from "../AdminContext";

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
      <div className="space-y-1">
        <h1 className="font-display font-bold text-2xl sm:text-[1.75rem] tracking-[-0.02em] text-[#F5F7FF]">
          {title}
        </h1>
        <p className="text-sm text-[#929DB8]">{subtitle}</p>
      </div>
      {action && <div className="flex items-center gap-2.5 shrink-0">{action}</div>}
    </div>
  );
}

export function AdminModal({
  isOpen,
  title,
  subtitle,
  onClose,
  maxWidth = "max-w-2xl",
  children,
}: {
  isOpen: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  maxWidth?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${maxWidth} max-h-[90vh] flex flex-col rounded-2xl border border-[#6E91FF]/20 bg-[#0D1221] shadow-[0_24px_80px_rgba(0,0,0,0.7)] overflow-hidden my-auto`}
      >
        <div className="px-5 py-4 border-b border-white/[0.07] flex items-start justify-between gap-4 bg-[#090D18]">
          <div>
            <h2 className="font-display font-semibold text-lg text-[#F5F7FF]">{title}</h2>
            {subtitle && <p className="text-xs text-[#8C98B5] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg hover:bg-white/[0.08] text-[#929DB8] hover:text-white flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog() {
  const { confirmState, closeConfirm } = useAdmin();
  if (!confirmState) return null;

  return (
    <AdminModal
      isOpen={true}
      title={confirmState.title}
      onClose={closeConfirm}
      maxWidth="max-w-md"
    >
      <p className="text-sm text-[#C3CCE0] leading-relaxed">{confirmState.description}</p>
      <div className="flex items-center justify-end gap-2.5 mt-6">
        <button
          type="button"
          onClick={closeConfirm}
          className="px-4 py-2 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-sm font-medium text-[#E2E8F0] cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            confirmState.onConfirm();
            closeConfirm();
          }}
          className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-sm font-semibold text-white cursor-pointer"
        >
          {confirmState.confirmLabel ?? "Delete"}
        </button>
      </div>
    </AdminModal>
  );
}

export function ToastContainer() {
  const { toasts, dismissToast } = useAdmin();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[110] flex flex-col gap-2 max-w-sm w-[calc(100%-2.5rem)]"
    >
      {toasts.map((toast) => {
        const icon =
          toast.tone === "error" || toast.tone === "warning" ? (
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          ) : toast.tone === "info" ? (
            <Info className="w-4 h-4 text-[#6B95FF] shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          );

        return (
          <div
            key={toast.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#6E91FF]/25 bg-[#0F1526]/95 backdrop-blur-md px-4 py-3 text-sm text-[#F5F7FF] shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {icon}
              <span className="truncate">{toast.title}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#8C98B5] hover:text-white cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function StatusDotLabel({
  label,
  tone,
}: {
  label: string;
  tone: "blue" | "violet" | "green" | "amber" | "red" | "slate";
}) {
  const colorMap: Record<typeof tone, string> = {
    blue: "text-[#7AA2FF]",
    violet: "text-[#A794FF]",
    green: "text-emerald-400",
    amber: "text-amber-400",
    red: "text-rose-400",
    slate: "text-[#929DB8]",
  };
  return <span className={`text-xs font-medium whitespace-nowrap ${colorMap[tone]}`}>{label}</span>;
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-dashed border-white/15 bg-[#0A0F1D]/60 p-10 text-center space-y-3">
      <h3 className="font-display font-semibold text-base text-[#F5F7FF]">{title}</h3>
      <p className="text-sm text-[#8C98B5] max-w-md mx-auto">{description}</p>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}

export const INPUT_CLS =
  "w-full rounded-lg bg-[#080C17] border border-white/12 px-3.5 py-2.5 text-sm text-[#F5F7FF] placeholder:text-[#66738F] focus:border-[#3D6BFF] focus:outline-none transition-colors";

export const LABEL_CLS = "block text-xs font-medium text-[#A9B4CC] mb-1.5";
export const BTN_PRIMARY =
  "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#3D6BFF] hover:bg-[#527BFF] text-white font-display text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer";
export const BTN_SECONDARY =
  "inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-white/12 bg-white/[0.03] hover:bg-white/[0.08] text-[#E2E8F0] font-display text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer";
