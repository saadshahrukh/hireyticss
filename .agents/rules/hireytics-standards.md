---
description: UI/UX, icon library, copywriting, and billing standards for the Hireytics marketing site.
---

# Hireytics Workspace Standards

## 1. Visual Design & Copywriting
- Follow clean, understated SaaS standards (Google, Stripe, Untitled UI).
- Avoid generic "AI-generated" styling: no glowing neon icon boxes, no `Sparkles` icons as filler, and no hype buzzwords or generic AI jargon in UI copy.
- Use original Hireytics brand assets (`/logo-icon.png`, `/logo-blue.png`, `/logo-grad.png`, and the 5-node Recall hub-and-spoke emblem) wherever brand iconography is needed.

## 2. Icon Library
- Do not introduce `lucide-react` icons in newly built or redesigned UI components.
- Prefer **Phosphor Icons (`react-icons/pi`)** — specifically Duotone (`Pi*Duotone`) for feature/content icons and Bold (`Pi*Bold`) for navigation arrows, chevrons, and controls.

## 3. Preserving Custom Interactive Pages
- Never overwrite custom interactive page UIs (`/onboarding`, `/free-trial`) when adding SEO metadata, OpenGraph tags, or JSON-LD schemas. Place route metadata in `layout.tsx` or non-visual wrappers unless the user explicitly asks for UI changes.

## 4. Payments & Billing Security (Pre-Gateway Phase)
- Do not render raw credit card number / CVC / expiry forms unless a live payment processor (e.g., Stripe) is explicitly integrated.
- Use an Order Summary & Activation Request flow that dispatches details with a unique Order Reference ID to `info@hireytics.com`, instructs users that official payment links come exclusively from `info@hireytics.com`, and warns that payment links from any other sender are fraudulent and non-refundable.
