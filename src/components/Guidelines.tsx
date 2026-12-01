import { createContext, useContext, useEffect, useRef, useState } from "react";
const asset = (name: string) => `/assets/${name}`;

type GuidelinesApi = { open: () => void };
export const GuidelinesContext = createContext<GuidelinesApi>({ open: () => {} });
export const useGuidelines = () => useContext(GuidelinesContext);

const sections = [
  { id: "format", label: "Format" },
  { id: "quality", label: "Quality" },
  { id: "convert", label: "Convert to PDF" },
  { id: "privacy", label: "Privacy" },
] as const;

const sectionTitle = "font-inter-sb text-[22px] leading-[28px] font-semibold text-[#111827]";
const body = "font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]";
const card = "flex flex-col gap-[12px] rounded-[12px] border border-[#e5e7eb] bg-[#f9fafb] px-[24px] py-[20px]";

export default function GuidelinesPanel({
  onClose,
  onContactSupport,
}: {
  onClose: () => void;
  onContactSupport?: () => void;
}) {
  const [active, setActive] = useState<string>("format");
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // Highlight the menu item for the section currently in view.
  const onScroll = () => {
    const root = scrollRef.current;
    if (!root) return;
    const top = root.getBoundingClientRect().top;
    let current: string = sections[0].id;
    for (const s of sections) {
      const el = root.querySelector<HTMLElement>(`#guide-${s.id}`);
      if (el && el.getBoundingClientRect().top - top <= 80) current = s.id;
    }
    setActive(current);
  };

  const goTo = (id: string) => {
    setActive(id);
    scrollRef.current?.querySelector(`#guide-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-[rgba(17,24,39,0.4)]"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="guidelines-title"
        className="animate-slide-in flex h-full w-full max-w-[560px] flex-col bg-white shadow-[-20px_0_40px_-12px_rgba(17,24,39,0.25)] outline-none"
      >
        <div className="flex flex-col gap-[16px] border-b border-[#e5e7eb] px-[28px] pt-[24px] pb-[16px]">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-[4px]">
              <p className="font-inter-sb text-[16px] leading-[24px] font-semibold text-[#4b5563]">Passport upload</p>
              <h2 id="guidelines-title" className="font-inter-b text-[32px] leading-[40px] font-bold text-[#111827]">
                Document guidelines
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-[12px] border border-[#e5e7eb] bg-white px-[16px] font-inter-sb text-[18px] leading-[26px] font-semibold text-[#111827] transition-colors hover:bg-[#f9fafb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
            >
              Close
            </button>
          </div>
          <nav aria-label="Guideline sections" className="-mx-1 flex gap-[8px] overflow-x-auto px-1 pb-1">
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(s.id)}
                aria-current={active === s.id ? "true" : undefined}
                className={`h-[40px] shrink-0 cursor-pointer rounded-[20px] px-[16px] font-inter-sb text-[16px] leading-[24px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] ${
                  active === s.id ? "bg-[#2563eb] text-white" : "bg-[#f3f4f6] text-[#4b5563] hover:bg-[#e5e7eb]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>
        </div>

        <div ref={scrollRef} onScroll={onScroll} className="flex flex-1 flex-col gap-[28px] overflow-y-auto px-[28px] py-[24px]">
          <section id="guide-format" className="flex scroll-mt-4 flex-col gap-[12px]">
            <h3 className={sectionTitle}>Accepted format</h3>
            <div className="flex items-center gap-[16px] rounded-[12px] border border-[#b7d0fc] bg-[#edf4ff] px-[20px] py-[16px]">
              <img alt="" src={asset("e15f4.svg")} className="block h-[22px] w-[20px] shrink-0" />
              <p className="flex-1 font-inter-sb text-[20px] leading-[28px] font-semibold text-[#111827]">PDF (.pdf) only</p>
              <img alt="" src={asset("f04eb.svg")} className="block size-[16px] shrink-0" />
            </div>
            <div className={card}>
              <p className={body}>
                <span className="font-inter-sb font-semibold text-[#111827]">Not accepted:</span> DOCX, DOC, JPG, PNG, HEIC
                and ZIP files.
              </p>
              <p className={body}>
                <span className="font-inter-sb font-semibold text-[#111827]">Maximum size:</span> 10 MB, one file with all
                passport pages.
              </p>
            </div>
          </section>

          <section id="guide-quality" className="flex scroll-mt-4 flex-col gap-[12px]">
            <h3 className={sectionTitle}>Quality checklist</h3>
            {[
              { icon: "7c8d3.svg", title: "Valid document", text: "Make sure your passport is still valid." },
              { icon: "c1e7d.svg", title: "Readable details", text: "Avoid blur, glare and reflections." },
              { icon: "c1e7d.svg", title: "Complete image", text: "Keep all document details in view." },
            ].map((c) => (
              <div key={c.title} className="flex items-center gap-[12px]">
                <img alt="" src={asset(c.icon)} className="block size-[28px] shrink-0" />
                <div className="flex flex-col gap-[4px]">
                  <p className="font-inter-sb text-[20px] leading-[28px] font-semibold text-[#111827]">{c.title}</p>
                  <p className="font-inter-m text-[18px] leading-[26px] font-medium text-[#4a5769]">{c.text}</p>
                </div>
              </div>
            ))}
          </section>

          <section id="guide-convert" className="flex scroll-mt-4 flex-col gap-[12px]">
            <h3 className={sectionTitle}>Convert your file to PDF</h3>
            {[
              { n: 1, title: "Word document", text: "Open the file, choose File → Save as, then select PDF." },
              { n: 2, title: "Photo on your phone", text: "Open the photo, choose Print or Share, then Save as PDF." },
              { n: 3, title: "Scanner app", text: "Scan all pages, then use Export and choose PDF." },
            ].map((s) => (
              <div key={s.n} className="flex gap-[12px] rounded-[12px] border border-[#e5e7eb] bg-[#f9fafb] px-[20px] py-[16px]">
                <div className="flex size-[48px] shrink-0 items-center justify-center rounded-[20px] bg-[#eff6ff]">
                  <p className="font-inter-sb text-[22px] leading-[28px] font-semibold text-[#2563eb]">{s.n}</p>
                </div>
                <div className="flex flex-col gap-[4px]">
                  <p className="font-inter-sb text-[20px] leading-[28px] font-semibold text-[#111827]">{s.title}</p>
                  <p className={body}>{s.text}</p>
                </div>
              </div>
            ))}
          </section>

          <section id="guide-privacy" className="flex scroll-mt-4 flex-col gap-[12px] pb-[8px]">
            <h3 className={sectionTitle}>Privacy</h3>
            <div className="flex items-center gap-[12px]">
              <img alt="" src={asset("a7228.svg")} className="block size-[28px] shrink-0" />
              <p className={`flex-1 ${body}`}>
                Keep your passport private. Don’t email passport files, photos or personal details.
              </p>
            </div>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-[12px] border-t border-[#e5e7eb] px-[28px] py-[16px]">
          {onContactSupport && (
            <button
              type="button"
              onClick={onContactSupport}
              className="flex min-h-[56px] cursor-pointer items-center rounded-[12px] border border-[#e5e7eb] bg-white px-[24px] font-inter-sb text-[18px] leading-[26px] font-semibold text-[#2563eb] transition-colors hover:bg-[#f8fbff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
            >
              Still need help?
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[56px] cursor-pointer items-center rounded-[12px] bg-[#2563eb] px-[28px] font-inter-sb text-[18px] leading-[26px] font-semibold text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
