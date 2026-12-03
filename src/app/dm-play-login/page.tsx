import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, LOGIN_URL, REGISTER_URL, TELEGRAM_URL } from "@/config/site";
import Footer from "@/components/Footer";
import RelatedGuides from "@/components/RelatedGuides";
import {
  ShieldCheck,
  Lock,
  Smartphone,
  ChevronRight,
  AlertTriangle,
  HelpCircle,
  ExternalLink,
  Bookmark,
  Sparkles,
} from "lucide-react";

const PAGE_TITLE = "DM Play Login (dmplay20.com): App Sign In & Password Reset";
const PAGE_DESC =
  "Direct DM Play login & www.dmplay20.com/#/login gateway. Sign in to DM Play login app in 30 sec, fix login password errors, or register with 97569840601!";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESC,
  alternates: {
    canonical: `${siteConfig.url}/dm-play-login`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${siteConfig.url}/dm-play-login`,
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
    q: "https www dmplay20 com /#/ login link open kyu nahi ho raha hai?",
    a: "Agar https://www.dmplay20.com/#/login direct open nahi ho raha, toh local ISP DNS cache iska main kaaran hota hai. Browser cache clear karein, Wi-Fi se 4G/5G mobile data par switch karein, aur dmplaylogin5.com/dm-play-login ke Login button se encrypted gateway open karein.",
  },
  {
    q: "DM Play login password bhul gaye toh reset kaise karein?",
    a: 'Login screen par "Forgot Password" tap karein, apna 10-digit registered mobile number daalein aur "Get OTP" dabayein. SMS me aaya 6-digit OTP enter karke 8–16 characters ka naya DM Play login password set karein.',
  },
  {
    q: "Kya DM Play login app download karna safe hai ya browser best hai?",
    a: "Unknown websites se mod APK kabhi download na karein. Safe app access ke do tarike hain: Chrome/Safari me dmplaylogin5.com ko 'Add to Home Screen' (0 MB Web App) karein, ya dmplay20.com/#/ lobby ke top-right orange cloud-download icon ko use karein.",
  },
  {
    q: "DM Play login register ek hi screen par kaise switch karein?",
    a: "Official dmplay20.com gateway par naye users invite code 97569840601 ke sath Register kar sakte hain, aur existing users neeche 'I have an account Login' button tap karke turant sign in kar sakte hain.",
  },
  {
    q: "Kya ek phone me do DM Play account login kar sakte hain?",
    a: "Nahi, ek hi device ya IP address se do account chalana platform rules ke khilaf hai. Anti-fraud security duplicate accounts ko freeze kar deti hai, isliye hamesha ek hi verified account use karein.",
  },
  {
    q: "OTP phone par nahi aa raha, login password recovery kaise karein?",
    a: 'Mobile network signal aur SMS spam/blocked folder check karein. 60 seconds wait karke Flight Mode on-off karein aur "Resend OTP" tap karein.',
  },
  {
    q: "DM Play customer care se login block problem kaise solve karwayein?",
    a: "Portal ke live support icon par click karein ya official Telegram community desk par apna registered phone number aur UID bhej kar manual verification karwayein.",
  },
  {
    q: "DM Play login game dashboard me kaunse games milte hain?",
    a: "Login karte hi aapko Popular, Lottery (WinGo 30sec–5Min, K3, 5D), Original (Aviator, Chicken Road 2, Vortex), Slots, Casino, Sports, PVC aur Fishing ek hi dashboard me live wallet balance ke sath milte hain.",
  },
];

export default function DmPlayLoginPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/dm-play-login#webpage`,
        url: `${siteConfig.url}/dm-play-login`,
        name: PAGE_TITLE,
        description: PAGE_DESC,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/Dmplay-login-successful.webp`,
        },
        datePublished: siteConfig.publishedDate,
        dateModified: siteConfig.lastUpdated,
        inLanguage: "en-IN",
      },
      {
        "@type": "Article",
        "@id": `${siteConfig.url}/dm-play-login#article`,
        isPartOf: { "@id": `${siteConfig.url}/dm-play-login#webpage` },
        headline:
          "DM Play Login: Direct dmplay20.com Access, Login App & Password Reset Guide",
        description: PAGE_DESC,
        image: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        inLanguage: "en-IN",
        mainEntityOfPage: `${siteConfig.url}/dm-play-login#webpage`,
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
        "@id": `${siteConfig.url}/dm-play-login#breadcrumb`,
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
            name: "DM Play Login",
            item: `${siteConfig.url}/dm-play-login`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/dm-play-login#faq`,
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
            <Link href="/dm-play-register" className="hover:text-[#FF5A3D] transition-colors">Registration</Link>
            <Link href="/wingo-prediction-trick" className="hover:text-[#FF5A3D] transition-colors">WinGo 30s Logic</Link>
            <Link href="/dm-play-withdrawal" className="hover:text-[#FF5A3D] transition-colors">3-Min Withdrawal</Link>
            <Link href="/dm-play-invitation-code" className="hover:text-[#FF5A3D] transition-colors">Invite Code</Link>
          </nav>
          <div className="flex items-center gap-2.5">
            <Link
              href="/dm-play-register"
              className="text-xs sm:text-sm font-semibold text-[#5A6578] hover:text-[#FF5A3D] transition-colors px-2 py-1"
            >
              Register
            </Link>
            <a
              href={LOGIN_URL}
              target="_self"
              rel="noopener noreferrer nofollow sponsored"
              className="flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF8C67] to-[#FF5A3D] px-4 py-1.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-transform hover:scale-105"
            >
              Login Gateway
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#717A8A]">
            <Link href="/" className="hover:text-[#FF5A3D] transition-colors">
              DMPlay Website
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-semibold text-[#1E2637]">DM Play Login</span>
          </nav>

          {/* H1 Heading */}
          <div className="border-b border-[#F0E5E0] pb-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3 py-1 text-xs font-bold text-[#FF5A3D] mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Verified dmplay20.com Sign-In Gateway
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E2637]">
              DM Play Login: Direct dmplay20.com Access, Login App &amp; Password Reset
            </h1>
          </div>

          {/* Quick Answer Box (Above the fold) */}
          <div className="mt-8 rounded-3xl border-2 border-[#FF5A3D]/30 bg-gradient-to-br from-[#FFF5F3] via-white to-[#FFF0EC] p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold text-[#1E2637] flex items-center gap-2 mb-3">
              <ShieldCheck className="h-5 w-5 text-[#FF5A3D]" />
              Quick Answer: Complete DM Play Login in 30 Seconds
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-[#4A5568] font-medium">
              <li>
                Verify you are on <strong className="font-mono text-[#1E2637]">dmplaylogin5.com</strong> (routing safely to <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#F0E5E0]">https://www.dmplay20.com/#/login</code>).
              </li>
              <li>Tap the direct <strong>Login to DM Play Now</strong> button below.</li>
              <li>Enter your 10-digit mobile number and <strong>DM Play login password</strong> to open your game lobby.</li>
            </ol>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={LOGIN_URL}
                target="_self"
                rel="noopener noreferrer nofollow sponsored"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#FF8C67] to-[#FF5A3D] px-8 py-3.5 text-base font-extrabold text-white shadow-md transition-all hover:scale-[1.02] hover:shadow-lg"
              >
                LOGIN TO DM PLAY NOW &rarr;
              </a>
              <Link
                href="/dm-play-register"
                className="inline-flex items-center justify-center rounded-2xl border border-[#F0E5E0] bg-white px-5 py-3.5 text-sm font-bold text-[#1E2637] hover:border-[#FF5A3D] hover:text-[#FF5A3D] transition-colors"
              >
                New Player? Register Here
              </Link>
            </div>
          </div>

          {/* Introductory Body Text (Featured Snippet Block) */}
          <div className="mt-8 text-base text-[#5A6578] leading-relaxed">
            <p>
              To sign in to <strong className="text-[#1E2637]">DMPlay</strong>, open the official <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#F0E5E0]">www.dmplay20.com</code> gateway via the button above, enter your 10-digit Indian mobile number (+91), and type your case-sensitive <strong className="text-[#1E2637]">DM Play login password</strong>. If you typed <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#F0E5E0]">https www dmplay20 com /#/ login</code> in Google because an old bookmark stopped working, use the steps below to sign in, install the safe <strong className="text-[#1E2637]">DM Play login app</strong> shortcut, or reset a forgotten password in 60 seconds.
            </p>
          </div>

          {/* Sections Stack */}
          <div className="mt-12 space-y-10">
            {/* Section 1 */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                DM Play login in 3 steps (Web &amp; Login App)
              </h2>
              <p className="text-sm sm:text-base text-[#5A6578] leading-relaxed mb-4">
                Signing in to the official <strong className="text-[#1E2637]">DMPlay website</strong> or home-screen web app takes under 30 seconds with zero third-party APK installation:
              </p>
              <div className="space-y-3 text-sm sm:text-base text-[#4A5568]">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">1</span>
                  <p>
                    <strong className="text-[#1E2637]">Open the Verified Gateway:</strong> Tap the Login button on <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#F0E5E0]">dmplaylogin5.com</code> to connect directly to the 256-bit TLS authenticated <code className="font-mono text-xs">www.dmplay20.com</code> portal.
                  </p>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">2</span>
                  <p>
                    <strong className="text-[#1E2637]">Enter Mobile &amp; Password:</strong> Type your registered 10-digit Indian phone number (+91) and your case-sensitive <strong className="text-[#1E2637]">dm play login password</strong>.
                  </p>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF9F7] border border-[#F2E8E4]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A3D] text-xs font-bold text-white">3</span>
                  <p>
                    <strong className="text-[#1E2637]">Enter the Game Lobby:</strong> Tap the orange <strong>Log In</strong> button (or tap <strong>&quot;I have an account Login&quot;</strong> if the registration screen opens first) to load WinGo, Aviator, Chicken Road 2, and your live wallet balance.
                  </p>
                </div>
              </div>

              <div className="my-6 rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-6 text-center">
                <div className="mx-auto flex max-w-sm flex-col items-center justify-center">
                  <Image
                    src="/Dmplay-login-successful.webp"
                    alt="DM Play login app lobby on dmplay20.com showing wallet balance, cloud download icon and game categories"
                    width={320}
                    height={200}
                    style={{ width: "auto", height: "auto" }}
                    className="rounded-xl shadow-sm object-cover max-w-full"
                  />
                  <p className="mt-2.5 text-xs font-medium text-[#5A6578]">
                    Live DMPlay lobby on dmplay20.com/#/ showing Balance, top-right App Download icon, and bottom tabs (Home, Activity, Get ₹500, Promotion, Account)
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                New user? Complete DM Play login register in 6 steps
              </h2>
              <p className="text-sm sm:text-base text-[#5A6578] leading-relaxed mb-5">
                If your phone number is not registered yet, complete your initial{" "}
                <Link href="/dm-play-register" className="text-[#FF5A3D] font-semibold underline">
                  DM Play registration
                </Link>{" "}
                before attempting to log in:
              </p>

              <div className="space-y-4 text-sm sm:text-base text-[#4A5568]">
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#FF5A3D]">1.</span>
                  <div>
                    <strong className="text-[#1E2637]">Open Sign-Up Screen:</strong> Tap the Register button on the portal header to load the mobile sign-up screen.
                  </div>
                </div>

                <div className="my-4 rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4 flex flex-col items-center">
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
                    Official DM Play login register screen (dmplay20.com) with pre-filled invitation code 97569840601
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#FF5A3D]">2.</span>
                  <p><strong className="text-[#1E2637]">Enter Active 10-Digit Mobile Number:</strong> Use an active Indian SIM card to receive password reset OTPs and withdrawal alerts.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#FF5A3D]">3.</span>
                  <p><strong className="text-[#1E2637]">Set DM Play Login Password:</strong> Create an 8–16 character password combining letters and numbers.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#FF5A3D]">4.</span>
                  <p><strong className="text-[#1E2637]">Confirm Password:</strong> Retype the exact password to prevent typos.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#FF5A3D]">5.</span>
                  <p>
                    <strong className="text-[#1E2637]">Confirm Invite Code:</strong> Keep verified code{" "}
                    <code className="font-mono text-xs font-bold text-[#FF5A3D] bg-[#FFF2EE] px-1.5 py-0.5 rounded">97569840601</code>{" "}
                    active (see full perks in our{" "}
                    <Link href="/dm-play-invitation-code" className="text-[#FF5A3D] font-semibold underline">
                      DM Play Invitation Code Guide
                    </Link>
                    ).
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#FF5A3D]">6.</span>
                  <p><strong className="text-[#1E2637]">Agree &amp; Submit:</strong> Tick the Privacy Agreement box and tap <strong>Register</strong> — or tap <strong>&quot;I have an account Login&quot;</strong> right below it if you already registered.</p>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                Real dmplay20.com gateway vs fake clone sites
              </h2>
              <p className="text-sm sm:text-base text-[#5A6578] leading-relaxed mb-6">
                Verify these 6 technical signals before typing your mobile number or <strong className="text-[#1E2637]">dm play login password</strong>:
              </p>

              <div className="overflow-x-auto rounded-2xl border border-[#F0E5E0]">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#FFF4F0] border-b border-[#F0E5E0] font-bold text-[#1E2637]">
                      <th className="p-3.5">Security Parameter</th>
                      <th className="p-3.5">Genuine DMPlay Gateway (dmplaylogin5.com / dmplay20.com)</th>
                      <th className="p-3.5">Fake / Clone Phishing Sites</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E8E4] text-[#5A6578]">
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">Domain &amp; HTTPS</td>
                      <td className="p-3.5 text-[#18B660] font-semibold">Verified HTTPS padlock on dmplaylogin5.com &amp; www.dmplay20.com</td>
                      <td className="p-3.5 text-[#FB5B5B]">Misspelled lookalike domains or HTTP warnings</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">App Format</td>
                      <td className="p-3.5 text-[#18B660] font-semibold">Instant Chrome/Safari Web App (0 MB PWA)</td>
                      <td className="p-3.5 text-[#FB5B5B]">Forces unknown third-party mod APK downloads</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">Ad Intrusion</td>
                      <td className="p-3.5 text-[#18B660] font-semibold">Clean ad-free player interface</td>
                      <td className="p-3.5 text-[#FB5B5B]">Pop-up spam banners and fake spin wheels</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold text-[#1E2637]">Payment Channel</td>
                      <td className="p-3.5 text-[#18B660] font-semibold">Dynamic encrypted UPI-QR inside wallet</td>
                      <td className="p-3.5 text-[#FB5B5B]">Asks for manual transfers on WhatsApp/Telegram</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 4 */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                Forgot DM Play login password? Reset in 4 steps
              </h2>
              <p className="text-sm sm:text-base text-[#5A6578] leading-relaxed mb-4">
                If you forgot your <strong className="text-[#1E2637]">dm play login password</strong>, your wallet balance stays safe on the server. Recover access in 60 seconds:
              </p>

              <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-[#4A5568]">
                <li><strong className="text-[#1E2637]">Tap Forgot Password:</strong> On the <code className="font-mono text-xs">dmplay20.com/#/login</code> screen, tap &quot;Forgot Password&quot; below the login button.</li>
                <li><strong className="text-[#1E2637]">Enter Registered Mobile:</strong> Input your 10-digit Indian phone number without +91 or 0 prefix.</li>
                <li><strong className="text-[#1E2637]">Verify 6-Digit SMS OTP:</strong> Tap &quot;Get OTP&quot; and enter the SMS verification code within 120 seconds.</li>
                <li><strong className="text-[#1E2637]">Save New Password:</strong> Set a new 8–16 character alphanumeric password, confirm it, and sign in immediately.</li>
              </ol>

              <div className="mt-5 p-4 rounded-xl bg-[#FFF9F7] border border-[#F0E5E0] text-xs sm:text-sm text-[#5A6578] flex items-start gap-3">
                <Lock className="h-5 w-5 text-[#FF5A3D] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1E2637]">OTP Delay Fix:</strong> Check your SMS spam folder and ensure cellular bars are strong. Toggle Airplane mode for 5 seconds, wait 60s, and tap <strong>Resend OTP</strong>.
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                6 login problems and their exact fixes
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-[#F0E5E0]">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#FFF4F0] border-b border-[#F0E5E0] font-bold text-[#1E2637]">
                      <th className="p-3.5">#</th>
                      <th className="p-3.5">Login Problem / Error</th>
                      <th className="p-3.5">Root Cause</th>
                      <th className="p-3.5">Exact Action Fix</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E8E4] text-[#5A6578]">
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">1</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">&quot;Account does not exist&quot;</td>
                      <td className="p-3.5">Number typo or unregistered SIM</td>
                      <td className="p-3.5">Check all 10 digits or create an account via <Link href="/dm-play-register" className="text-[#FF5A3D] font-semibold underline">DM Play Registration</Link>.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">2</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">&quot;Password Error / Invalid Credentials&quot;</td>
                      <td className="p-3.5">Case-sensitivity mismatch</td>
                      <td className="p-3.5">Tap the eye icon to inspect characters, or use the 4-step Forgot Password OTP flow.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">3</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">dmplay20.com/#/login Not Loading</td>
                      <td className="p-3.5">ISP DNS cache or Wi-Fi block</td>
                      <td className="p-3.5">Switch to 4G/5G mobile data, clear Chrome cache, and launch via <code className="font-mono text-xs">dmplaylogin5.com</code>.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">4</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">&quot;Verification Captcha Expired&quot;</td>
                      <td className="p-3.5">Idle tab timeout</td>
                      <td className="p-3.5">Tap the captcha image to refresh digits and submit within 15 seconds.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">5</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">Blank White Screen on App</td>
                      <td className="p-3.5">Stale WebView script cache</td>
                      <td className="p-3.5">Clear site data in Chrome settings and re-add the home screen shortcut.</td>
                    </tr>
                    <tr className="hover:bg-[#FFF9F7]">
                      <td className="p-3.5 font-bold">6</td>
                      <td className="p-3.5 font-bold text-[#1E2637]">&quot;Logged in on another device&quot;</td>
                      <td className="p-3.5">Previous tab still active</td>
                      <td className="p-3.5">Close old browser tabs and wait 3 minutes for automatic token refresh.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-[#5A6578]">
                Once signed in, review our{" "}
                <Link href="/dm-play-withdrawal" className="text-[#FF5A3D] underline font-semibold">
                  DM Play 3-Minute UPI Withdrawal Guide
                </Link>{" "}
                and{" "}
                <Link href="/wingo-prediction-trick" className="text-[#FF5A3D] underline font-semibold">
                  WinGo 30s Prediction &amp; Chart Logic Guide
                </Link>
                .
              </p>
            </section>

            {/* Section 6: Install DM Play Login App Shortcut */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-4">
                DM Play login app setup (Safe Android &amp; iOS Bookmark)
              </h2>
              <p className="text-sm sm:text-base text-[#5A6578] leading-relaxed mb-6">
                Skip random third-party <strong className="text-[#1E2637]">dmplay app download</strong> sites. Either save our 0 MB browser shortcut below, or tap the orange cloud-download icon in the top-right header once logged in on <code className="font-mono text-xs">dmplay20.com/#/</code>:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FFFDFC] border border-[#F0E5E0]">
                  <h3 className="font-bold text-[#1E2637] text-sm mb-2 flex items-center gap-1.5">
                    <Smartphone className="h-4 w-4 text-[#FF5A3D]" />
                    Android Chrome (DM Play Login App):
                  </h3>
                  <ol className="list-decimal pl-5 space-y-1 text-xs text-[#5A6578]">
                    <li>Open <code className="font-mono">https://dmplaylogin5.com</code> in Chrome.</li>
                    <li>Tap the top-right three-dot menu.</li>
                    <li>Select <strong>&quot;Add to Home screen&quot;</strong>.</li>
                    <li>Name it <strong>DMPlay App</strong> and tap <strong>Add</strong>.</li>
                  </ol>
                </div>

                <div className="p-4 rounded-2xl bg-[#FFFDFC] border border-[#F0E5E0]">
                  <h3 className="font-bold text-[#1E2637] text-sm mb-2 flex items-center gap-1.5">
                    <Bookmark className="h-4 w-4 text-[#54B0FD]" />
                    iPhone Safari (iOS Web App):
                  </h3>
                  <ol className="list-decimal pl-5 space-y-1 text-xs text-[#5A6578]">
                    <li>Open <code className="font-mono">https://dmplaylogin5.com</code> in Safari.</li>
                    <li>Tap the bottom <strong>Share</strong> icon.</li>
                    <li>Tap <strong>&quot;Add to Home Screen&quot;</strong> and tap <strong>Add</strong>.</li>
                    <li>Open full-screen 60 FPS gameplay in one tap.</li>
                  </ol>
                </div>
              </div>

              <div className="mt-5 text-xs sm:text-sm text-[#5A6578]">
                Need account unblock support? Reach verified admins via the{" "}
                <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer nofollow" className="text-[#54B0FD] font-bold underline inline-flex items-center gap-1">
                  DMPlay Official Telegram Desk <ExternalLink className="h-3 w-3" />
                </a>
                .
              </div>
            </section>

            {/* Section 7: FAQ */}
            <section className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E2637] mb-6 flex items-center gap-2">
                <HelpCircle className="h-6 w-6 text-[#FF5A3D]" />
                DM Play Login, App &amp; Password FAQs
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
            <RelatedGuides currentPath="/dm-play-login" />

            {/* Disclaimer */}
            <section className="rounded-3xl border-2 border-[#FB5B5B]/30 bg-[#FFF5F3] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1E2637] mb-3 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#FB5B5B]" />
                Disclaimer
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                <strong className="text-[#1E2637]">18+ Player Advisory &amp; Statutory Notice:</strong> This portal is strictly intended for individuals aged 18 years and older residing in jurisdictions where online digital gaming is permitted by regional laws. Colour trading and online prediction games involve financial probability and risk of monetary loss. Only participate with discretionary entertainment funds. The webmasters of this site act solely as independent search optimization contractors and do not operate gaming platforms or process payments.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
