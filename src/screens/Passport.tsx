import { BackButton, Page, PassportDetails, asset } from "../components/Layout";

export type PassportState = "not-started" | "failed" | "uploaded";

const primaryBtn =
  "flex min-h-[56px] cursor-pointer items-center rounded-[12px] border border-[#2563eb] bg-[#2563eb] px-[28px] py-[14px] font-inter-sb text-[20px] leading-[28px] font-semibold text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]";

export default function Passport({
  state,
  onBack,
  onChooseFile,
  onGetSupport,
  onMarkReady,
}: {
  state: PassportState;
  onBack: () => void;
  onChooseFile: () => void;
  onGetSupport: () => void;
  onMarkReady: () => void;
}) {
  const status = state === "failed" ? "Upload failed" : state === "uploaded" ? "Uploaded" : "Not started";
  const backIcon = state === "failed" ? "55958.svg" : state === "uploaded" ? "d9c21.svg" : "54f7e.svg";

  return (
    <Page onContactSupport={onGetSupport}>
      <BackButton label="Back" icon={backIcon} onClick={onBack} />
      <PassportDetails status={status} />

      {state === "not-started" && (
        <>
          <div className="flex min-h-[164px] w-full flex-col items-start rounded-[12px] border border-dashed border-[#e5e7eb] bg-[#f9fafb] p-[28px]">
            <div className="flex min-h-[104px] w-full flex-col items-start gap-[24px] md:flex-row md:items-center">
              <div className="flex size-[80px] shrink-0 items-center justify-center rounded-[20px] bg-[#e8f0ff]">
                <img alt="" src={asset("f1c41.svg")} className="block size-[48px]" />
              </div>
              <div className="flex min-w-px flex-1 flex-col items-start gap-[6px]">
                <p className="font-inter-sb text-[24px] leading-[32px] font-semibold text-[#111827]">Upload your passport</p>
                <p className="font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]">
                  Drag and drop a file here or choose one from your device.
                </p>
                <p className="font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]">
                  Accepted format: PDF (.pdf) only.
                </p>
              </div>
              <button
                type="button"
                onClick={onChooseFile}
                className="flex min-h-[56px] min-w-[210px] shrink-0 cursor-pointer items-center gap-[12px] rounded-[12px] border border-[#e5e7eb] bg-white px-[24px] py-[14px] transition-colors hover:border-[#b7d0fc] hover:bg-[#f8fbff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
              >
                <img alt="" src={asset("2b60e.svg")} className="block size-[28px] shrink-0" />
                <span className="font-inter-sb text-[18px] leading-[26px] font-semibold whitespace-nowrap text-[#2563eb]">Choose file</span>
              </button>
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-[10px]">
            <p className="w-full font-inter-sb text-[22px] leading-[28px] font-semibold text-[#111827]">Before you upload</p>
            <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3">
              {[
                { icon: "7c8d3.svg", title: "Valid document", text: "Make sure your passport is still valid." },
                { icon: "c1e7d.svg", title: "Readable details", text: "Avoid blur, glare and reflections." },
                { icon: "c1e7d.svg", title: "Complete image", text: "Keep all document details in view." },
              ].map((c) => (
                <div key={c.title} className="flex items-center gap-[12px]">
                  <img alt="" src={asset(c.icon)} className="block size-[28px] shrink-0" />
                  <div className="flex min-w-px flex-1 flex-col items-start gap-[4px]">
                    <p className="font-inter-sb text-[20px] leading-[28px] font-semibold text-[#111827]">{c.title}</p>
                    <p className="font-inter-m text-[18px] leading-[26px] font-medium text-[#4a5769]">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {state === "failed" && (
        <div role="alert" className="animate-fade-in flex w-full flex-col items-start gap-[20px] rounded-[12px] border border-[#e5e7eb] bg-[#fffcf4] p-[28px]">
          <div className="flex w-full flex-col items-start gap-[24px] sm:flex-row sm:items-center">
            <div className="flex size-[88px] shrink-0 items-center justify-center rounded-[36px] bg-[#fef3c7]">
              <img alt="" src={asset("ff5d8.svg")} className="block size-[40px]" />
            </div>
            <div className="flex min-w-px flex-1 flex-col items-start gap-[8px]">
              <p className="w-full font-inter-b text-[32px] leading-[40px] font-bold text-[#111827]">Unsupported format</p>
              <p className="w-full font-inter-m text-[20px] leading-[28px] font-medium text-[#374151]">
                This file type isn’t accepted, so your document wasn’t uploaded. Check Document guidelines, then export your
                file in an accepted format and try again.
              </p>
            </div>
          </div>
          <div className="flex w-full flex-wrap items-center gap-[16px]">
            <button type="button" onClick={onChooseFile} className={primaryBtn}>
              Upload another file
            </button>
            <button
              type="button"
              onClick={onGetSupport}
              className="flex min-h-[56px] cursor-pointer items-center rounded-[12px] border border-[#e5e7eb] bg-white px-[28px] py-[14px] font-inter-sb text-[20px] leading-[28px] font-semibold text-[#2563eb] transition-colors hover:bg-[#f8fbff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
            >
              I can’t convert — get support
            </button>
          </div>
        </div>
      )}

      {state === "uploaded" && (
        <div role="status" className="animate-fade-in flex w-full flex-col items-start gap-[20px] rounded-[12px] border border-[#e5e7eb] bg-[#f6fcf8] p-[28px]">
          <div className="flex w-full flex-col items-start gap-[24px] sm:flex-row sm:items-center">
            <div className="flex size-[88px] shrink-0 items-center justify-center rounded-[36px] bg-[#dcfce7]">
              <img alt="" src={asset("7d0ad.svg")} className="block size-[40px]" />
            </div>
            <div className="flex min-w-px flex-1 flex-col items-start gap-[8px]">
              <p className="w-full font-inter-b text-[32px] leading-[40px] font-bold text-[#111827]">Upload complete</p>
              <p className="w-full font-inter-m text-[20px] leading-[28px] font-medium text-[#374151]">
                Your passport has been uploaded successfully. Use the button below to mark it as ready and return to the main
                documents list.
              </p>
            </div>
          </div>
          <button type="button" onClick={onMarkReady} className={`${primaryBtn} border-transparent`}>
            Mark as ready
          </button>
        </div>
      )}
    </Page>
  );
}
