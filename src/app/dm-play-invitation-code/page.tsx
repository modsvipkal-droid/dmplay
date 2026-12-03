import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, REGISTER_URL, TELEGRAM_URL } from "@/config/site";
import Footer from "@/components/Footer";
import RelatedGuides from "@/components/RelatedGuides";
import {
  Gift,
  CheckCircle2,
  ChevronRight,
  AlertTriangle,
  HelpCircle,
  Users,
  Sparkles,
} from "lucide-react";

const PAGE_TITLE = "DM Play Invitation Code: 97569840601 (Welcome Bonus 2026)";
const PAGE_DESC =
  "Active DM Play invitation code: 97569840601. Enter during DM Play registration to unlock first deposit bonus, VIP rebates & daily Telegram gift codes!";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESC,
  alternates: {
    canonical: `${siteConfig.url}/dm-play-invitation-code`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${siteConfig.url}/dm-play-invitation-code`,
    siteName: "DMPlay (DM Play)",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        width: 1200,
        height: 630,
        alt: "DmPlay Most Popular Game Site India - Stable, Safe and Fast",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: [`${siteConfig.url}/dmplay-most-popular-game-site-india.webp`],
  },
};

const faqs = [
  {
    q: "DM Play ka verified active invitation code kya hai?",
    a: "DM Play ka verified active invitation code 97569840601 hai. Isse DM Play registration form par enter karne se welcome deposit bonus, daily check-in perks aur VIP commission tiers unlock hote hain.",
  },
  {
    q: "Kya bina invitation code ke DMPlay par register ho sakta hai?",
    a: "Registration form par valid promoter invite code bind karna zaroori hota hai taaki aapka account verified reward pool aur fast customer care queue se jud sake.",
  },
  {
    q: "DM Play gift code today aur invitation code me kya fark hai?",
    a: "Invitation code (97569840601) sirf naya account banate waqt lagta hai, jabki DM Play gift code today active members ke liye daily Telegram drops hote hain jinhein Activity Center > Gift Code me redeem kiya jaata hai.",
  },
  {
    q: "Invitation code 97569840601 se referral aur bonus rewards kahan milte hain?",
    a: "Login karne ke baad bottom menu me 3 tabs check karein: 'Activity' (first deposit bonus & gift code redeem), 'Get ₹500' (spin wheel milestones), aur 'Promotion' (jahan up to ₹2,000,000 tak ke team invite milestones aur live rebate rates dikhte hain).",
  },
  {
    q: "Agar signup ke waqt code nahi daala toh baad me add ho sakta hai kya?",
    a: "Nahi, referral tree registration submit hote hi permanently lock ho jaati hai. Hamesha pre-filled registration link use karein.",
  },
  {
    q: "'Invalid Invitation Code' error kaise fix karein?",
    a: "Confirm karein ki code 97569840601 ke aage ya peeche koi blank space na ho, ya seedha hamare Apply Code & Register button par click karein.",
  },
  {
    q: "Subordinate team referral rebate kahan track karein?",
    a: "Lobby ke bottom navigation bar me 'Promotion' tab kholein. Wahan aapko direct aur team subordinates ka daily turnover aur exact commission record live dikhta hai.",
  },
  {
    q: "Bonus balance ko bank ya UPI me withdraw kaise karein?",
    a: "1x standard turnover complete hone ke baad aap ₹110 se upar kisi bhi amount ko 3–5 minute me UPI ya bank account me withdraw kar sakte hain.",
  },
];

export default function DmPlayInvitationCodePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/dm-play-invitation-code#webpage`,
        url: `${siteConfig.url}/dm-play-invitation-code`,
        name: PAGE_TITLE,
        description: PAGE_DESC,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        },
        datePublished: siteConfig.publishedDate,
        dateModified: siteConfig.lastUpdated,
        inLanguage: "en-IN",
      },
      {
        "@type": "Article",
        "@id": `${siteConfig.url}/dm-play-invitation-code#article`,
        isPartOf: { "@id": `${siteConfig.url}/dm-play-invitation-code#webpage` },
        headline:
          "DM Play Invitation Code: 97569840601 Welcome Bonus, Gift Codes & VIP Rebates",
        description: PAGE_DESC,
        image: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        inLanguage: "en-IN",
        mainEntityOfPage: `${siteConfig.url}/dm-play-invitation-code#webpage`,
        datePublished: siteConfig.publishedDate,
        dateModified: siteConfig.lastUpdated,
        author: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/dm-play-invitation-code#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "DMPlay Website",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "DM Play Invitation Code",
            item: `${siteConfig.url}/dm-play-invitation-code`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/dm-play-invitation-code#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF7F4] text-[#1E2637]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Top Header Bar */}
      <header className="sticky top-0 z-50 border-b border-[#F0E5E0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
          <Link href="/" className="flex items-center shrink-0 transition-opacity hover:opacity-90">
            <Image
              src="/dmplay.webp"
              alt="DMPlay Official Website Logo"
              width={152}
              height={56}
              style={{ width: "140px", height: "auto" }}
              className="object-contain"
              priority
            />
          </Link>
          <nav aria-label="Quick Guides" className="hidden md:flex items-center gap-4 text-xs font-semibold text-[#5A6578]">
            <Link href="/" className="hover:text-[#FF5A3D] transition-colors">Home</Link>
            <Link href="/dm-play-login" className="hover:text-[#FF5A3D] transition-colors">DM Play Login</Link>
            <Link href="/dm-play-register" className="hover:text-[#FF5A3D] transition-colors">Registration</Link>
            <Link href="/wingo-prediction-trick" className="hover:text-[#FF5A3D] transition-colors">WinGo 30s Logic</Link>
            <Link href="/dm-play-withdrawal" className="hover:text-[#FF5A3D] transition-colors">3-Min Withdrawal</Link>
          </nav>
          <div className="flex items-center gap-2.5">
            <Link
              href="/dm-play-register"
              className="text-xs sm:text-sm font-semibold text-[#5A6578] hover:text-[#FF5A3D] transition-colors px-2 py-1"
            >
              Sign Up
            </Link>
            <a
              href={REGISTER_URL}
              target="_self"
              rel="noopener noreferrer nofollow sponsored"
              className="flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF8C67] to-[#FF5A3D] px-4 py-1.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-transform hover:scale-105"
            >
              Apply Code Now
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#717A8A]">
            <Link href="/" className="hover:text-[#FF5A3D] transition-colors">
              DMPlay Website
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-semibold text-[#1E2637]">DM Play Invitation Code</span>
          </nav>

          <div className="border-b border-[#F0E5E0] pb-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3 py-1 text-xs font-bold text-[#FF5A3D] mb-3">
              <Gift className="h-3.5 w-3.5" />
              Verified Active Referral &amp; Gift Code Hub
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E2637]">
              DM Play Invitation Code: 97569840601 Welcome Bonus &amp; Gift Code Guide
            </h1>
          </div>

          {/* Code Box */}
          <div className="mt-8 rounded-3xl border-2 border-[#FF5A3D]/30 bg-gradient-to-br from-[#FFF5F3] via-white to-[#FFF0EC] p-6 sm:p-8 shadow-sm text-center sm:text-left">
            <h2 className="text-lg sm:text-xl font-bold text-[#1E2637] flex items-center justify-center sm:justify-start gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-[#FF5A3D]" />
              Official Active DM Play Invitation Code (2026):
            </h2>
            <div className="my-4 flex flex-col sm:flex-row items-center gap-3">
              <div className="rounded-2xl border-2 border-dashed border-[#FF5A3D] bg-white px-6 py-3 font-mono text-2xl sm:text-3xl font-black tracking-widest text-[#FF5A3D] shadow-inner">
                97569840601
              </div>
              <a
                href={REGISTER_URL}
                target="_self"
                rel="noopener noreferrer nofollow sponsored"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#FF8C67] to-[#FF5A3D] px-6 py-3.5 text-base font-extrabold text-white shadow-md transition-all hover:scale-[1.02] hover:shadow-lg"
              >
                APPLY CODE &amp; REGISTER &rarr;
              </a>
            </div>
            <p className="text-xs sm:text-sm text-[#5A6578]">
              Pre-filled on the official <code className="font-mono text-xs">dmplay20.com/#/register</code> form — unlocks welcome deposit perks, daily Telegram gift codes, and priority 3-minute UPI payouts.
            </p>
          </div>

          <div className="mt-8 text-base text-[#5A6578] leading-relaxed">
            <p>
              <strong className="font-mono text-[#FF5A3D]">97569840601</strong> is the active <strong className="text-[#1E2637]">DM Play invitation code</strong> pre-filled on the official{" "}
              <Link href="/dm-play-register" className="text-[#FF5A3D] underline font-semibold">
                DM Play registration form
              </Link>
              . Entering this code links your new account to welcome recharge bonuses in the <strong>Activity</strong> tab, spin rewards in <strong>Get ₹500</strong>, daily <strong className="text-[#1E2637]">DM Play gift code</strong> drops, and the <strong>Promotion</strong> referral dashboard. Already have an account? Sign in on our{" "}
              <Link href="/dm-play-login" className="text-[#FF5A3D] underline font-semibold">
                DM Play Login page
              </Link>
              .
            </p>
          </div>

          <div className="mt-12 space-y-10">
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                How to apply DM Play invitation code 97569840601 in 3 steps
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#4A5568]">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">1</span>
                  <p><strong className="text-[#1E2637]">Open Official Registration:</strong> Click the Apply Code button above or visit our <Link href="/dm-play-register" className="text-[#FF5A3D] font-semibold underline">DM Play Registration Guide</Link>.</p>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">2</span>
                  <p><strong className="text-[#1E2637]">Confirm the Invite Code Box:</strong> Check that the fourth input slot shows <code className="font-mono text-xs font-bold text-[#FF5A3D]">97569840601</code> with no extra spaces.</p>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">3</span>
                  <p><strong className="text-[#1E2637]">Register &amp; Claim Rewards:</strong> Submit your mobile number and password, then open <strong>Activity Center</strong> to claim welcome perks and redeem daily gift codes.</p>
                </div>
              </div>
            </section>

            {/* Benefits */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                What invitation code 97569840601 unlocks
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FFFDFC] border border-[#F0E5E0]">
                  <h3 className="font-bold text-[#1E2637] text-sm mb-1 flex items-center gap-1.5">
                    <Gift className="h-4 w-4 text-[#FF5A3D]" />
                    First Deposit Bonus Match
                  </h3>
                  <p className="text-xs text-[#5A6578] leading-relaxed">
                    Tiered welcome recharge bonus starting from ₹100 initial UPI-QR deposit.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDFC] border border-[#F0E5E0]">
                  <h3 className="font-bold text-[#1E2637] text-sm mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#18B660]" />
                    Fast-Track UPI Clearing
                  </h3>
                  <p className="text-xs text-[#5A6578] leading-relaxed">
                    Verified accounts enjoy automated 3–5 minute payouts (see{" "}
                    <Link href="/dm-play-withdrawal" className="text-[#FF5A3D] font-semibold underline">
                      DM Play Withdrawal Proof
                    </Link>
                    ).
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDFC] border border-[#F0E5E0]">
                  <h3 className="font-bold text-[#1E2637] text-sm mb-1 flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-[#54B0FD]" />
                    3-Level Team Commissions
                  </h3>
                  <p className="text-xs text-[#5A6578] leading-relaxed">
                    Earn automatic 01:00 AM IST rebates across Tier 1, Tier 2, and Tier 3 referrals up to ₹2,000,000 milestones.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDFC] border border-[#F0E5E0]">
                  <h3 className="font-bold text-[#1E2637] text-sm mb-1 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-[#B659FE]" />
                    Daily WinGo Gift Code Drops
                  </h3>
                  <p className="text-xs text-[#5A6578] leading-relaxed">
                    Redeem fresh gift envelopes shared in the{" "}
                    <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer nofollow" className="text-[#54B0FD] underline font-semibold">
                      Official Telegram Channel
                    </a>
                    .
                  </p>
                </div>
              </div>
            </section>

            {/* Reward Tabs & Referral Overview Table */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                Where to claim bonuses &amp; referral rewards inside the lobby
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-[#F0E5E0]">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#FFF4F0] border-b border-[#F0E5E0] font-bold text-[#1E2637]">
                      <th className="p-3.5">Lobby Bottom Tab</th>
                      <th className="p-3.5">What You Can Claim</th>
                      <th className="p-3.5">Minimum / Cap</th>
                      <th className="p-3.5">How It Credits</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E8E4] text-[#5A6578]">
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">Activity Tab</td>
                      <td className="p-3.5 text-[#18B660] font-semibold">First Deposit Bonus &amp; Gift Code Box</td>
                      <td className="p-3.5">Deposits from ₹100</td>
                      <td className="p-3.5">Manual claim / instant code redeem</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">Get ₹500 Tab</td>
                      <td className="p-3.5 text-[#18B660] font-semibold">Invite Spin Wheel &amp; Task Cash</td>
                      <td className="p-3.5">₹500 spin target</td>
                      <td className="p-3.5">Unlocks when spin progress hits 100%</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">Promotion Tab</td>
                      <td className="p-3.5 text-[#FF5A3D] font-bold">Invite Friends &amp; Team Rebates</td>
                      <td className="p-3.5">Banner up to ₹2,000,000</td>
                      <td className="p-3.5">Live tier rates shown inside Promotion</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">Account &gt; VIP</td>
                      <td className="p-3.5 text-[#54B0FD] font-semibold">Level-Up &amp; Monthly VIP Rewards</td>
                      <td className="p-3.5">Based on valid game entries</td>
                      <td className="p-3.5">Claim inside VIP center</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* FAQ */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-6 flex items-center gap-2">
                <HelpCircle className="h-6 w-6 text-[#FF5A3D]" />
                DM Play Invitation Code &amp; Gift Code FAQs
              </h2>
              <div className="space-y-4">
                {faqs.map((f, i) => (
                  <div key={i} className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4 sm:p-5">
                    <h3 className="font-bold text-base text-[#1E2637] mb-2">{f.q}</h3>
                    <p className="text-sm text-[#5A6578] leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Guides Hub */}
            <RelatedGuides currentPath="/dm-play-invitation-code" />

            {/* Disclaimer */}
            <section className="rounded-3xl border-2 border-[#FB5B5B]/30 bg-[#FFF5F3] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1E2637] mb-3 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#FB5B5B]" />
                Disclaimer
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                <strong className="text-[#1E2637]">18+ Player Advisory &amp; Statutory Notice:</strong> Strictly for adults aged 18+ in permitted jurisdictions. Online prediction games involve financial risk. Play responsibly with discretionary entertainment funds only. Maintained by an independent technical SEO contractor.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
