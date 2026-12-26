import { type ReactNode } from "react";
import { ShieldCheck, Lock, LogOut, Loader2, AlertTriangle } from "lucide-react";
import { useAdmin } from "../AdminContext";

export default function AdminAuthGate({ children }: { children: ReactNode }) {
  const { authReady, user, isAuthorizedAdmin, dbLoading, dbError, signInWithGoogle, signOutAdmin } =
    useAdmin();

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#05070D] text-[#9AA6C2] flex flex-col items-center justify-center gap-3 p-6">
        <Loader2 className="w-6 h-6 text-[#3D6BFF] animate-spin" />
        <p className="text-sm font-sans">Checking admin session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#05070D] text-[#F5F7FF] flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-2xl border border-[#6E91FF]/20 bg-[#0B1020] p-8 space-y-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3D6BFF] to-[#7258FF] flex items-center justify-center font-display font-bold text-lg text-white">
              M
            </span>
            <div>
              <h1 className="font-display font-bold text-xl text-[#F5F7FF]">MohanInsights</h1>
              <p className="text-xs text-[#8C98B5]">Agency Admin Workspace</p>
            </div>
          </div>

          <div className="space-y-2 border-t border-white/[0.07] pt-5">
            <div className="inline-flex items-center gap-2 text-xs text-[#7AA2FF] font-medium">
              <ShieldCheck className="w-4 h-4" /> Protected by Firebase Auth &amp; Firestore Rules
            </div>
            <p className="text-sm text-[#9AA6C2] leading-relaxed">
              Sign in with your authorized Google account to manage leads, clients, projects, CMS content, and live blog posts.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#3D6BFF] hover:bg-[#527BFF] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
              />
            </svg>
            Sign in with Google
          </button>

          <div className="pt-2 text-center">
            <a href="/" className="text-xs text-[#7D8AA8] hover:text-white transition-colors">
              Return to Public Site
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <div className="min-h-screen bg-[#05070D] text-[#F5F7FF] flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-2xl border border-amber-500/25 bg-[#0B1020] p-8 space-y-5 text-center">
          <Lock className="w-10 h-10 text-amber-400 mx-auto" />
          <div className="space-y-2">
            <h1 className="font-display font-bold text-xl text-[#F5F7FF]">Access Restricted</h1>
            <p className="text-sm text-[#9AA6C2] leading-relaxed">
              Signed in as <span className="text-[#E2E8F0] font-medium">{user.email}</span>, which is not on the admin allowlist for this workspace.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-sm font-medium text-white cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Sign out
            </button>
            <a
              href="/"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#3D6BFF] hover:bg-[#527BFF] text-sm font-semibold text-white"
            >
              Public Site
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (dbLoading) {
    return (
      <div className="min-h-screen bg-[#05070D] text-[#9AA6C2] flex flex-col items-center justify-center gap-3 p-6">
        <Loader2 className="w-6 h-6 text-[#3D6BFF] animate-spin" />
        <p className="text-sm font-sans">Loading workspace from Firestore...</p>
      </div>
    );
  }

  if (dbError) {
    return (
      <div className="min-h-screen bg-[#05070D] text-[#F5F7FF] flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-2xl border border-rose-500/30 bg-[#0B1020] p-8 space-y-4 text-center">
          <AlertTriangle className="w-10 h-10 text-rose-400 mx-auto" />
          <h1 className="font-display font-bold text-xl">Database Connection Issue</h1>
          <p className="text-sm text-[#9AA6C2]">{dbError}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-lg bg-[#3D6BFF] text-white text-sm font-semibold cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
