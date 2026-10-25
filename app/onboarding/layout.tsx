import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Employee & Candidate Onboarding Software",
  description: "Seamlessly transition hired candidates from AI voice interviews and Recall evaluations into automated employee onboarding, document collection, and day-one readiness.",
  path: "/onboarding",
});

export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
