// Payload-First Security Test Spec (documentation / emulator suite scaffold)
// Execute against the Firebase Firestore Emulator with @firebase/rules-unit-testing if installed locally.

export const DIRTY_DOZEN_EXPECTATIONS = [
  { id: 1, name: "Unauthenticated Lead Read", op: "get", path: "leads/lead-1", expected: "PERMISSION_DENIED" },
  { id: 2, name: "Unauthenticated Draft Blog Read", op: "get", path: "blogPosts/bl-draft", expected: "PERMISSION_DENIED" },
  { id: 3, name: "Unfiltered Blog List Query", op: "list", path: "blogPosts", expected: "PERMISSION_DENIED" },
  { id: 4, name: "Unverified Admin Email Spoof", op: "get", path: "invoices/inv-1", expected: "PERMISSION_DENIED" },
  { id: 5, name: "Self-Assigned Admin Escalation", op: "create", path: "admins/attacker-uid", expected: "PERMISSION_DENIED" },
  { id: 6, name: "Shadow Field on Blog Create", op: "create", path: "blogPosts/bl-x", expected: "PERMISSION_DENIED" },
  { id: 7, name: "Oversized Blog Content > 50k", op: "create", path: "blogPosts/bl-big", expected: "PERMISSION_DENIED" },
  { id: 8, name: "Invalid Document ID Pattern", op: "create", path: "leads/bad$id!", expected: "PERMISSION_DENIED" },
  { id: 9, name: "Client Forged Activity Timestamp", op: "create", path: "activities/act-1", expected: "PERMISSION_DENIED" },
  { id: 10, name: "Unbounded Client Notes Array > 50", op: "update", path: "clients/cl-1", expected: "PERMISSION_DENIED" },
  { id: 11, name: "Invalid Invoice Status Enum", op: "update", path: "invoices/inv-1", expected: "PERMISSION_DENIED" },
  { id: 12, name: "Non-Admin Update Published Blog", op: "update", path: "blogPosts/bl-pub", expected: "PERMISSION_DENIED" },
] as const;
