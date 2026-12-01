import type { ReactNode } from "react";
import { useGuidelines } from "./Guidelines";
import { asset, btnOutline, card, focusRing } from "./ui";

export function GuidelinesBadge() {
  const { open } = useGuidelines();
  return (
    <button type="button" aria-haspopup="dialog" onClick={open} className={btnOutline}>
      Document guidelines
    </button>
  );
}

export function AppHeader({ onGoHome }: { onGoHome: () => void }) {
  return (
    <header className="w-full border-b border-black bg-white">
      <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-[48px]">
        <button
          type="button"
          onClick={onGoHome}
          className={`cursor-pointer rounded-md font-inter-b text-[24px] leading-[32px] font-bold tracking-[-0.56px] whitespace-nowrap text-[#111827] hover:text-[#1d4ed8] sm:text-[28px] sm:leading-[40px] ${focusRing}`}
        >
          Mobilita
        </button>
        <div className="flex h-[36px] shrink-0 items-center justify-center rounded-[20px] bg-[#f3f4f6] px-[14px] sm:h-[40px] sm:w-[130px] sm:px-[16px]">
          <p className="font-inter-sb text-[16px] leading-[24px] font-semibold whitespace-nowrap text-[#4b5563] sm:text-[18px]">
            Erasmus+
          </p>
        </div>
      </div>
    </header>
  );
}

export function AppFooter({ onContactSupport }: { onContactSupport: () => void }) {
  return (
    <footer className="w-full">
      <div className="mx-auto flex min-h-[64px] max-w-[1440px] flex-col items-stretch justify-between gap-3 px-5 py-[10px] sm:flex-row sm:items-center sm:px-[48px]">
        <GuidelinesBadge />
        <button type="button" onClick={onContactSupport} className={btnOutline}>
          Contact support
        </button>
      </div>
    </footer>
  );
}

export function Page({
  children,
  onContactSupport,
  contentClassName = "gap-[16px] py-[20px]",
}: {
  children: ReactNode;
  onContactSupport: () => void;
  contentClassName?: string;
}) {
  return (
    <div className="flex w-full flex-1 flex-col bg-white">
      <main className="w-full flex-1">
        <div className={`mx-auto flex w-full max-w-[1440px] flex-col items-start px-5 sm:px-[48px] ${contentClassName}`}>
          {children}
        </div>
      </main>
      <AppFooter onContactSupport={onContactSupport} />
    </div>
  );
}

/** Page title. Receives focus after navigation so screen reader users hear where they are. */
export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1
      tabIndex={-1}
      className="w-full font-inter-b text-[30px] leading-[38px] font-bold text-[#111827] outline-none sm:text-[36px] sm:leading-[44px]"
    >
      {children}
    </h1>
  );
}

export function BackButton({ label, icon, onClick }: { label: string; icon: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-[44px] cursor-pointer items-center gap-[12px] rounded-[12px] border border-[#e5e7eb] bg-white px-[16px] py-[8px] transition-colors hover:bg-[#f9fafb] ${focusRing}`}
    >
      <img alt="" src={asset(icon)} className="block size-[28px] shrink-0" />
      <span className="font-inter-sb text-[20px] leading-[28px] font-semibold whitespace-nowrap text-[#111827]">{label}</span>
    </button>
  );
}

export function PassportDetails({ status }: { status: string }) {
  const tile = `flex flex-col items-start gap-[4px] px-[16px] py-[14px] sm:gap-[6px] sm:px-[24px] sm:py-[20px] ${card}`;
  const label = "font-inter-sb text-[16px] leading-[24px] font-semibold text-[#374151] sm:text-[18px] sm:leading-[26px]";
  const value = "font-inter-m text-[19px] leading-[26px] font-medium text-[#111827] sm:text-[22px] sm:leading-[28px]";
  return (
    <div className="flex w-full flex-col items-start gap-[16px]">
      <PageTitle>Passport</PageTitle>
      <dl className="grid w-full grid-cols-2 gap-[12px] sm:flex sm:flex-wrap sm:gap-[16px]">
        <div className={`${tile} sm:w-[320px]`}>
          <dt className={label}>Status</dt>
          <dd className={value}>{status}</dd>
        </div>
        <div className={`${tile} sm:w-[240px]`}>
          <dt className={label}>Deadline</dt>
          <dd className={value}>10.11.26</dd>
        </div>
      </dl>
      <div className={`flex w-full flex-col items-start gap-[12px] px-[16px] py-[16px] sm:px-[24px] sm:py-[20px] ${card}`}>
        <h2 className="font-inter-sb text-[22px] leading-[28px] font-semibold text-[#111827]">Description</h2>
        <p className="font-inter-m text-[18px] leading-[28px] font-medium text-[#374151] sm:text-[20px]">
          Upload a clear scan of your passport as one PDF file. Make sure the document is valid, all details are visible,
          and the file is easy to read.
        </p>
      </div>
    </div>
  );
}
