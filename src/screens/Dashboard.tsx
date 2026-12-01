import { Page, PageTitle } from "../components/Layout";
import { asset, focusRing } from "../components/ui";

type Status = "Ready" | "Not started" | "Awaiting details";
type Row = { name: string; status: Status; deadline: string; action?: () => void };

const statusStyle: Record<Status, string> = {
  Ready: "bg-[#e7f7ee] text-[#146b47]",
  "Not started": "bg-[#f3f4f6] text-[#374151]",
  "Awaiting details": "bg-[#fff4db] text-[#8a4b08]",
};

function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-[12px] py-[2px] font-inter-sb text-[16px] leading-[26px] font-semibold whitespace-nowrap ${statusStyle[status]}`}
    >
      {status}
    </span>
  );
}

const openButton = `flex h-[48px] cursor-pointer items-center justify-center rounded-[8px] bg-[#2563eb] px-[20px] font-inter-sb text-[18px] leading-[26px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#1d4ed8] lg:text-[20px] lg:leading-[28px] ${focusRing}`;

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

  const stats = [
    { n: 4, short: "Total", label: "Documents in total", cls: "bg-[#f9fafb] text-[#111827]" },
    { n: passportReady ? 3 : 2, short: "Ready", label: "Ready", cls: "bg-[#f0fbf4] text-[#146b47]" },
    { n: passportReady ? 1 : 2, short: "To do", label: "To complete", cls: "bg-[#f0f5ff] text-[#1d4ed8]" },
  ];

  const cell = "px-[16px] lg:px-[24px]";

  return (
    <Page onContactSupport={onContactSupport} contentClassName="gap-[16px] pt-[24px] pb-[16px]">
      <PageTitle>My documents</PageTitle>

      <ul aria-label="Summary" className="grid w-full grid-cols-3 gap-[8px] font-inter-sb font-semibold sm:gap-[16px]">
        {stats.map((s) => (
          <li
            key={s.label}
            className={`flex flex-col items-start justify-center gap-[2px] rounded-[10px] px-[14px] py-[12px] sm:px-[20px] lg:h-[84px] lg:flex-row lg:items-center lg:justify-start lg:gap-[16px] lg:px-[24px] ${s.cls}`}
          >
            <span className="text-[28px] leading-[36px] lg:text-[36px] lg:leading-[44px]">{s.n}</span>
            <span className="text-[16px] leading-[22px] sm:text-[18px] sm:leading-[24px] lg:text-[20px] lg:leading-[28px] lg:whitespace-nowrap">
              <span className="sm:hidden">{s.short}</span>
              <span className="hidden sm:inline">{s.label}</span>
            </span>
          </li>
        ))}
      </ul>

      {/* Tablet and desktop: table */}
      <div className="hidden w-full overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">Your documents</caption>
          <colgroup>
            <col className="w-[32%]" />
            <col className="w-[30%]" />
            <col className="w-[18%]" />
            <col className="w-[20%]" />
          </colgroup>
          <thead className="bg-[#f9fafb] font-inter-sb text-[18px] leading-[28px] font-semibold text-[#374151]">
            <tr className="h-[52px] border-b border-[#e5e7eb]">
              <th scope="col" className={`${cell} font-semibold`}>Document</th>
              <th scope="col" className={`${cell} font-semibold`}>Status</th>
              <th scope="col" className={`${cell} font-semibold`}>Deadline</th>
              <th scope="col" className={`${cell} font-semibold`}>Action</th>
            </tr>
          </thead>
          <tbody className="font-inter-m text-[18px] leading-[28px] font-medium text-[#111827] lg:text-[20px]">
            {rows.map((r) => (
              <tr key={r.name} className="h-[84px] border-b border-[#e5e7eb] last:border-b-0">
                <th scope="row" className={`${cell} font-medium`}>{r.name}</th>
                <td className={cell}>
                  <StatusBadge status={r.status} />
                </td>
                <td className={cell}>{r.deadline}</td>
                <td className={cell}>
                  {r.action ? (
                    <button type="button" onClick={r.action} aria-label={`Open ${r.name}`} className={openButton}>
                      Open
                    </button>
                  ) : (
                    <span className="sr-only">No action needed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phone: one card per document, the action is always visible */}
      <ul aria-label="Your documents" className="flex w-full flex-col gap-[12px] md:hidden">
        {rows.map((r) => (
          <li key={r.name} className="flex flex-col gap-[12px] rounded-[12px] border border-[#e5e7eb] bg-white p-[16px]">
            <div className="flex items-start justify-between gap-[12px]">
              <h2 className="font-inter-sb text-[20px] leading-[28px] font-semibold text-[#111827]">{r.name}</h2>
              <StatusBadge status={r.status} />
            </div>
            <p className="font-inter-m text-[17px] leading-[24px] font-medium text-[#4b5563]">
              Deadline: <span className="text-[#111827]">{r.deadline}</span>
            </p>
            {r.action && (
              <button type="button" onClick={r.action} className={`${openButton} w-full`}>
                Open {r.name.toLowerCase()}
              </button>
            )}
          </li>
        ))}
      </ul>

      <div className="flex min-h-[64px] w-full items-center gap-[16px] rounded-[10px] bg-[#f0f5ff] px-[16px] py-[12px] sm:px-[20px]">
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
          className={`min-h-[44px] cursor-pointer self-end rounded-md px-2 text-sm text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline ${focusRing}`}
        >
          Start over
        </button>
      )}
    </Page>
  );
}
