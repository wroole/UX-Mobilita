import { useEffect, useRef, useState } from "react";
import { asset } from "./Layout";

export type PickedFile = "pdf" | "docx";

const files: { id: PickedFile; name: string; size: string }[] = [
  { id: "pdf", name: "passport.pdf", size: "248 KB" },
  { id: "docx", name: "passport.docx", size: "32 KB" },
];

export default function FilePicker({ onCancel, onOpen }: { onCancel: () => void; onOpen: (file: PickedFile) => void }) {
  const [selected, setSelected] = useState<PickedFile | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[rgba(17,24,39,0.4)] p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="file-picker-title"
        className="animate-dialog-in flex w-full max-w-[400px] flex-col items-start gap-[12px] overflow-clip rounded-[12px] border border-[#e2e5eb] bg-white p-[24px] shadow-[0_20px_40px_-12px_rgba(17,24,39,0.25)] outline-none"
      >
        <div className="flex w-full flex-col items-start gap-[4px]">
          <p id="file-picker-title" className="w-full font-inter-sb text-[20px] leading-[24px] font-semibold text-[#20242c]">
            Choose a file
          </p>
          <p className="w-full font-inter-r text-[12px] leading-[16px] font-normal text-[#6b7280]">
            Select a document to open.
          </p>
        </div>

        <div className="flex w-full flex-col items-start" role="radiogroup" aria-label="Files">
          {files.map((file) => {
            const isSelected = selected === file.id;
            const base = selected === null ? "bg-[#f9fafb] border-transparent" : "bg-white border-[rgba(255,255,255,0)]";
            return (
              <button
                key={file.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelected(file.id)}
                onDoubleClick={() => onOpen(file.id)}
                className={`flex h-[44px] w-full cursor-pointer items-center gap-[12px] rounded-[6px] border px-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[#2563eb] ${
                  isSelected ? "border-[#b7d0fc] bg-[#edf4ff]" : `${base} hover:bg-[#f3f4f6]`
                }`}
              >
                <img alt="" src={asset(isSelected ? "e15f4.svg" : "8c338.svg")} className="block h-[22px] w-[20px] shrink-0" />
                <span
                  className={`min-w-px flex-1 text-left text-[13px] text-[#20242c] ${
                    isSelected ? "font-inter-sb font-semibold" : "font-inter-r font-normal"
                  }`}
                >
                  {file.name}
                </span>
                <span className="shrink-0 font-inter-r text-[12px] font-normal whitespace-nowrap text-[#697180]">{file.size}</span>
                <img alt="" src={asset(isSelected ? "f04eb.svg" : "0bc19.svg")} className="block size-[16px] shrink-0" />
              </button>
            );
          })}
        </div>

        <div className="flex h-[44px] w-full items-end justify-end gap-[8px]">
          <button
            type="button"
            onClick={onCancel}
            className="flex h-[34px] w-[80px] cursor-pointer items-center justify-center rounded-[6px] border border-[#e2e5eb] bg-white font-inter-m text-[13px] font-medium whitespace-nowrap text-[#20242c] transition-colors hover:bg-[#f9fafb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={selected === null}
            onClick={() => selected && onOpen(selected)}
            className={`flex h-[34px] w-[80px] items-center justify-center rounded-[6px] border font-inter-m text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] ${
              selected === null
                ? "cursor-not-allowed border-[#e5e7eb] bg-[#e5e7eb] text-[#9ca3af]"
                : "cursor-pointer border-[#2563eb] bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
            }`}
          >
            Open
          </button>
        </div>
      </div>
    </div>
  );
}
