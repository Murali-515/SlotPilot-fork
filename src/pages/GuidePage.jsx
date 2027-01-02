import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

const SECTIONS = [
  {
    title: "1 · Before you hunt for slots",
    items: [
      "Complete your DS-160 and save the confirmation number.",
      "Pay the visa fee and keep the receipt / MRV number ready.",
      "Create your profile on the official US visa scheduling portal for your country.",
      "Know your visa type: B1/B2, F-1, H-1B, H-4 and others follow different calendars.",
    ],
  },
  {
    title: "2 · OFC vs Consular — know the difference",
    items: [
      "OFC / VAC appointment: biometrics and photo, usually before the interview.",
      "Consular appointment: the actual visa interview with an officer.",
      "Some applicants qualify for interview waiver (dropbox). Check eligibility in the official portal — rules change.",
      "Book only inside dates you can truly attend. Rescheduling options are limited.",
    ],
  },
  {
    title: "3 · Where slots open",
    items: [
      "India: Chennai, Hyderabad, Kolkata, Mumbai, New Delhi.",
      "SlotPilot also watches many other countries and cities for all visa types to the USA.",
      "Pick every city you can realistically travel to. More cities = more chances.",
    ],
  },
  {
    title: "4 · Set up SlotPilot (free, 1 minute)",
    items: [
      "Install SlotPilot free from the Chrome Web Store.",
      "Pick your cities and visa type.",
      "Set your date range and time range. Auto-book only books inside your range.",
      "Turn on sound + voice + notification alerts.",
      "Press Start Monitoring. Smart Flip jumps where dates just opened.",
    ],
  },
  {
    title: "5 · Smart habits that help",
    items: [
      "Log in yourself and solve any verification yourself.",
      "Do not share your portal password with anyone. SlotPilot runs in your own Chrome.",
      "When an alert fires, verify the date in the official portal before you travel or pay anyone.",
      "Follow @slotpilot99 for daily slot dates and visa news.",
    ],
  },
];

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-14">
        <p className="text-center text-sm font-extrabold uppercase tracking-widest text-sky-600">
          Free guide
        </p>
        <h1 className="mt-3 text-center text-4xl font-black leading-tight sm:text-5xl">
          Free US Visa Slot Guide
        </h1>
        <p className="mt-4 text-center text-lg opacity-80">
          Stop refreshing. Start getting alerts.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="/free-visa-slot-guide.pdf"
            download
            className="rounded-full bg-emerald-600 px-7 py-3 font-extrabold text-white shadow-lg transition hover:bg-emerald-500"
          >
            Download the guide (PDF)
          </a>
          <a
            href="/extension"
            className="rounded-full border px-7 py-3 font-extrabold transition hover:bg-muted"
          >
            Get SlotPilot free
          </a>
        </div>

        <div className="mt-12 space-y-8">
          {SECTIONS.map((section) => (
            <section key={section.title} className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-black">{section.title}</h2>
              <ul className="mt-4 space-y-3">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-amber-300 p-8 text-center text-slate-900">
          <p className="text-2xl font-black">GET SLOTPILOT FREE</p>
          <p className="mt-2 font-bold">Chrome Web Store · @slotpilot99</p>
          <a
            href="/extension"
            className="mt-5 inline-block rounded-full bg-slate-900 px-7 py-3 font-extrabold text-white"
          >
            Install free
          </a>
        </div>

        <p className="mt-8 text-center text-sm leading-relaxed opacity-70">
          SlotPilot is independent and not affiliated with the U.S. government. Slot
          availability and booking are never guaranteed. Always confirm appointments in
          the official portal.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
