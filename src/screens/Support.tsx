import type { ContactKind } from "../components/ContactDialog";
import { BackButton, GuidelinesBadge, Page, PageTitle } from "../components/Layout";
import { asset, card } from "../components/ui";

const steps = [
  { n: 1, title: "Check the guidelines", text: "Check which file formats are accepted before you convert your document.", link: true },
  { n: 2, title: "Export a new file", text: "Open your file in the app that created it. Use Save as or Export to choose an accepted format." },
  {
    n: 3,
    title: "Try your upload again",
    text: "Check that the exported file is clear and complete. Return to Passport and choose Upload another file.",
  },
];

const contacts: { kind: ContactKind; icon: string; arrow: string; title: string; text: string }[] = [
  {
    kind: "support",
    icon: "1a98c.svg",
    arrow: "ec280.svg",
    title: "Email support",
    text: "For upload or conversion problems. Describe the error and the app you used to export the file.",
  },
  {
    kind: "coordinator",
    icon: "9d7a0.svg",
    arrow: "2b172.svg",
    title: "Contact your coordinator",
    text: "For document requirements or deadline questions. Your message goes to the International Office.",
  },
];

export default function Support({
  backLabel,
  onBack,
  onContact,
}: {
  backLabel: string;
  onBack: () => void;
  onContact: (kind: ContactKind) => void;
}) {
  return (
    <Page onContactSupport={() => onContact("support")} contentClassName="gap-[12px] py-[20px]">
      <BackButton label={backLabel} icon="55958.svg" onClick={onBack} />
      <PageTitle>Support</PageTitle>

      <section aria-labelledby="fix-title" className="flex w-full flex-col gap-[12px]">
        <h2 id="fix-title" className="sr-only">
          Fix the file yourself
        </h2>
        <ol className="grid w-full grid-cols-1 gap-[12px] md:grid-cols-3 md:gap-[16px]">
          {steps.map((s) => (
            <li key={s.n} className={`flex flex-col items-start gap-[12px] px-[20px] py-[18px] md:min-h-[244px] md:px-[24px] md:py-[20px] ${card}`}>
              <div className="flex w-full items-center gap-[12px]">
                <div className="flex size-[48px] shrink-0 items-center justify-center rounded-[20px] bg-[#eff6ff]">
                  <span className="font-inter-sb text-[22px] leading-[28px] font-semibold text-[#2563eb]">{s.n}</span>
                </div>
                <h3 className="min-w-px flex-1 font-inter-sb text-[20px] leading-[28px] font-semibold text-[#111827]">{s.title}</h3>
              </div>
              <p className="w-full font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]">{s.text}</p>
              {s.link && <GuidelinesBadge />}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="help-title" className="mt-[8px] flex w-full flex-col items-start gap-[12px]">
        <h2 id="help-title" className="w-full font-inter-sb text-[22px] leading-[28px] font-semibold text-[#111827]">
          Still need help?
        </h2>
        <ul className="grid w-full grid-cols-1 gap-[12px] md:grid-cols-2 md:gap-[16px]">
          {contacts.map((c) => (
            // The whole card is clickable; the real button is the title (its ::after covers the card).
            <li
              key={c.title}
              className={`relative flex flex-col items-start gap-[12px] px-[20px] py-[18px] transition-colors hover:border-[#b7d0fc] hover:bg-[#f8fbff] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#2563eb] md:min-h-[172px] md:px-[24px] md:py-[20px] ${card}`}
            >
              <div className="flex w-full items-center gap-[12px]">
                <img alt="" src={asset(c.icon)} className="block size-[36px] shrink-0" />
                <h3 className="min-w-px flex-1 font-inter-sb text-[20px] leading-[28px] font-semibold text-[#1d4ed8]">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => onContact(c.kind)}
                    className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-[12px] after:content-['']"
                  >
                    {c.title}
                  </button>
                </h3>
                <img alt="" src={asset(c.arrow)} className="block size-[28px] shrink-0" />
              </div>
              <p className="w-full font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]">{c.text}</p>
            </li>
          ))}
        </ul>
        <div className="flex w-full items-center gap-[12px]">
          <img alt="" src={asset("a7228.svg")} className="block size-[28px] shrink-0" />
          <p className="min-w-px flex-1 font-inter-m text-[18px] leading-[26px] font-medium text-[#374151]">
            Keep your passport private. Don’t email passport files, photos or personal details.
          </p>
        </div>
      </section>
    </Page>
  );
}
