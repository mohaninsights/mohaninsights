import { type ReactNode } from "react";
import { ShieldCheck, Lock, LogOut, Loader2, AlertTriangle } from "lucide-react";
import { useAdmin } from "../AdminContext";

export default function AdminAuthGate({ children }: { children: ReactNode }) {
  const {
    authReady,
    user,
    isAuthorizedAdmin,
    dbLoading,
    dbError,
    authError,
    signInWithGoogle,
    signOutAdmin,
  } = useAdmin();

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F4F6FB] text-[#526078] flex flex-col items-center justify-center gap-3 p-6">
        <Loader2 className="w-6 h-6 text-[#2F5BFF] animate-spin" />
        <p className="text-sm font-sans">Checking admin session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F4F6FF] via-[#F7F9FC] to-[#E8EEFF] text-[#0E1320] flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-2xl border border-[#DCE3F2] bg-white p-8 space-y-6 shadow-[0_24px_60px_-24px_rgba(32,56,140,0.2)]">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2F5BFF] to-[#6C4EFF] flex items-center justify-center font-display font-bold text-lg text-white">
              M
            </span>
            <div>
              <h1 className="font-display font-bold text-xl text-[#0E1320]">MohanInsights</h1>
              <p className="text-xs text-[#64728A]">Agency Admin Workspace</p>
            </div>
          </div>

          <div className="space-y-2 border-t border-[#E6EAF2] pt-5">
            <div className="inline-flex items-center gap-2 text-xs text-[#2F5BFF] font-medium">
              <ShieldCheck className="w-4 h-4" /> Protected by Firebase Auth &amp; Firestore Rules
            </div>
            <p className="text-sm text-[#4D5A72] leading-relaxed">
              Sign in with your authorized Google account to write, manage, and publish blog articles live to the Insights page.
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700 leading-relaxed flex items-start gap-2.5"
            >
              <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#2F5BFF] hover:bg-[#1F44D6] text-white font-semibold text-sm transition-colors cursor-pointer"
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
            <a href="/" className="text-xs text-[#64728A] hover:text-[#0E1320] transition-colors">
              Return to Public Site
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <div className="min-h-screen bg-[#F4F6FB] text-[#0E1320] flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-2xl border border-amber-200 bg-white p-8 space-y-5 text-center shadow-sm">
          <Lock className="w-10 h-10 text-amber-500 mx-auto" />
          <div className="space-y-2">
            <h1 className="font-display font-bold text-xl text-[#0E1320]">Access Restricted</h1>
            <p className="text-sm text-[#4D5A72] leading-relaxed">
              Signed in as <span className="text-[#0E1320] font-semibold">{user.email}</span>, which is not on the admin allowlist for this workspace.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCE2EE] bg-white hover:bg-[#F6F8FC] text-sm font-medium text-[#0E1320] cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Sign out
            </button>
            <a
              href="/"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#2F5BFF] hover:bg-[#1F44D6] text-sm font-semibold text-white"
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
      <div className="min-h-screen bg-[#F4F6FB] text-[#526078] flex flex-col items-center justify-center gap-3 p-6">
        <Loader2 className="w-6 h-6 text-[#2F5BFF] animate-spin" />
        <p className="text-sm font-sans">Loading workspace from Firestore...</p>
      </div>
    );
  }

  if (dbError) {
    return (
      <div className="min-h-screen bg-[#F4F6FB] text-[#0E1320] flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-8 space-y-4 text-center shadow-sm">
          <AlertTriangle className="w-10 h-10 text-rose-500 mx-auto" />
          <h1 className="font-display font-bold text-xl text-[#0E1320]">Database Connection Issue</h1>
          <p className="text-sm text-[#4D5A72]">{dbError}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-lg bg-[#2F5BFF] hover:bg-[#1F44D6] text-white text-sm font-semibold cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
