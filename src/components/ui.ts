// Shared design tokens and class recipes, so every screen uses the same buttons, cards and fields.

export const asset = (name: string) => `/assets/${name}`;

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]";

const buttonBase =
  "inline-flex min-h-[56px] cursor-pointer items-center justify-center gap-[10px] rounded-[12px] px-[24px] py-[12px] text-center font-inter-sb text-[18px] leading-[26px] font-semibold transition-colors sm:px-[28px] sm:text-[20px] sm:leading-[28px]";

/** Main action of a section. */
export const btnPrimary = `${buttonBase} bg-[#2563eb] text-white hover:bg-[#1d4ed8] disabled:cursor-wait disabled:bg-[#6f98ee] ${focusRing}`;

/** Alternative action next to a primary button. */
export const btnSecondary = `${buttonBase} border border-[#d1d5db] bg-white text-[#1d4ed8] hover:bg-[#f8fbff] ${focusRing}`;

/** Persistent help actions in the footer and inside cards. */
export const btnOutline = `flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[8px] border-[1.5px] border-[#2563eb] bg-[#eff5ff] px-[20px] font-inter-sb text-[18px] leading-[26px] font-semibold whitespace-nowrap text-[#1d4ed8] transition-colors hover:bg-[#dbe8ff] sm:w-[226px] ${focusRing}`;

export const card = "rounded-[12px] border border-[#e5e7eb] bg-[#f9fafb]";

export const fieldLabel = "font-inter-sb text-[18px] leading-[26px] font-semibold text-[#111827]";

export const field = `w-full rounded-[10px] border bg-white px-[14px] py-[12px] font-inter-m text-[18px] leading-[26px] font-medium text-[#111827] ${focusRing}`;
