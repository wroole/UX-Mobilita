import { useEffect, useRef } from "react";
import { BackButton, Page, PassportDetails } from "../components/Layout";
import { asset, btnPrimary, btnSecondary, card, focusRing } from "../components/ui";
import { MAX_FILE_SIZE, fileExtension, formatFileSize, type UploadError, type UploadedFile } from "../lib/upload";
import { useFileDrop } from "../lib/useFileDrop";

export type PassportState = "not-started" | "uploading" | "failed" | "uploaded";

const statusLabel: Record<PassportState, string> = {
  "not-started": "Not started",
  uploading: "Uploading…",
  failed: "Upload failed",
  uploaded: "Uploaded",
};

const backIcon: Record<PassportState, string> = {
  "not-started": "54f7e.svg",
  uploading: "54f7e.svg",
  failed: "55958.svg",
  uploaded: "d9c21.svg",
};

const sectionTitle = "font-inter-sb text-[22px] leading-[30px] font-semibold text-[#111827] sm:text-[24px] sm:leading-[32px]";
const bodyText = "font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]";
const resultTitle = "w-full font-inter-b text-[26px] leading-[34px] font-bold text-[#111827] sm:text-[32px] sm:leading-[40px]";
const resultText = "w-full font-inter-m text-[18px] leading-[28px] font-medium text-[#374151] sm:text-[20px]";
const maxSize = formatFileSize(MAX_FILE_SIZE);

function errorCopy(error: UploadError, file: UploadedFile) {
  switch (error) {
    case "format": {
      const ext = fileExtension(file.name);
      return {
        title: "Unsupported format",
        text: `“${file.name}” is ${ext ? `a ${ext} file` : "not a PDF"}, so it wasn’t uploaded. Export your passport as a PDF (.pdf) and try again. Document guidelines show how.`,
        support: "I can’t convert — get support",
      };
    }
    case "size":
      return {
        title: "File is too large",
        text: `“${file.name}” is ${formatFileSize(file.size)}. The maximum size is ${maxSize}. Scan at a lower resolution or compress the PDF, then try again.`,
        support: "I can’t make it smaller — get support",
      };
    case "empty":
      return {
        title: "File is empty",
        text: `“${file.name}” has no content. Export the PDF again and check that it opens on your device.`,
        support: "Get support",
      };
  }
}

export default function Passport({
  state,
  error,
  file,
  onBack,
  onFile,
  onGetSupport,
  onMarkReady,
}: {
  state: PassportState;
  error: UploadError | null;
  file: UploadedFile | null;
  onBack: () => void;
  onFile: (file: File) => void;
  onGetSupport: () => void;
  onMarkReady: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const { isOver, handlers } = useFileDrop(onFile);
  const openPicker = () => inputRef.current?.click();

  // Bring the result into view; on phones it sits below the passport details.
  useEffect(() => {
    if (state !== "not-started") resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state, file]);

  const dropHighlight = isOver ? "border-[#2563eb] bg-[#eff5ff]" : "";

  return (
    <Page onContactSupport={onGetSupport}>
      <BackButton label="Back" icon={backIcon[state]} onClick={onBack} />
      <PassportDetails status={statusLabel[state]} />

      {/* Real file input, opened by the "Choose file" buttons. */}
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => {
          const picked = e.target.files?.[0];
          e.target.value = ""; // allow choosing the same file again
          if (picked) onFile(picked);
        }}
      />

      {state === "not-started" && (
        <>
          <section
            aria-labelledby="upload-title"
            {...handlers}
            className={`flex w-full flex-col items-start rounded-[12px] border-2 border-dashed p-[20px] transition-colors sm:p-[28px] ${
              dropHighlight || "border-[#cbd5e1] bg-[#f9fafb]"
            }`}
          >
            <div className="flex w-full flex-col items-start gap-[20px] md:flex-row md:items-center md:gap-[24px]">
              <div className="flex size-[64px] shrink-0 items-center justify-center rounded-[18px] bg-[#e8f0ff] sm:size-[80px] sm:rounded-[20px]">
                <img alt="" src={asset("f1c41.svg")} className="block size-[40px] sm:size-[48px]" />
              </div>
              <div className="flex min-w-px flex-1 flex-col items-start gap-[6px]">
                <h2 id="upload-title" className={sectionTitle}>
                  {isOver ? "Drop the file to upload it" : "Upload your passport"}
                </h2>
                <p className={bodyText}>
                  <span className="hidden md:inline pointer-coarse:hidden">Drag and drop a file here or choose one from your device.</span>
                  <span className="md:hidden pointer-coarse:inline">Choose the PDF file from your device.</span>
                </p>
                <p className={bodyText}>Accepted format: PDF (.pdf) only, up to {maxSize}.</p>
              </div>
              <button
                type="button"
                onClick={openPicker}
                className={`flex min-h-[56px] w-full shrink-0 cursor-pointer items-center justify-center gap-[12px] rounded-[12px] border border-[#d1d5db] bg-white px-[24px] py-[14px] transition-colors hover:border-[#b7d0fc] hover:bg-[#f8fbff] md:w-auto md:min-w-[210px] ${focusRing}`}
              >
                <img alt="" src={asset("2b60e.svg")} className="block size-[28px] shrink-0" />
                <span className="font-inter-sb text-[18px] leading-[26px] font-semibold whitespace-nowrap text-[#1d4ed8]">
                  Choose file
                </span>
              </button>
            </div>
          </section>

          <section aria-labelledby="before-title" className="flex w-full flex-col items-start gap-[10px]">
            <h2 id="before-title" className="w-full font-inter-sb text-[22px] leading-[28px] font-semibold text-[#111827]">
              Before you upload
            </h2>
            <ul className="grid w-full grid-cols-1 gap-[16px] md:grid-cols-3 md:gap-[24px]">
              {[
                { icon: "7c8d3.svg", title: "Valid document", text: "Make sure your passport is still valid." },
                { icon: "c1e7d.svg", title: "Readable details", text: "Avoid blur, glare and reflections." },
                { icon: "c1e7d.svg", title: "Complete image", text: "Keep all document details in view." },
              ].map((c) => (
                <li key={c.title} className="flex items-center gap-[12px]">
                  <img alt="" src={asset(c.icon)} className="block size-[28px] shrink-0" />
                  <div className="flex min-w-px flex-1 flex-col items-start gap-[4px]">
                    <p className="font-inter-sb text-[20px] leading-[28px] font-semibold text-[#111827]">{c.title}</p>
                    <p className="font-inter-m text-[18px] leading-[26px] font-medium text-[#4a5769]">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      {state === "uploading" && file && (
        <div ref={resultRef} role="status" className={`animate-fade-in flex w-full flex-col gap-[16px] p-[20px] sm:p-[28px] ${card}`}>
          <h2 className={sectionTitle}>Uploading your passport…</h2>
          <p className={`${bodyText} break-all`}>
            {file.name} · {formatFileSize(file.size)}
          </p>
          <div className="h-[8px] w-full overflow-hidden rounded-full bg-[#e5e7eb]">
            <div className="animate-progress h-full rounded-full bg-[#2563eb]" />
          </div>
        </div>
      )}

      {state === "failed" && error && file && (
        <div
          ref={resultRef}
          role="alert"
          {...handlers}
          className={`animate-fade-in flex w-full flex-col items-start gap-[20px] rounded-[12px] border-2 p-[20px] transition-colors sm:p-[28px] ${
            dropHighlight || "border-[#f3e3b5] bg-[#fffcf4]"
          }`}
        >
          <div className="flex w-full flex-col items-start gap-[16px] sm:flex-row sm:items-center sm:gap-[24px]">
            <div className="flex size-[64px] shrink-0 items-center justify-center rounded-[24px] bg-[#fef3c7] sm:size-[88px] sm:rounded-[36px]">
              <img alt="" src={asset("ff5d8.svg")} className="block size-[32px] sm:size-[40px]" />
            </div>
            <div className="flex min-w-px flex-1 flex-col items-start gap-[8px]">
              <h2 className={resultTitle}>{errorCopy(error, file).title}</h2>
              <p className={`${resultText} break-words`}>{errorCopy(error, file).text}</p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[12px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-[16px]">
            <button type="button" onClick={openPicker} className={btnPrimary}>
              Upload another file
            </button>
            <button type="button" onClick={onGetSupport} className={btnSecondary}>
              {errorCopy(error, file).support}
            </button>
          </div>
          <p className="font-inter-m text-[16px] leading-[24px] font-medium text-[#4b5563] hidden md:block pointer-coarse:hidden">
            You can also drop a new file onto this box.
          </p>
        </div>
      )}

      {state === "uploaded" && file && (
        <div ref={resultRef} role="status" className="animate-fade-in flex w-full flex-col items-start gap-[20px] rounded-[12px] border-2 border-[#c6ecd4] bg-[#f6fcf8] p-[20px] sm:p-[28px]">
          <div className="flex w-full flex-col items-start gap-[16px] sm:flex-row sm:items-center sm:gap-[24px]">
            <div className="flex size-[64px] shrink-0 items-center justify-center rounded-[24px] bg-[#dcfce7] sm:size-[88px] sm:rounded-[36px]">
              <img alt="" src={asset("7d0ad.svg")} className="block size-[32px] sm:size-[40px]" />
            </div>
            <div className="flex min-w-px flex-1 flex-col items-start gap-[8px]">
              <h2 className={resultTitle}>Upload complete</h2>
              <p className={resultText}>
                Your passport has been uploaded. Check the file below, then mark it as ready to return to your documents.
              </p>
            </div>
          </div>
          <div className="flex w-full items-center gap-[12px] rounded-[10px] border border-[#e5e7eb] bg-white px-[16px] py-[12px] sm:w-auto sm:min-w-[360px]">
            <img alt="" src={asset("e15f4.svg")} className="block h-[22px] w-[20px] shrink-0" />
            <p className="min-w-px flex-1 font-inter-sb text-[18px] leading-[26px] font-semibold break-all text-[#111827]">{file.name}</p>
            <p className="shrink-0 font-inter-m text-[16px] font-medium whitespace-nowrap text-[#4b5563]">{formatFileSize(file.size)}</p>
          </div>
          <div className="flex w-full flex-col gap-[12px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-[16px]">
            <button type="button" onClick={onMarkReady} className={btnPrimary}>
              Mark as ready
            </button>
            <button type="button" onClick={openPicker} className={btnSecondary}>
              Replace file
            </button>
          </div>
        </div>
      )}
    </Page>
  );
}
