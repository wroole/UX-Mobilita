import type { ReactNode } from "react";
import { useGuidelines } from "./Guidelines";

export const asset = (name: string) => `/assets/${name}`;

const outlineButton =
  "flex h-[44px] w-full items-center justify-center rounded-[8px] border-[1.5px] border-[#2563eb] bg-[#eff5ff] px-[20px] font-inter-sb text-[18px] leading-[26px] font-semibold whitespace-nowrap text-[#1d4ed8] sm:w-[226px]";
const outlineInteractive =
  "cursor-pointer transition-colors hover:bg-[#dbe8ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]";

export function GuidelinesBadge() {
  const { open } = useGuidelines();
  return (
    <button type="button" aria-haspopup="dialog" onClick={open} className={`${outlineButton} ${outlineInteractive}`}>
      Document guidelines
    </button>
  );
}

export function AppHeader({ onGoHome }: { onGoHome: () => void }) {
  return (
    <header className="w-full border-b border-black bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-[48px]">
        <button
          type="button"
          onClick={onGoHome}
          className="font-inter-b text-[28px] leading-[40px] font-bold tracking-[-0.56px] whitespace-nowrap text-[#111827] cursor-pointer rounded-md hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563eb]"
        >
          Mobilita
        </button>
        <div className="flex h-[40px] w-[130px] shrink-0 items-center justify-center rounded-[20px] bg-[#f3f4f6] px-[16px]">
          <p className="font-inter-sb text-[18px] leading-[24px] font-semibold whitespace-nowrap text-[#4b5563]">Erasmus+</p>
        </div>
      </div>
    </header>
  );
}

export function AppFooter({ onContactSupport }: { onContactSupport?: () => void }) {
  return (
    <footer className="w-full">
      <div className="mx-auto flex min-h-[64px] max-w-[1440px] flex-col items-stretch justify-between gap-3 px-5 py-[10px] sm:flex-row sm:items-center sm:px-[48px]">
        <GuidelinesBadge />
        {onContactSupport ? (
          <button
            type="button"
            onClick={onContactSupport}
            className={`${outlineButton} ${outlineInteractive}`}
          >
            Contact support
          </button>
        ) : (
          <div className={outlineButton}>Contact support</div>
        )}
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
  onContactSupport?: () => void;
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

export function BackButton({ label, icon, onClick }: { label: string; icon: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[44px] cursor-pointer items-center gap-[12px] rounded-[12px] border border-[#e5e7eb] bg-white px-[16px] py-[8px] transition-colors hover:bg-[#f9fafb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
    >
      <img alt="" src={asset(icon)} className="block size-[28px] shrink-0" />
      <span className="font-inter-sb text-[20px] leading-[28px] font-semibold whitespace-nowrap text-[#111827]">
        {label}
      </span>
    </button>
  );
}

export function PassportDetails({ status }: { status: string }) {
  return (
    <div className="flex w-full flex-col items-start gap-[16px]">
      <h1 className="w-full font-inter-b text-[36px] leading-[44px] font-bold text-[#111827]">Passport</h1>
      <div className="flex w-full flex-wrap items-start gap-[16px] whitespace-nowrap">
        <div className="flex w-full flex-col items-start gap-[6px] rounded-[12px] border border-[#e5e7eb] bg-[#f9fafb] px-[24px] py-[20px] sm:w-[320px]">
          <p className="font-inter-sb text-[18px] leading-[26px] font-semibold text-[#374151]">Status</p>
          <p className="font-inter-m text-[22px] leading-[28px] font-medium text-[#111827]">{status}</p>
        </div>
        <div className="flex w-full flex-col items-start gap-[6px] rounded-[12px] border border-[#e5e7eb] bg-[#f9fafb] px-[24px] py-[20px] sm:w-[240px]">
          <p className="font-inter-sb text-[18px] leading-[26px] font-semibold text-[#374151]">Deadline</p>
          <p className="font-inter-m text-[22px] leading-[28px] font-medium text-[#111827]">10.11.26</p>
        </div>
      </div>
      <div className="flex w-full flex-col items-start gap-[12px] rounded-[12px] border border-[#e5e7eb] bg-[#f9fafb] px-[24px] py-[20px] leading-[28px]">
        <p className="font-inter-sb text-[22px] font-semibold text-[#111827]">Description</p>
        <p className="font-inter-m text-[20px] font-medium text-[#374151]">
          Upload a clear scan or photo of your passport. Make sure the document is valid, all details are visible, and the
          file is easy to read.
        </p>
      </div>
    </div>
  );
}
