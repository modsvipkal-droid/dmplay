import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, LOGIN_URL, TELEGRAM_URL } from "@/config/site";
import Footer from "@/components/Footer";
import RelatedGuides from "@/components/RelatedGuides";
import {
  Wallet,
  CheckCircle2,
  ChevronRight,
  AlertTriangle,
  HelpCircle,
  Clock,
} from "lucide-react";

const PAGE_TITLE = "DM Play Withdrawal: 3-Min UPI Payout Proof & Pending Fix";
const PAGE_DESC =
  "DM Play withdrawal in 3–5 minutes via UPI & Bank Card (₹110 min, 0% fee). Check live ₹5,000 payout proof & fix pending withdrawal problems instantly!";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESC,
  alternates: {
    canonical: `${siteConfig.url}/dm-play-withdrawal`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${siteConfig.url}/dm-play-withdrawal`,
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
    q: "DM Play me minimum withdrawal aur preset amounts kitne hain?",
    a: "DM Play Withdraw screen par ₹110 minimum hai aur quick preset buttons ₹110, ₹500, ₹1K, ₹2K, ₹3K, ₹5K, ₹10K aur ₹20K diye gaye hain (BANK CARD, UPI, ARPay aur USDT channels ke sath).",
  },
  {
    q: "Withdrawal request submit karne ke baad kitne time me paisa aata hai?",
    a: "Automated IMPS aur UPI gateway se normal settlement 3 se 5 minute me complete hota hai. Agar bank server congestion ho toh 15–30 minute lag sakte hain.",
  },
  {
    q: "Kya DM Play withdrawal par koi platform fee deduct hoti hai?",
    a: "Nahi, DMPlay 0% platform handling fee follow karta hai. Aapka pura requested amount bina kisi deduction ke aapke linked bank account ya UPI ID me credit hota hai.",
  },
  {
    q: "DM Play withdrawal problem (Pending status) ko turant kaise fix karein?",
    a: "Confirm karein ki aapka bank IFSC code, account number aur beneficiary name passbook se exact match karta hai, aur 1x turnover pura hai. 30 minute se upar pending hone par Order ID ke sath 24/7 customer care ya Telegram desk par sampark karein.",
  },
  {
    q: "Kya bina recharge kiye withdrawal lagaya ja sakta hai?",
    a: "Anti-money laundering aur account verification rules ke tahat withdrawal se pehle minimum recharge aur standard game turnover complete hona zaroori hai.",
  },
  {
    q: "Ek din me kitni baar withdrawal laga sakte hain?",
    a: "Standard players rozana 3 se 5 withdrawals submit kar sakte hain, jabki higher VIP levels ko extra daily payout slots milte hain.",
  },
  {
    q: "Galat IFSC ya UPI ID bind ho gayi ho toh kaise update karein?",
    a: "Wallet > Bank Card / UPI settings me jakar purani entry update karein, ya agar payout Pending Review me hai toh turant DMPlay customer care live chat par inform karein.",
  },
  {
    q: "Wallet se balance kat gaya par bank statement me nahi dikha, kya karein?",
    a: "Withdrawal History se apna Order ID (jaise WD2026...) copy karein aur support chat par share karein. Bank UTR reference check karke turant status confirm kar diya jaata hai.",
  },
];

export default function DmPlayWithdrawalPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/dm-play-withdrawal#webpage`,
        url: `${siteConfig.url}/dm-play-withdrawal`,
        name: PAGE_TITLE,
        description: PAGE_DESC,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/step6-proof.webp`,
        },
        datePublished: siteConfig.publishedDate,
        dateModified: siteConfig.lastUpdated,
        inLanguage: "en-IN",
      },
      {
        "@type": "Article",
        "@id": `${siteConfig.url}/dm-play-withdrawal#article`,
        isPartOf: { "@id": `${siteConfig.url}/dm-play-withdrawal#webpage` },
        headline:
          "DM Play Withdrawal: 3-Minute UPI & Bank Cashout Proof & Troubleshooting",
        description: PAGE_DESC,
        image: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        inLanguage: "en-IN",
        mainEntityOfPage: `${siteConfig.url}/dm-play-withdrawal#webpage`,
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
        "@id": `${siteConfig.url}/dm-play-withdrawal#breadcrumb`,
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
            name: "DM Play Withdrawal",
            item: `${siteConfig.url}/dm-play-withdrawal`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/dm-play-withdrawal#faq`,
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
            <Link href="/dm-play-invitation-code" className="hover:text-[#FF5A3D] transition-colors">Invite Code</Link>
          </nav>
          <div className="flex items-center gap-2.5">
            <Link
              href="/dm-play-login"
              className="text-xs sm:text-sm font-semibold text-[#5A6578] hover:text-[#FF5A3D] transition-colors px-2 py-1"
            >
              Login
            </Link>
            <a
              href={LOGIN_URL}
              target="_self"
              rel="noopener noreferrer nofollow sponsored"
              className="flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF8C67] to-[#FF5A3D] px-4 py-1.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-transform hover:scale-105"
            >
              Withdraw Portal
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
            <span className="font-semibold text-[#1E2637]">DM Play Withdrawal</span>
          </nav>

          <div className="border-b border-[#F0E5E0] pb-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#EAF8F0] bg-[#EBF8F1] px-3 py-1 text-xs font-bold text-[#18B660] mb-3">
              <Clock className="h-3.5 w-3.5" />
              Automated 3–5 Minute UPI &amp; IMPS Payouts
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E2637]">
              DM Play Withdrawal: Fast 3-Minute UPI Payout Proof &amp; Problem Fix Guide
            </h1>
          </div>

          <div className="mt-8 rounded-3xl border-2 border-[#18B660]/30 bg-gradient-to-br from-[#F4FBF7] via-white to-[#EBF8F1] p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold text-[#1E2637] flex items-center gap-2 mb-3">
              <Wallet className="h-5 w-5 text-[#18B660]" />
              Quick Answer: Withdraw Winnings in 3 Simple Steps
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-[#4A5568] font-medium">
              <li>
                Sign in via our{" "}
                <Link href="/dm-play-login" className="text-[#FF5A3D] font-semibold underline">
                  DM Play Login portal
                </Link>{" "}
                and open <strong>Wallet &gt; Withdraw</strong>.
              </li>
              <li>Choose your bound Indian Bank Card or personal UPI ID (minimum ₹110, 0% fee).</li>
              <li>Enter your payout amount and security PIN — funds arrive in 3 to 5 minutes.</li>
            </ol>
            <div className="mt-5">
              <a
                href={LOGIN_URL}
                target="_self"
                rel="noopener noreferrer nofollow sponsored"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#18B660] to-[#129A4E] px-8 py-3.5 text-base font-extrabold text-white shadow-md transition-all hover:scale-[1.02] hover:shadow-lg"
              >
                OPEN WITHDRAWAL GATEWAY &rarr;
              </a>
            </div>
          </div>

          <div className="mt-8 text-base text-[#5A6578] leading-relaxed">
            <p>
              On <strong className="text-[#1E2637]">DMPlay</strong>, you can withdraw from <strong>₹110</strong> directly to your Indian <strong>Bank Card</strong>, <strong>UPI ID</strong>, <strong>ARPay</strong>, or <strong>USDT</strong> wallet with ₹0 platform fee. Most IMPS and UPI payouts arrive in 3 to 5 minutes once your 1x deposit turnover is complete. Below is a real ₹5,000 completed bank card order and fixes for every common <strong className="text-[#1E2637]">DM Play withdrawal problem</strong>. New here? Create your profile on our{" "}
              <Link href="/dm-play-register" className="text-[#FF5A3D] underline font-semibold">
                DM Play Registration page
              </Link>
              .
            </p>
          </div>

          <div className="mt-12 space-y-10">
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                How to withdraw funds on DMPlay in 3 steps
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#4A5568]">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#18B660] text-xs font-bold text-white">1</span>
                  <p><strong className="text-[#1E2637]">Pick Payout Channel:</strong> On <code className="font-mono text-xs">dmplay20.com/#/wallet</code>, choose <strong>BANK CARD</strong>, <strong>UPI</strong>, <strong>ARPay</strong>, or <strong>USDT</strong> and link your exact passbook name + 11-character IFSC.</p>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#18B660] text-xs font-bold text-white">2</span>
                  <p><strong className="text-[#1E2637]">Select Amount &amp; Check 1x Turnover:</strong> Tap a preset (<strong>110, 500, 1K, 2K, 3K, 5K, 10K, 20K</strong>) or enter a custom amount. Make sure 1x turnover is done — <em>example: if you deposited ₹200, place ₹200 in total game entries before withdrawing</em>.</p>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#18B660] text-xs font-bold text-white">3</span>
                  <p><strong className="text-[#1E2637]">Confirm Security PIN:</strong> Submit your withdrawal password (separate from your DM Play login password) for 3–5 minute IMPS release.</p>
                </div>
              </div>
            </section>

            {/* Proof */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                Verified ₹5,000 withdrawal proof &amp; order settlement
              </h2>
              <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-6 flex flex-col sm:flex-row items-center justify-center gap-6">
                <div className="hero-phone relative shadow-md max-w-[200px]">
                  <Image
                    src="/step6-proof.webp"
                    alt="DM Play Verified Completed ₹5000 Withdrawal Proof with Order Number"
                    width={200}
                    height={400}
                    style={{ width: "100%", height: "auto" }}
                    className="rounded-[18px]"
                  />
                </div>
                <div className="space-y-3 text-xs sm:text-sm text-[#4A5568]">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF8F1] px-3 py-1 font-bold text-[#18B660]">
                    <CheckCircle2 className="h-4 w-4" />
                    Completed Payout Settlement
                  </div>
                  <p><strong className="text-[#1E2637]">Unique Order ID:</strong> <code className="font-mono text-xs bg-white px-2 py-1 rounded border border-[#F0E5E0]">WD20261113121622981104934c</code></p>
                  <p><strong className="text-[#1E2637]">Balance Settled:</strong> ₹5,000.00 INR</p>
                  <p><strong className="text-[#1E2637]">Payout Type:</strong> BANK CARD (0% platform fee)</p>
                  <p><strong className="text-[#1E2637]">Completed Timestamp:</strong> 2026-11-13 12:16:22</p>
                  <p><strong className="text-[#1E2637]">Status Badge:</strong> Completed (Verified in Withdrawal history)</p>
                </div>
              </div>
            </section>

            {/* 6 Withdrawal Problem Fixes */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                6 withdrawal problems and exact fixes
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-[#F0E5E0]">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#FFF4F0] border-b border-[#F0E5E0] font-bold text-[#1E2637]">
                      <th className="p-3.5">#</th>
                      <th className="p-3.5">Withdrawal Problem</th>
                      <th className="p-3.5">Root Cause</th>
                      <th className="p-3.5">Exact Action Fix</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E8E4] text-[#5A6578]">
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">1</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">Pending Over 15 Minutes</td>
                      <td className="p-3.5">Bank IMPS night maintenance</td>
                      <td className="p-3.5">Wait up to 30 mins for auto-retry, or share Order ID on the <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer nofollow" className="text-[#54B0FD] font-semibold underline">Telegram Support Desk</a>.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">2</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">Insufficient Turnover</td>
                      <td className="p-3.5">1x deposit wager incomplete</td>
                      <td className="p-3.5">Finish remaining turnover safely using our <Link href="/wingo-prediction-trick" className="text-[#FF5A3D] font-semibold underline">WinGo 30s Logic Guide</Link>.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">3</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">IFSC / Name Mismatch</td>
                      <td className="p-3.5">Typo in bank card details</td>
                      <td className="p-3.5">Re-bind exact 11-character IFSC and passbook holder name.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">4</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">Daily Limit Reached</td>
                      <td className="p-3.5">Daily tier count exhausted</td>
                      <td className="p-3.5">Counter resets at 00:00 IST midnight automatically.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">5</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">Gateway Refund to Wallet</td>
                      <td className="p-3.5">Temporary clearing timeout</td>
                      <td className="p-3.5">Funds auto-return to DMPlay wallet in 15 mins; resubmit via UPI.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">6</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">Security Risk Hold</td>
                      <td className="p-3.5">VPN or multi-IP login</td>
                      <td className="p-3.5">Turn off VPN and follow our <Link href="/dm-play-login" className="text-[#FF5A3D] font-semibold underline">DM Play Login Security Guide</Link>.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* FAQ */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-6 flex items-center gap-2">
                <HelpCircle className="h-6 w-6 text-[#FF5A3D]" />
                DM Play Withdrawal &amp; Customer Care FAQs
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
            <RelatedGuides currentPath="/dm-play-withdrawal" />

            {/* Disclaimer */}
            <section className="rounded-3xl border-2 border-[#FB5B5B]/30 bg-[#FFF5F3] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1E2637] mb-3 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#FB5B5B]" />
                Disclaimer
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                <strong className="text-[#1E2637]">18+ Player Advisory &amp; Statutory Notice:</strong> Strictly for adults aged 18+ in permitted jurisdictions. Online prediction games involve financial risk. Play responsibly with discretionary funds only. This informational site is maintained by an independent technical SEO contractor and does not process player funds.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
