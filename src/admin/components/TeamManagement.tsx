import { useState, useEffect, type FormEvent } from "react";
import { UserPlus, Trash2 } from "lucide-react";
import { useAdmin } from "../AdminContext";
import type { TeamMember, TeamRole } from "../types";
import { ROLE_PERMISSION_KEYS } from "../mockData";
import {
  PageHeader,
  AdminModal,
  StatusDotLabel,
  INPUT_CLS,
  LABEL_CLS,
  BTN_PRIMARY,
  BTN_SECONDARY,
} from "./AdminUI";

const ROLES: TeamRole[] = [
  "Owner",
  "Administrator",
  "SEO Manager",
  "Content Editor",
  "Project Manager",
  "Sales Executive",
  "Viewer",
];

export default function TeamManagement({ initialTab = "members" }: { initialTab?: "members" | "roles" }) {
  const {
    team,
    setTeam,
    rolePermissions,
    setRolePermissions,
    logActivity,
    notify,
    requestConfirm,
  } = useAdmin();

  const [tab, setTab] = useState<"members" | "roles">(initialTab);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteForm, setInviteForm] = useState({ name: "", email: "", role: "SEO Manager" as TeamRole });

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const handleInvite = (e: FormEvent) => {
    e.preventDefault();
    if (!inviteForm.name.trim() || !inviteForm.email.trim()) return;
    const member: TeamMember = {
      id: `tm-${Date.now()}`,
      name: inviteForm.name.trim(),
      email: inviteForm.email.trim(),
      role: inviteForm.role,
      status: "Invited",
      assignedProjects: 0,
      joinedDate: new Date().toISOString().slice(0, 10),
    };
    setTeam((prev) => [...prev, member]);
    logActivity(`Invited ${member.name} as ${member.role}`, "Team");
    notify("Invite queued in demo session (no email sent).", "info");
    setInviteForm({ name: "", email: "", role: "SEO Manager" });
    setInviteOpen(false);
  };

  const togglePermission = (role: TeamRole, key: string) => {
    if (role === "Owner") return;
    setRolePermissions((prev) => ({
      ...prev,
      [role]: { ...prev[role], [key]: !prev[role]?.[key] },
    }));
    logActivity(`Updated "${key}" permission for ${role}`, "User Roles");
  };

  const updateMemberRole = (id: string, role: TeamRole) => {
    setTeam((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
    logActivity("Updated team member role", "Team");
    notify("Role updated for this session.");
  };

  const removeMember = (m: TeamMember) => {
    if (m.role === "Owner") return;
    requestConfirm({
      title: "Remove Team Member",
      description: `Remove ${m.name} from this session's team roster?`,
      onConfirm: () => {
        setTeam((prev) => prev.filter((item) => item.id !== m.id));
        logActivity(`Removed ${m.name} from team`, "Team");
        notify("Member removed.", "info");
      },
    });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title={tab === "roles" ? "User Roles & Permissions" : "Team Members"}
        subtitle="Role-based UI prototype. Real authentication and server-side RBAC enforcement are pending backend integration."
        action={
          <button type="button" onClick={() => setInviteOpen(true)} className={BTN_PRIMARY}>
            <UserPlus className="w-4 h-4" />
            Invite Member
          </button>
        }
      />

      <div className="inline-flex p-1 rounded-lg bg-[#0C101D] border border-white/10">
        <button
          type="button"
          onClick={() => setTab("members")}
          className={`px-4 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
            tab === "members" ? "bg-[#3D6BFF] text-white" : "text-[#929DB8] hover:text-white"
          }`}
        >
          Members ({team.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("roles")}
          className={`px-4 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
            tab === "roles" ? "bg-[#3D6BFF] text-white" : "text-[#929DB8] hover:text-white"
          }`}
        >
          Roles &amp; Permissions
        </button>
      </div>

      {tab === "members" ? (
        <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="border-b border-white/[0.07] text-[11px] font-mono uppercase text-[#7A87A4] bg-[#090D18]">
                  <th className="py-3 px-4 font-medium">Member</th>
                  <th className="py-3 px-4 font-medium">Role</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Projects</th>
                  <th className="py-3 px-4 font-medium">Joined</th>
                  <th className="py-3 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {team.map((m) => (
                  <tr key={m.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#F5F7FF]">{m.name}</p>
                      <p className="text-xs text-[#7A87A4]">{m.email}</p>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        disabled={m.role === "Owner"}
                        value={m.role}
                        onChange={(e) => updateMemberRole(m.id, e.target.value as TeamRole)}
                        className="rounded bg-[#080C17] border border-white/10 px-2.5 py-1 text-xs text-[#E2E8F0] disabled:opacity-60"
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <StatusDotLabel
                        label={m.status}
                        tone={m.status === "Active" ? "green" : m.status === "Invited" ? "blue" : "slate"}
                      />
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-right tabular-nums text-[#E2E8F0]">
                      {m.assignedProjects}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#929DB8] tabular-nums">
                      {m.joinedDate}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {m.role !== "Owner" && (
                        <button
                          type="button"
                          onClick={() => removeMember(m)}
                          aria-label={`Remove ${m.name}`}
                          className="p-1.5 rounded hover:bg-rose-500/15 text-[#929DB8] hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[880px]">
              <thead>
                <tr className="border-b border-white/[0.07] text-[11px] font-mono uppercase text-[#7A87A4] bg-[#090D18]">
                  <th className="py-3 px-4 font-medium">Permission</th>
                  {ROLES.map((role) => (
                    <th key={role} className="py-3 px-3 font-medium text-center">{role}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs">
                {ROLE_PERMISSION_KEYS.map((perm) => (
                  <tr key={perm} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 px-4 font-medium text-[#E2E8F0]">{perm}</td>
                    {ROLES.map((role) => {
                      const checked = Boolean(rolePermissions[role]?.[perm]);
                      return (
                        <td key={role} className="py-3.5 px-3 text-center">
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={role === "Owner"}
                            onChange={() => togglePermission(role, perm)}
                            aria-label={`${perm} for ${role}`}
                            className="w-4 h-4 accent-[#3D6BFF] cursor-pointer disabled:cursor-not-allowed"
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AdminModal
        isOpen={inviteOpen}
        title="Invite Team Member"
        subtitle="Simulates inviting a member inside this browser session (no email is sent)."
        onClose={() => setInviteOpen(false)}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleInvite} className="space-y-4">
          <div>
            <label className={LABEL_CLS}>Full Name *</label>
            <input required value={inviteForm.name} onChange={(e) => setInviteForm((f) => ({ ...f, name: e.target.value }))} className={INPUT_CLS} />
          </div>
          <div>
            <label className={LABEL_CLS}>Work Email *</label>
            <input type="email" required value={inviteForm.email} onChange={(e) => setInviteForm((f) => ({ ...f, email: e.target.value }))} className={INPUT_CLS} />
          </div>
          <div>
            <label className={LABEL_CLS}>Role</label>
            <select value={inviteForm.role} onChange={(e) => setInviteForm((f) => ({ ...f, role: e.target.value as TeamRole }))} className={INPUT_CLS}>
              {ROLES.filter((r) => r !== "Owner").map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button type="button" onClick={() => setInviteOpen(false)} className={BTN_SECONDARY}>Cancel</button>
            <button type="submit" className={BTN_PRIMARY}>Send Demo Invite</button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
