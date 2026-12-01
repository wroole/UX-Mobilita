import { BackButton, GuidelinesBadge, Page, asset } from "../components/Layout";

const steps = [
  { n: 1, title: "Check the guidelines", text: "Check which file formats are accepted before you convert your document.", link: true },
  { n: 2, title: "Export a new file", text: "Open your file in the app that created it. Use Save as or Export to choose an accepted format." },
  {
    n: 3,
    title: "Try your upload again",
    text: "Check that the exported file is clear and complete. Return to Passport and choose Upload another file.",
  },
];

const contacts = [
  {
    icon: "1a98c.svg",
    arrow: "ec280.svg",
    title: "Email support",
    text: "For upload or conversion problems. Describe the error and the app you used to export the file.",
  },
  {
    icon: "9d7a0.svg",
    arrow: "2b172.svg",
    title: "Contact your coordinator",
    text: "For document requirements or deadline questions. Use your university’s usual contact channel.",
  },
];

export default function Support({ onBack }: { onBack: () => void }) {
  return (
    <Page contentClassName="gap-[12px] py-[20px]">
      <BackButton label="Back to passport" icon="55958.svg" onClick={onBack} />
      <h1 className="w-full font-inter-b text-[36px] leading-[44px] font-bold text-[#111827]">Support</h1>

      <div className="grid w-full grid-cols-1 gap-[16px] md:grid-cols-3">
        {steps.map((s) => (
          <div
            key={s.n}
            className="flex min-h-[172px] flex-col items-start gap-[12px] rounded-[12px] border border-[#e5e7eb] bg-[#f9fafb] px-[24px] py-[20px] md:min-h-[244px]"
          >
            <div className="flex w-full items-center gap-[12px]">
              <div className="flex size-[48px] shrink-0 items-center justify-center rounded-[20px] bg-[#eff6ff]">
                <p className="font-inter-sb text-[22px] leading-[28px] font-semibold text-[#2563eb]">{s.n}</p>
              </div>
              <p className="min-w-px flex-1 font-inter-sb text-[20px] leading-[28px] font-semibold text-[#111827]">{s.title}</p>
            </div>
            <p className="w-full font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]">{s.text}</p>
            {s.link && <GuidelinesBadge />}
          </div>
        ))}
      </div>

      <div className="flex w-full flex-col items-start gap-[12px]">
        <p className="w-full font-inter-sb text-[22px] leading-[28px] font-semibold text-[#111827]">Still need help?</p>
        <div className="grid w-full grid-cols-1 gap-[16px] md:grid-cols-2">
          {contacts.map((c) => (
            <div
              key={c.title}
              className="flex min-h-[172px] flex-col items-start gap-[12px] rounded-[12px] border border-[#e5e7eb] bg-[#f9fafb] px-[24px] py-[20px]"
            >
              <div className="flex w-full items-center gap-[12px]">
                <img alt="" src={asset(c.icon)} className="block size-[36px] shrink-0" />
                <p className="min-w-px flex-1 font-inter-sb text-[20px] leading-[28px] font-semibold text-[#2563eb]">{c.title}</p>
                <img alt="" src={asset(c.arrow)} className="block size-[28px] shrink-0" />
              </div>
              <p className="w-full font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]">{c.text}</p>
            </div>
          ))}
        </div>
        <div className="flex w-full items-center gap-[12px]">
          <img alt="" src={asset("a7228.svg")} className="block size-[28px] shrink-0" />
          <p className="min-w-px flex-1 font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]">
            Keep your passport private. Don’t email passport files, photos or personal details.
          </p>
        </div>
      </div>
    </Page>
  );
}
