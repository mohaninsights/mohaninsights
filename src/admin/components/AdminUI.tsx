import { ReactNode, useEffect, useRef } from "react";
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
        <h1 className="font-display font-bold text-2xl sm:text-[1.75rem] tracking-[-0.02em] text-[#0E1320]">
          {title}
        </h1>
        <p className="text-sm text-[#526078]">{subtitle}</p>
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
  closeOnBackdrop = true,
  closeOnEscape = true,
  children,
}: {
  isOpen: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  maxWidth?: string;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  children: ReactNode;
}) {
  const backdropMouseDownRef = useRef(false);

  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeOnEscape, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/45 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      onMouseDown={(e) => {
        backdropMouseDownRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (closeOnBackdrop && backdropMouseDownRef.current && e.target === e.currentTarget) {
          onClose();
        }
        backdropMouseDownRef.current = false;
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${maxWidth} max-h-[90vh] flex flex-col rounded-2xl border border-[#DCE2EE] bg-white shadow-[0_24px_65px_-20px_rgba(14,19,32,0.28)] overflow-hidden my-auto`}
      >
        <div className="px-5 py-4 border-b border-[#E6EAF2] flex items-start justify-between gap-4 bg-[#F8FAFD]">
          <div>
            <h2 className="font-display font-semibold text-lg text-[#0E1320]">{title}</h2>
            {subtitle && <p className="text-xs text-[#64728A] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg hover:bg-[#EDF1F7] text-[#526078] hover:text-[#0E1320] flex items-center justify-center cursor-pointer shrink-0"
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
      <p className="text-sm text-[#364359] leading-relaxed">{confirmState.description}</p>
      <div className="flex items-center justify-end gap-2.5 mt-6">
        <button
          type="button"
          onClick={closeConfirm}
          className="px-4 py-2 rounded-lg border border-[#DCE2EE] bg-white hover:bg-[#F4F6FB] text-sm font-medium text-[#0E1320] cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            confirmState.onConfirm();
            closeConfirm();
          }}
          className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-sm font-semibold text-white cursor-pointer"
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
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          ) : toast.tone === "info" ? (
            <Info className="w-4 h-4 text-[#2F5BFF] shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          );

        return (
          <div
            key={toast.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#DCE2EE] bg-white px-4 py-3 text-sm text-[#0E1320] shadow-[0_14px_34px_-12px_rgba(14,19,32,0.18)]"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {icon}
              <span className="truncate">{toast.title}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#64728A] hover:text-[#0E1320] cursor-pointer shrink-0"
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
    blue: "text-[#2F5BFF]",
    violet: "text-[#6C4EFF]",
    green: "text-emerald-700",
    amber: "text-amber-700",
    red: "text-rose-700",
    slate: "text-[#526078]",
  };
  return <span className={`text-xs font-semibold whitespace-nowrap ${colorMap[tone]}`}>{label}</span>;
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
    <div className="rounded-xl border border-dashed border-[#CBD5E8] bg-white p-10 text-center space-y-3">
      <h3 className="font-display font-semibold text-base text-[#0E1320]">{title}</h3>
      <p className="text-sm text-[#526078] max-w-md mx-auto">{description}</p>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}

export const INPUT_CLS =
  "w-full rounded-lg bg-white border border-[#D4DCEE] px-3.5 py-2.5 text-sm text-[#0E1320] placeholder:text-[#8894AB] focus:border-[#2F5BFF] focus:ring-2 focus:ring-[#2F5BFF]/12 focus:outline-none transition-colors";

export const LABEL_CLS = "block text-xs font-medium text-[#364359] mb-1.5";
export const BTN_PRIMARY =
  "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#2F5BFF] hover:bg-[#1F44D6] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer";
export const BTN_SECONDARY =
  "inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-[#D4DCEE] bg-white hover:bg-[#F4F6FB] text-[#0E1320] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer";
