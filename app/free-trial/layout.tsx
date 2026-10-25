import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Start Your Free Trial — AI Recruiting, Recall & Onboarding",
  description: "Try Hireytics free. Automate OCR resume screening, asynchronous AI voice interviews, Recall candidate memory, and onboarding in one affordable platform.",
  path: "/free-trial",
});

export default function FreeTrialLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
