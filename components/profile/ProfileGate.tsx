"use client";

import { useProfile } from "@/lib/store";
import { CompleteProfile } from "./CompleteProfile";
import { WaitingForApproval } from "./WaitingForApproval";

/** Screens open once the account has its details and the head of department has let it in. */
export function ProfileGate({ children }: { children: React.ReactNode }) {
  const profile = useProfile();
  if (profile === null) return <CompleteProfile />;
  if (profile?.role === "pending") return <WaitingForApproval />;
  return children;
}
