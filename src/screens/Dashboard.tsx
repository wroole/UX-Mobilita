import { Page, asset } from "../components/Layout";

type Row = { name: string; status: string; deadline: string; action?: () => void };

export default function Dashboard({
  passportReady,
  onOpenPassport,
  onContactSupport,
  onRestart,
}: {
  passportReady: boolean;
  onOpenPassport: () => void;
  onContactSupport: () => void;
  onRestart: () => void;
}) {
  const rows: Row[] = [
    {
      name: "Passport",
      status: passportReady ? "Ready" : "Not started",
      deadline: "10.11.26",
      action: passportReady ? undefined : onOpenPassport,
    },
    { name: "Study plan", status: "Ready", deadline: "10.11.26" },
    { name: "Learning agreement", status: "Ready", deadline: "20.11.26" },
    { name: "Mobility application", status: "Awaiting details", deadline: "TBD" },
  ];
  const cols = "grid grid-cols-[1.6fr_1fr_1fr_0.8fr] gap-[24px] px-[24px] py-[10px] items-center";

  return (
    <Page onContactSupport={onContactSupport} contentClassName="gap-[16px] pt-[24px] pb-[16px]">
      <h1 className="w-full font-inter-b text-[36px] leading-[44px] font-bold text-[#111827]">My documents</h1>

      <div className="grid w-full grid-cols-1 gap-[16px] font-inter-sb font-semibold whitespace-nowrap sm:grid-cols-3">
        {[
          { n: 4, label: "Documents in total", cls: "bg-[#f9fafb] text-[#111827]" },
          { n: passportReady ? 3 : 2, label: "Ready", cls: "bg-[#f0fbf4] text-[#146b47]" },
          { n: passportReady ? 1 : 2, label: "To complete", cls: "bg-[#f0f5ff] text-[#2563eb]" },
        ].map((s) => (
          <div key={s.label} className={`flex h-[84px] items-center gap-[16px] rounded-[10px] px-[24px] py-[16px] ${s.cls}`}>
            <p className="text-[36px] leading-[44px]">{s.n}</p>
            <p className="text-[20px] leading-[28px]">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="w-full overflow-x-auto rounded-[12px] border border-[#e5e7eb] bg-white">
        <div className="min-w-[720px]">
          <div className={`${cols} h-[52px] border-b border-[#e5e7eb] bg-[#f9fafb] font-inter-sb text-[18px] leading-[28px] font-semibold text-[#374151]`}>
            <p>Document</p>
            <p>Status</p>
            <p>Deadline</p>
            <p>Action</p>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.name}
              className={`${cols} h-[84px] bg-white text-[20px] leading-[28px] ${i < rows.length - 1 ? "border-b border-[#e5e7eb]" : ""}`}
            >
              <p className="font-inter-m font-medium text-[#111827]">{r.name}</p>
              <p className="font-inter-m font-medium text-[#111827]">{r.status}</p>
              <p className="font-inter-m font-medium text-[#111827]">{r.deadline}</p>
              {r.action ? (
                <button
                  type="button"
                  onClick={r.action}
                  className="flex h-[48px] w-[120px] cursor-pointer items-center justify-center rounded-[8px] bg-[#2563eb] font-inter-sb text-[20px] leading-[28px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
                >
                  Open
                </button>
              ) : (
                <span />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex min-h-[64px] w-full items-center gap-[16px] rounded-[10px] bg-[#f0f5ff] px-[20px] py-[12px]">
        <img alt="" src={asset(passportReady ? "503b6.svg" : "79198.svg")} className="block size-[32px] shrink-0" />
        <p className="min-w-px flex-1 font-inter-m text-[18px] leading-[28px] font-medium text-[#111827]">
          {passportReady
            ? "Passport ready. Next step: Complete the remaining details for your mobility application."
            : "Next step: Upload your passport, then mark it as ready."}
        </p>
      </div>

      {passportReady && (
        <button
          type="button"
          onClick={onRestart}
          className="min-h-[44px] self-end cursor-pointer rounded-md px-2 text-sm text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Start over
        </button>
      )}
    </Page>
  );
}
