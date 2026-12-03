import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, REGISTER_URL, TELEGRAM_URL } from "@/config/site";
import Footer from "@/components/Footer";
import RelatedGuides from "@/components/RelatedGuides";
import {
  UserPlus,
  ShieldCheck,
  ChevronRight,
  AlertTriangle,
  HelpCircle,
  Gift,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const PAGE_TITLE = "DM Play Registration & Sign Up: Code 97569840601 + App";
const PAGE_DESC =
  "Complete your DM Play registration in 60 seconds! Official dmplay20.com sign-up link with invite code 97569840601 — no Aadhaar or signup OTP wait.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESC,
  alternates: {
    canonical: `${siteConfig.url}/dm-play-register`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${siteConfig.url}/dm-play-register`,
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
    q: "DM Play registration karne ke liye kin documents ki zaroorat hoti hai?",
    a: "DM Play registration ke liye kisi Aadhaar ya physical document upload ki zaroorat nahi hoti. Aapko sirf ek active 10-digit Indian mobile number aur ek strong 8–16 character DM Play login password set karna hota hai.",
  },
  {
    q: "Registration form par invitation code 97569840601 daalna zaroori hai kya?",
    a: "Haan, verified invitation code 97569840601 enter karne se aapka account welcome recharge bonus, daily check-in streaks aur VIP turnover rebates ke liye automatically activate hota hai.",
  },
  {
    q: "DM Play login register page par existing account kaise kholein?",
    a: "Agar aapka mobile number pehle se registered hai, toh Register button ke theek neeche 'I have an account Login' tap karein ya hamare dedicated DM Play Login page par jayein.",
  },
  {
    q: "Registration ke baad DMPlay app download kaise karein?",
    a: "Signup ke turant baad Chrome ya Safari menu me 'Add to Home Screen' select karein. Isse bina kisi third-party APK ke official DMPlay app icon aapke mobile par add ho jaata hai.",
  },
  {
    q: "Kya DM Play registration form par SMS OTP daalna padta hai?",
    a: "Nahi! Official dmplay20.com/#/register screen par sirf 4 boxes hote hain: Phone number (+91), Set password, Confirm password aur Invite code (97569840601). Signup me OTP ka wait nahi karna padta — SMS OTP sirf tab lagta hai jab aap baad me Forgot Password use karein.",
  },
  {
    q: "Kya ek hi mobile number se do account register ho sakte hain?",
    a: "Nahi, ek mobile number aur ek device IP se sirf ek hi account banaya ja sakta hai. Duplicate accounts banane par anti-fraud system profiles ko block kar deta hai.",
  },
  {
    q: "Registration ke baad welcome deposit bonus kaise claim karein?",
    a: "Account login karne ke baad dashboard ke 'Activity Center' me jayein aur 'Welcome / First Deposit Bonus' section se apna reward claim karein.",
  },
  {
    q: "Kya DM Play registration 100% free hai?",
    a: "Haan, official DMPlay website par naya account create karna 100% free hai. Koi bhi site jo signup fee maange woh fake clone hai.",
  },
];

export default function DmPlayRegisterPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/dm-play-register#webpage`,
        url: `${siteConfig.url}/dm-play-register`,
        name: PAGE_TITLE,
        description: PAGE_DESC,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/register-screen-proof.webp`,
        },
        datePublished: siteConfig.publishedDate,
        dateModified: siteConfig.lastUpdated,
        inLanguage: "en-IN",
      },
      {
        "@type": "Article",
        "@id": `${siteConfig.url}/dm-play-register#article`,
        isPartOf: { "@id": `${siteConfig.url}/dm-play-register#webpage` },
        headline:
          "DM Play Registration: 60-Second Account Sign Up, Invite Code & App Setup",
        description: PAGE_DESC,
        image: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        inLanguage: "en-IN",
        mainEntityOfPage: `${siteConfig.url}/dm-play-register#webpage`,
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
        "@id": `${siteConfig.url}/dm-play-register#breadcrumb`,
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
            name: "DM Play Registration",
            item: `${siteConfig.url}/dm-play-register`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/dm-play-register#faq`,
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
            <Link href="/wingo-prediction-trick" className="hover:text-[#FF5A3D] transition-colors">WinGo 30s Logic</Link>
            <Link href="/dm-play-withdrawal" className="hover:text-[#FF5A3D] transition-colors">3-Min Withdrawal</Link>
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
              href={REGISTER_URL}
              target="_self"
              rel="noopener noreferrer nofollow sponsored"
              className="flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF8C67] to-[#FF5A3D] px-4 py-1.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-transform hover:scale-105"
            >
              Register Now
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
            <span className="font-semibold text-[#1E2637]">DM Play Registration</span>
          </nav>

          <div className="border-b border-[#F0E5E0] pb-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3 py-1 text-xs font-bold text-[#FF5A3D] mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Verified 60-Second Account Sign Up
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E2637]">
              DM Play Registration: Fast Mobile Sign Up, Invite Code &amp; App Guide
            </h1>
          </div>

          {/* Quick Answer Box */}
          <div className="mt-8 rounded-3xl border-2 border-[#FF5A3D]/30 bg-gradient-to-br from-[#FFF5F3] via-white to-[#FFF0EC] p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold text-[#1E2637] flex items-center gap-2 mb-3">
              <UserPlus className="h-5 w-5 text-[#FF5A3D]" />
              Quick Answer: Complete DM Play Registration in 45 Seconds
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-[#4A5568] font-medium">
              <li>Tap <strong>Start Registration Now</strong> below to open the official <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#F0E5E0]">www.dmplay20.com</code> sign-up screen.</li>
              <li>Enter your 10-digit Indian phone number and create an 8–16 character <strong>DM Play login password</strong>.</li>
              <li>Confirm pre-filled invite code <strong className="font-mono text-[#FF5A3D]">97569840601</strong> and tap <strong>Register</strong>.</li>
            </ol>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={REGISTER_URL}
                target="_self"
                rel="noopener noreferrer nofollow sponsored"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#FF8C67] to-[#FF5A3D] px-8 py-3.5 text-base font-extrabold text-white shadow-md transition-all hover:scale-[1.02] hover:shadow-lg"
              >
                START REGISTRATION NOW &rarr;
              </a>
              <Link
                href="/dm-play-login"
                className="inline-flex items-center justify-center rounded-2xl border border-[#F0E5E0] bg-white px-5 py-3.5 text-sm font-bold text-[#1E2637] hover:border-[#FF5A3D] hover:text-[#FF5A3D] transition-colors"
              >
                Already Registered? Sign In
              </Link>
            </div>
          </div>

          <div className="mt-8 text-base text-[#5A6578] leading-relaxed">
            <p>
              <strong className="text-[#1E2637]">DM Play registration</strong> takes under 60 seconds and needs only four fields: your 10-digit Indian mobile number, a password, password confirmation, and invite code <strong className="font-mono text-[#FF5A3D]">97569840601</strong> — <strong>no Aadhaar upload and no signup SMS OTP wait</strong>. If you already created an account earlier, skip this form and open our{" "}
              <Link href="/dm-play-login" className="text-[#FF5A3D] underline font-semibold">
                DM Play Login &amp; Password Reset page
              </Link>{" "}
              instead.
            </p>
          </div>

          <div className="mt-12 space-y-10">
            {/* 6-Step Registration */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                DM Play registration in 6 steps
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#4A5568]">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">1</span>
                  <p><strong className="text-[#1E2637]">Open Official Sign-Up Form:</strong> Tap the Register button on <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#F0E5E0]">dmplaylogin5.com</code> to launch the encrypted <code className="font-mono text-xs">dmplay20.com/#/register</code> form.</p>
                </div>

                <div className="my-5 rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4 flex flex-col items-center">
                  <div className="hero-phone relative shadow-md max-w-[240px]">
                    <Image
                      src="/register-screen-proof.webp"
                      alt="DM Play register your phone screen with phone number, password and invite code 97569840601 fields"
                      width={240}
                      height={480}
                      style={{ width: "100%", height: "auto" }}
                      className="rounded-[18px]"
                    />
                  </div>
                  <p className="mt-3 text-xs font-semibold text-[#1E2637] text-center">
                    Official DM Play registration screen with pre-filled invitation code 97569840601
                  </p>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">2</span>
                  <p><strong className="text-[#1E2637]">Enter 10-Digit Mobile Number:</strong> Input your active Indian number (+91 already selected) without adding a leading zero.</p>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">3</span>
                  <p><strong className="text-[#1E2637]">Create DM Play Login Password:</strong> Set a strong 8–16 character password mixing letters and digits.</p>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">4</span>
                  <p><strong className="text-[#1E2637]">Confirm Password:</strong> Re-enter the exact password in the confirmation box.</p>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">5</span>
                  <p>
                    <strong className="text-[#1E2637]">Verify Invitation Code:</strong> Confirm{" "}
                    <code className="font-mono text-xs font-bold text-[#FF5A3D] bg-[#FFF2EE] px-1.5 py-0.5 rounded">97569840601</code>{" "}
                    is present (unlocks bonus tiers detailed in our{" "}
                    <Link href="/dm-play-invitation-code" className="text-[#FF5A3D] font-semibold underline">
                      DM Play Invitation Code Guide
                    </Link>
                    ).
                  </p>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">6</span>
                  <p><strong className="text-[#1E2637]">Agree &amp; Tap Register:</strong> Tick <code className="font-mono text-xs">I have read and agree 【Privacy Agreement】</code> and tap the orange <strong>Register</strong> button — your lobby opens right away with no OTP delay.</p>
                </div>
              </div>
            </section>

            {/* Real vs Fake Clone Table */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                Genuine DMPlay registration vs phishing clone forms
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-[#F0E5E0]">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#FFF4F0] border-b border-[#F0E5E0] font-bold text-[#1E2637]">
                      <th className="p-3.5">Parameter</th>
                      <th className="p-3.5">Verified DMPlay Portal (dmplaylogin5.com)</th>
                      <th className="p-3.5">Fake Clone Sites</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E8E4] text-[#5A6578]">
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">Signup Cost</td>
                      <td className="p-3.5 text-[#18B660] font-semibold">100% Free Registration</td>
                      <td className="p-3.5 text-[#FB5B5B]">Demands activation fee upfront</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">Required Fields</td>
                      <td className="p-3.5 text-[#18B660] font-semibold">Mobile Number + Password + Code 97569840601</td>
                      <td className="p-3.5 text-[#FB5B5B]">Asks for Aadhaar, PAN, or ATM PIN</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">App Setup</td>
                      <td className="p-3.5 text-[#18B660] font-semibold">Safe Chrome/Safari PWA shortcut (0 MB)</td>
                      <td className="p-3.5 text-[#FB5B5B]">Pushes unverified APK files</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 6 Registration Error Fixes */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                6 registration problems and exact fixes
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-[#F0E5E0]">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#FFF4F0] border-b border-[#F0E5E0] font-bold text-[#1E2637]">
                      <th className="p-3.5">#</th>
                      <th className="p-3.5">Error Message</th>
                      <th className="p-3.5">Root Cause</th>
                      <th className="p-3.5">Immediate Action Fix</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E8E4] text-[#5A6578]">
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">1</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">&quot;Phone Already Registered&quot;</td>
                      <td className="p-3.5">Existing account on this SIM</td>
                      <td className="p-3.5">Switch to <Link href="/dm-play-login" className="text-[#FF5A3D] font-semibold underline">DM Play Login</Link> or reset password via OTP.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">2</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">Register Button stays Grey / Inactive</td>
                      <td className="p-3.5">Privacy Agreement checkbox left unticked</td>
                      <td className="p-3.5">Tick the circle next to &quot;I have read and agree 【Privacy Agreement】&quot; above Register.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">3</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">&quot;Invalid Invite Code&quot;</td>
                      <td className="p-3.5">Extra space or digit typo</td>
                      <td className="p-3.5">Paste clean code <code className="font-mono text-xs">97569840601</code> directly.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">4</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">&quot;Password Mismatch&quot;</td>
                      <td className="p-3.5">Confirmation box differs</td>
                      <td className="p-3.5">Tap the eye icon on both password fields and verify 8–16 alphanumeric characters.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">5</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">&quot;Network Timeout&quot;</td>
                      <td className="p-3.5">Public Wi-Fi DNS block</td>
                      <td className="p-3.5">Switch to direct 4G/5G cellular data and reload in Chrome.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">6</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">&quot;IP Limit Reached&quot;</td>
                      <td className="p-3.5">Shared Wi-Fi router IP</td>
                      <td className="p-3.5">Turn off Wi-Fi and register over your personal mobile SIM connection.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Post-Registration First 5 Mins */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                First 5 minutes after registration: Essential checklist
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FFFDFC] border border-[#F0E5E0]">
                  <h3 className="font-bold text-[#1E2637] text-sm mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#18B660]" />
                    1. Bind UPI / Bank Card
                  </h3>
                  <p className="text-xs text-[#5A6578] leading-relaxed">
                    Set up your payout account early following our{" "}
                    <Link href="/dm-play-withdrawal" className="text-[#FF5A3D] font-semibold underline">
                      3-Minute Withdrawal Guide
                    </Link>
                    .
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDFC] border border-[#F0E5E0]">
                  <h3 className="font-bold text-[#1E2637] text-sm mb-1 flex items-center gap-1.5">
                    <Gift className="h-4 w-4 text-[#FF5A3D]" />
                    2. Claim Welcome &amp; Gift Perks
                  </h3>
                  <p className="text-xs text-[#5A6578] leading-relaxed">
                    Check the bottom bar tabs (<strong>Activity</strong>, <strong>Get ₹500</strong>, and <strong>Promotion</strong>) to claim first-deposit perks and daily gift codes.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDFC] border border-[#F0E5E0]">
                  <h3 className="font-bold text-[#1E2637] text-sm mb-1 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-[#54B0FD]" />
                    3. Learn WinGo 30s Chart Logic
                  </h3>
                  <p className="text-xs text-[#5A6578] leading-relaxed">
                    Study parity streaks and number panel odds in our{" "}
                    <Link href="/wingo-prediction-trick" className="text-[#FF5A3D] font-semibold underline">
                      WinGo Prediction Logic Guide
                    </Link>
                    .
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDFC] border border-[#F0E5E0]">
                  <h3 className="font-bold text-[#1E2637] text-sm mb-1 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#18B660]" />
                    4. Join Verified Telegram Desk
                  </h3>
                  <p className="text-xs text-[#5A6578] leading-relaxed">
                    Connect on the{" "}
                    <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer nofollow" className="text-[#54B0FD] underline font-semibold">
                      Official Telegram Community
                    </a>{" "}
                    for real-time updates.
                  </p>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-6 flex items-center gap-2">
                <HelpCircle className="h-6 w-6 text-[#FF5A3D]" />
                DM Play Registration &amp; App Setup FAQs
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
            <RelatedGuides currentPath="/dm-play-register" />

            {/* Disclaimer */}
            <section className="rounded-3xl border-2 border-[#FB5B5B]/30 bg-[#FFF5F3] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1E2637] mb-3 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#FB5B5B]" />
                Disclaimer
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                <strong className="text-[#1E2637]">18+ Player Advisory &amp; Statutory Notice:</strong> Strictly for adults aged 18+ in permitted jurisdictions. Online prediction games involve financial risk. Play responsibly with discretionary entertainment funds only. This site is maintained by an independent technical SEO contractor and does not operate games or process funds.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
