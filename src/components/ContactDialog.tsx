import { useId, useRef, useState, type FormEvent } from "react";
import { useFocusTrap } from "../lib/useFocusTrap";
import { asset, btnPrimary, btnSecondary, field, fieldLabel, focusRing } from "./ui";

export type ContactKind = "support" | "coordinator";

const config: Record<
  ContactKind,
  { title: string; recipient: string; intro: string; topics: string[]; replyTime: string; extra?: string }
> = {
  support: {
    title: "Email support",
    recipient: "Mobilita support",
    intro: "For upload or conversion problems. Describe the error and the app you used to export the file.",
    topics: ["Upload or conversion problem", "Technical problem with Mobilita", "Something else"],
    replyTime: "1 working day",
  },
  coordinator: {
    title: "Contact your coordinator",
    recipient: "your Erasmus+ coordinator",
    intro: "For document requirements or deadline questions.",
    topics: ["Document requirements", "Deadline question", "Something else"],
    replyTime: "3 working days",
    extra: "International Office · office hours Mon–Thu, 9:00–12:00",
  },
};

const MIN_LENGTH = 10;

export default function ContactDialog({
  kind,
  prefill = "",
  onClose,
}: {
  kind: ContactKind;
  prefill?: string;
  onClose: () => void;
}) {
  const c = config[kind];
  const id = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);
  const [topic, setTopic] = useState(c.topics[0]);
  const [message, setMessage] = useState(prefill);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"form" | "sending" | "sent">("form");
  const [reference, setReference] = useState("");
  useFocusTrap(dialogRef, onClose);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (message.trim().length < MIN_LENGTH) {
      setError(`Describe your problem in at least ${MIN_LENGTH} characters.`);
      document.getElementById(`${id}-message`)?.focus();
      return;
    }
    setError(null);
    setPhase("sending");
    // Simulated request: there is no backend in the prototype.
    window.setTimeout(() => {
      setReference(`MOB-${Math.floor(1000 + Math.random() * 9000)}`);
      setPhase("sent");
      requestAnimationFrame(() => doneRef.current?.focus());
    }, 900);
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-[rgba(17,24,39,0.4)] sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && phase !== "sending" && onClose()}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        className="animate-dialog-in flex max-h-[92dvh] w-full flex-col overflow-y-auto rounded-t-[16px] bg-white shadow-[0_20px_40px_-12px_rgba(17,24,39,0.25)] outline-none sm:max-w-[560px] sm:rounded-[16px]"
      >
        {phase === "sent" ? (
          <div role="status" className="flex flex-col items-start gap-[16px] p-[24px] sm:p-[28px]">
            <div className="flex size-[64px] items-center justify-center rounded-[24px] bg-[#dcfce7]">
              <img alt="" src={asset("7d0ad.svg")} className="block size-[32px]" />
            </div>
            <h2 id={`${id}-title`} className="font-inter-b text-[28px] leading-[36px] font-bold text-[#111827]">
              Message sent
            </h2>
            <p className="font-inter-m text-[18px] leading-[28px] font-medium text-[#374151]">
              Your message about “{topic}” was sent to {c.recipient}. You’ll get a reply to your university email within{" "}
              {c.replyTime}.
            </p>
            <p className="rounded-[10px] bg-[#f3f4f6] px-[14px] py-[8px] font-inter-sb text-[16px] leading-[24px] font-semibold text-[#374151]">
              Reference number: {reference}
            </p>
            <button ref={doneRef} type="button" onClick={onClose} className={`${btnPrimary} w-full sm:w-auto`}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-[18px] p-[24px] sm:p-[28px]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-[4px]">
                <p className="font-inter-sb text-[16px] leading-[24px] font-semibold text-[#4b5563]">To: {c.recipient}</p>
                <h2 id={`${id}-title`} className="font-inter-b text-[28px] leading-[36px] font-bold text-[#111827]">
                  {c.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={phase === "sending"}
                className={`flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-[12px] border border-[#e5e7eb] bg-white px-[16px] font-inter-sb text-[18px] leading-[26px] font-semibold text-[#111827] transition-colors hover:bg-[#f9fafb] ${focusRing}`}
              >
                Close
              </button>
            </div>
            <p className="font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]">{c.intro}</p>
            {c.extra && (
              <p className="font-inter-m text-[16px] leading-[24px] font-medium text-[#4b5563]">{c.extra}</p>
            )}

            <div className="flex flex-col gap-[8px]">
              <label htmlFor={`${id}-topic`} className={fieldLabel}>
                Topic
              </label>
              <select
                id={`${id}-topic`}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className={`${field} border-[#d1d5db]`}
              >
                {c.topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-[8px]">
              <label htmlFor={`${id}-message`} className={fieldLabel}>
                Message
              </label>
              <textarea
                id={`${id}-message`}
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError(null);
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={`${id}-hint${error ? ` ${id}-error` : ""}`}
                placeholder="What happened and what have you already tried?"
                className={`${field} resize-y ${error ? "border-[#b91c1c]" : "border-[#d1d5db]"}`}
              />
              {error && (
                <p id={`${id}-error`} className="font-inter-sb text-[16px] leading-[24px] font-semibold text-[#b91c1c]">
                  {error}
                </p>
              )}
              <p id={`${id}-hint`} className="flex items-start gap-[8px] font-inter-m text-[16px] leading-[24px] font-medium text-[#4b5563]">
                <img alt="" src={asset("a7228.svg")} className="mt-[2px] block size-[20px] shrink-0" />
                Don’t include passport numbers, photos or other personal details.
              </p>
            </div>

            <div className="flex flex-col-reverse gap-[12px] sm:flex-row sm:justify-end">
              <button type="button" onClick={onClose} disabled={phase === "sending"} className={btnSecondary}>
                Cancel
              </button>
              <button type="submit" disabled={phase === "sending"} className={btnPrimary}>
                {phase === "sending" ? "Sending…" : "Send message"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
