import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  siteConfig,
  LOGIN_URL,
  REGISTER_URL,
  TELEGRAM_URL,
} from "@/config/site";
import Footer from "@/components/Footer";
import RelatedGuides from "@/components/RelatedGuides";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Smartphone,
  CheckCircle2,
  Calendar,
  Target,
  Sparkles,
  Layers,
  UserPlus,
  Play,
  Table as TableIcon,
  ChevronDown,
  HelpCircle,
  Clock,
  TrendingUp,
  Award,
  Wallet,
  Download,
  Lock,
} from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.title,
  },
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "DMPlay (DM Play)",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        width: 1200,
        height: 630,
        alt: "DmPlay Most Popular Game Site India - Stable, Safe and Fast",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [`${siteConfig.url}/dmplay-most-popular-game-site-india.webp`],
  },
};

/* =========================================================================
   DATA DEFINITIONS
   ========================================================================= */

const stepsData = [
  {
    step: "01",
    stepNum: "Step 01",
    title: "DM Play Registration & Invite Code Setup",
    image: "/step1-register.webp",
    alt: "DM Play Account Registration Screen with Invitation Code 97569840601",
    badge: "Official Code: 97569840601",
    icon: UserPlus,
    description:
      "Create your DM Play account in under 60 seconds with your 10-digit mobile number and pre-filled invite code " +
      siteConfig.invitationCode +
      " — no Aadhaar upload or signup OTP needed.",
    guidelines: [
      "Enter your active 10-digit Indian mobile number (+91).",
      "Set a strong DM Play login password (8–16 characters) and confirm it.",
      "Check that official Invite Code 97569840601 is filled in.",
      "Tick the Privacy Agreement box and tap the orange 'Register' button.",
    ],
    actionText: "Open Registration",
    href: REGISTER_URL,
    guideHref: "/dm-play-register",
    guideLabel: "Registration Guide",
  },
  {
    step: "02",
    stepNum: "Step 02",
    title: "DM Play Login Game Lobby & ₹20L Rewards",
    image: "/step2-lobby.webp",
    alt: "DMPlay Website Member Lobby Dashboard and Game Categories",
    badge: "Up to ₹20 Lakh Bonus",
    icon: Layers,
    description:
      "Sign in via the DMPlay website or login app shortcut to browse Lottery, WinGo, Slots, Aviator, and invite friends for up to ₹2,000,000 in milestone rewards.",
    guidelines: [
      "Sign in with your mobile number and DM Play login password.",
      "Browse Popular, Lottery (WinGo, K3, 5D), Original (Aviator, Chicken Road 2, Vortex), Slots & Casino.",
      "Use bottom tabs (Home | Activity | Get ₹500 | Promotion | Account) to claim bonuses.",
      "Share your invite link in Promotion for team rewards advertised up to ₹2,000,000.",
    ],
    actionText: "Open Login Gateway",
    href: LOGIN_URL,
    guideHref: "/dm-play-login",
    guideLabel: "Login & Password Guide",
  },
  {
    step: "03",
    stepNum: "Step 03",
    title: "Play WinGo 30s & 1-Min Colour Prediction",
    image: "/step3-wingo.webp",
    alt: "DM Play WinGo 30 Sec Prediction Screen with Number Panel and Timer",
    badge: "30s, 1M, 3M, 5M Draws",
    icon: Play,
    description:
      "Play WinGo 30sec, 1Min, 3Min, or 5Min draws. Pick Green, Violet, Red, Big/Small, or exact WinGo number panel balls (0–9) using X1 to X50 stake buttons.",
    guidelines: [
      "Choose your room timer: WinGo 30sec, 1Min, 3Min, or 5Min.",
      "Pick Green/Red (2x), Big/Small (2x), Violet (4.5x), or Digit 0–9 (9x).",
      "Adjust your bet size with stake buttons (X1, X5, X10, X20, X50).",
      "Check Game history and Chart tabs (plus Dragon helper) before entering.",
    ],
    actionText: "Start Playing WinGo",
    href: LOGIN_URL,
    guideHref: "/wingo-prediction-trick",
    guideLabel: "WinGo 30s Logic Guide",
  },
  {
    step: "04",
    stepNum: "Step 04",
    title: "Instant Wallet Deposit via UPI-QR & Paytm",
    image: "/step4-deposit.webp",
    alt: "DM Play Deposit Screen with UPI-QR, Paytm, and E-Wallet Channels",
    badge: "Recharge from ₹100",
    icon: Wallet,
    description:
      "Recharge from ₹100 to ₹50,000 via UPI-QR, UPI x QR, Paytm x QR, E-Wallet, ARPay, or USDT-TRC20 with ₹0 deposit fee.",
    guidelines: [
      "Open 'Deposit' and pick UPI-QR (Smart pick), Paytm x QR, ARPay, or USDT.",
      "Tap a preset (₹100, ₹500, ₹1K, ₹2K, ₹3K) or enter up to ₹50,000.",
      "Scan the QR code in PhonePe, Google Pay, or Paytm.",
      "Balance updates in seconds; claim first-deposit perks in the Activity tab.",
    ],
    actionText: "Recharge Wallet",
    href: LOGIN_URL,
    guideHref: "/dm-play-invitation-code",
    guideLabel: "Bonus & Invite Code",
  },
  {
    step: "05",
    stepNum: "Step 05",
    title: "Submit 3-to-5 Minute UPI & Bank Withdrawal",
    image: "/step5-withdraw.webp",
    alt: "DM Play Withdrawal Screen with Bank Card, UPI, and Amount Presets",
    badge: "3–5 Min Direct Payout",
    icon: Clock,
    description:
      "Cash out winnings via Bank Card, UPI, ARPay, or USDT starting from ₹110. Most IMPS/UPI payouts finish in 3 to 5 minutes with ₹0 platform fee.",
    guidelines: [
      "Open 'Withdraw' and choose BANK CARD, UPI, ARPay, or USDT.",
      "Check your saved Indian Bank Account + 11-character IFSC or UPI ID.",
      "Pick a preset (₹110, ₹500, ₹1K, ₹2K, ₹3K, ₹5K, ₹10K, ₹20K) after 1x turnover.",
      "Tap 'Withdraw' — typical IMPS/UPI transfers arrive in 3–5 minutes.",
    ],
    actionText: "Request Payout",
    href: LOGIN_URL,
    guideHref: "/dm-play-withdrawal",
    guideLabel: "3-Min Withdrawal Guide",
  },
  {
    step: "06",
    stepNum: "Step 06",
    title: "Verified ₹5,000 Payout Proof & Live Community",
    image: "/step6-proof.webp",
    alt: "DM Play Verified Completed ₹5000 Withdrawal Proof with Order Number",
    badge: "Order WD20261113",
    icon: ShieldCheck,
    description:
      "Inspect real withdrawal settlement records: ₹5,000.00 completed directly to a linked bank card with 0% fee deduction and verifiable UTR/Order tracking.",
    guidelines: [
      "Open 'Withdrawal History' anytime to check live payout status.",
      "Verify the green 'Completed' badge confirming bank credit.",
      "Save your unique Order ID for instant 24/7 customer care lookup.",
      "Join the official Telegram community for daily updates & gift drops.",
    ],
    actionText: "Join Telegram Desk",
    href: TELEGRAM_URL,
    guideHref: "/dm-play-withdrawal",
    guideLabel: "View Payout Proofs",
  },
];

const gamesComparisonData = [
  {
    title: "WinGo (30sec / 1Min / 3Min / 5Min)",
    category: "Colour, Big/Small & 0–9 Panel",
    latency: "Live countdown sync (4G/5G)",
    devices: "Android, iOS, Windows, Mac",
    useCase: "WinGo 30 sec prediction & 1-minute chart logic",
  },
  {
    title: "Original (Aviator, Chicken Road 2, Vortex)",
    category: "Multiplier & Crash Games",
    latency: "Smooth HTML5 browser play",
    devices: "Mobile & Desktop browsers",
    useCase: "Quick cashout timing & small-stake rounds",
  },
  {
    title: "K3 & 5D Lottery",
    category: "3-Dice Sum & 5-Digit Draw",
    latency: "Live period result feed",
    devices: "Touch & Desktop screens",
    useCase: "Middle-sum totals (9–12) & even/odd splits",
  },
  {
    title: "Casino, PVC & Poker",
    category: "Live Table & Card Rooms",
    latency: "Real-time table stream",
    devices: "Smartphones, Tablets & PC",
    useCase: "Classic card & table sessions",
  },
  {
    title: "Slots & Fishing",
    category: "Reel & Arcade Rooms",
    latency: "Fast mobile load",
    devices: "Browser & Home Screen App",
    useCase: "Short casual sessions",
  },
];

const faqsData = [
  {
    question: "What is the official DMPlay website and how does dmplay20.com login work?",
    directAnswer:
      "Direct Answer: dmplaylogin5.com is the verified DMPlay information and access portal that connects players directly to the official encrypted gateway (https://www.dmplay20.com/#/login and registration).",
    detailedAnswer:
      "Searching for dmplay, dmplay website, or https www dmplay20 com /#/ login on search engines often surfaces outdated mirror links. Bookmarking dmplaylogin5.com guarantees you always reach the active 256-bit SSL authenticated DM Play login game and registration server without phishing risks.",
  },
  {
    question: "Is there an official DMPlay app download or DM Play login app for Android & iOS?",
    directAnswer:
      "Direct Answer: You have two safe options — save dmplaylogin5.com to your Android/iPhone Home Screen as a 0 MB Web App, or tap the orange cloud-download icon in the top-right header after logging in on dmplay20.com/#/.",
    detailedAnswer:
      "Never install unofficial 'WinGo hack APKs' shared on random YouTube or Telegram channels, as those files can read SMS OTPs. Using Chrome/Safari 'Add to Home Screen' or the official in-lobby download button keeps your phone and wallet safe.",
  },
  {
    question: "How do I complete DM Play registration and DM Play login register in 60 seconds?",
    directAnswer:
      "Direct Answer: Tap 'Registration' on dmplaylogin5.com, enter your 10-digit mobile number, create a strong DM Play login password, verify invitation code " +
      siteConfig.invitationCode +
      ", and tap Register.",
    detailedAnswer:
      "Your account opens right away with no Aadhaar upload and no signup OTP wait. Returning players can tap 'I have an account Login' right below the Register button on the dm play login register screen.",
  },
  {
    question: "How do I reset a forgotten DM Play login password?",
    directAnswer:
      "Direct Answer: Open the login screen, tap 'Forgot Password', enter your registered 10-digit mobile number, input the 6-digit SMS OTP, and save your new DM Play login password.",
    detailedAnswer:
      "Passwords are case-sensitive and must be 8 to 16 characters combining letters and digits. If your SMS OTP is delayed due to carrier DND filters, wait 60 seconds, toggle Airplane mode briefly, and tap Resend OTP.",
  },
  {
    question: "How does WinGo 30 sec prediction, WinGo logic, and the WinGo number panel work?",
    directAnswer:
      "Direct Answer: WinGo 30 sec prediction and 1-minute rounds let players analyze the live history chart to predict Green, Red, Violet, Big (5–9), Small (0–4), or exact digits (0–9) on the WinGo number panel.",
    detailedAnswer:
      "Disciplined WinGo logic focuses on reading 10-to-20 round streak formations — such as 1-1 alternates, 2-2 pairs, or Dragon streaks — combined with strict 7-stage bankroll budgeting rather than trusting fake '100% AI hack' bots.",
  },
  {
    question: "How fast are withdrawals from DMPlay to UPI and Indian Bank accounts?",
    directAnswer:
      "Direct Answer: Withdrawals on DM Play are processed automatically in 3 to 5 minutes directly to your linked Bank Card or UPI ID (PhonePe, Google Pay, Paytm) starting from ₹110.",
    detailedAnswer:
      "The automated IMPS payout engine operates 24/7 with 0% platform fee deduction across all major nationalized and private Indian banks.",
  },
  {
    question: "Where can I get DM Play gift code today and verify the DM Play invitation code?",
    directAnswer:
      "Direct Answer: Apply verified DM Play invitation code " +
      siteConfig.invitationCode +
      " during signup for welcome deposit perks, and claim daily Wingo gift code today drops via Activity Center > Gift Code.",
    detailedAnswer:
      "Active players receive fresh promotional gift codes through the official Telegram community channel, unlocking extra balance rebates and VIP turnover rewards.",
  },
  {
    question: "How do I fix a DM Play withdrawal problem or contact dmplay customer care?",
    directAnswer:
      "Direct Answer: If a withdrawal stays Pending past 15 minutes, verify that your account holder name and IFSC code match your bank passbook, or message 24/7 dmplay customer care with your Order ID.",
    detailedAnswer:
      "Most brief delays happen during scheduled bank IMPS maintenance windows (11 PM–2 AM IST), after which payouts auto-settle or return safely to your wallet.",
  },
  {
    question: "Are WinGo live signal groups or 'WinGo 1 minute prediction live free APK' tools safe?",
    directAnswer:
      "Direct Answer: Community chart discussion in the official Telegram channel is helpful for trend tracking, but third-party 'live free APK' or paid AI signal bots claiming guaranteed wins are scams.",
    detailedAnswer:
      "Because DM Play draws run on server-side cryptographic RNG, external tools cannot pre-read outcomes. Stick to browser-based chart reading on our dedicated WinGo prediction guide.",
  },
  {
    question: "How do Aviator game tricks and K3 lottery tricks work on DMPlay?",
    directAnswer:
      "Direct Answer: Popular Aviator game tricks pair an early 1.5x–2.0x auto-cashout bet with a smaller secondary runner bet, while K3 lottery strategies focus on high-frequency dice sums (9, 10, 11, and 12).",
    detailedAnswer:
      "Combining low-latency HTML5 execution with pre-set session stop-loss limits ensures smooth, responsible entertainment across all DMPlay game modes.",
  },
];

/* =========================================================================
   SERVER COMPONENT HOMEPAGE (100% SSR HTML + RICH SCHEMA)
   ========================================================================= */

export default function Home() {
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
          width: "1200",
          height: "630",
          caption: "DmPlay Most Popular Game Site India - Stable, Safe and Fast",
        },
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        about: {
          "@id": `${siteConfig.url}/#software`,
        },
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
        datePublished: siteConfig.publishedDate,
        dateModified: siteConfig.lastUpdated,
        inLanguage: "en-IN",
      },
      {
        "@type": "WebApplication",
        "@id": `${siteConfig.url}/#software`,
        name: "DMPlay (DM Play Login Game & Web App)",
        applicationCategory: "GameApplication",
        operatingSystem: "Web Browser, Android, iOS, Windows, macOS",
        browserRequirements:
          "Modern HTML5 browser (Chrome, Safari, Edge, Firefox) — 0 MB APK required",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
      },
      {
        "@type": "Article",
        "@id": `${siteConfig.url}/#article`,
        headline: siteConfig.title,
        description: siteConfig.description,
        image: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        author: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
        datePublished: siteConfig.publishedDate,
        dateModified: siteConfig.lastUpdated,
        mainEntityOfPage: `${siteConfig.url}/#webpage`,
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "DMPlay Official Website",
            item: siteConfig.url,
          },
        ],
      },
      {
        "@type": "HowTo",
        "@id": `${siteConfig.url}/#howto`,
        name: "How to Register, Login, Play WinGo & Withdraw on DMPlay",
        description:
          "6-step verified visual guide to complete DM Play registration, login on dmplay20.com, play WinGo 30s/1m rounds, and withdraw via UPI in 3 to 5 minutes.",
        image: `${siteConfig.url}/step3-wingo.webp`,
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Complete DM Play Registration with Code 97569840601",
            text: "Open the DMPlay registration portal, enter your 10-digit mobile number, set a secure DM Play login password, and confirm invite code 97569840601.",
            url: `${siteConfig.url}/dm-play-register`,
            image: `${siteConfig.url}/step1-register.webp`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Sign In to DM Play Login Game Lobby",
            text: "Log in through the encrypted dmplay20.com gateway to browse WinGo, K3, 5D, Aviator, Slots, and Activity Center rewards.",
            url: `${siteConfig.url}/dm-play-login`,
            image: `${siteConfig.url}/step2-lobby.webp`,
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Apply WinGo 30s & 1-Min Chart Logic",
            text: "Choose WinGo 30sec, 1Min, 3Min, or 5Min draws and analyze the colour chart and number panel (0-9) before placing entries.",
            url: `${siteConfig.url}/wingo-prediction-trick`,
            image: `${siteConfig.url}/step3-wingo.webp`,
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Deposit Instantly via UPI-QR or Paytm",
            text: "Recharge starting from ₹100 via dynamic UPI-QR, PhonePe, Google Pay, Paytm, or USDT with zero processing fees.",
            url: `${siteConfig.url}/dm-play-invitation-code`,
            image: `${siteConfig.url}/step4-deposit.webp`,
          },
          {
            "@type": "HowToStep",
            position: 5,
            name: "Withdraw Winnings in 3–5 Minutes",
            text: "Select your linked Bank Card or UPI ID, enter ₹110 to ₹50,000, confirm your PIN, and receive funds in 3 to 5 minutes.",
            url: `${siteConfig.url}/dm-play-withdrawal`,
            image: `${siteConfig.url}/step5-withdraw.webp`,
          },
          {
            "@type": "HowToStep",
            position: 6,
            name: "Verify Completed Settlement Proof",
            text: "Check Withdrawal History to confirm completed status and unique Order ID WD20261113121622981104934c with 0% fee deduction.",
            url: `${siteConfig.url}/dm-play-withdrawal`,
            image: `${siteConfig.url}/step6-proof.webp`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/#faq-schema`,
        mainEntity: faqsData.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${faq.directAnswer} ${faq.detailedAnswer}`,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF7F4] text-[#1E2637]">
      {/* Page-Specific JSON-LD Graph */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* ------------------------------------------------------------------ */}
      {/* 1. TOP HEADER + QUICK INTERNAL NAVIGATION BAR                      */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-50 w-full border-b border-[#F0E5E0] bg-white/95 backdrop-blur-md shadow-[0_2px_12px_rgba(255,90,61,0.04)]">
        <div
          className="mx-auto flex w-full max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8"
          style={{ height: "56px" }}
        >
          {/* Left side: Official dmplay.webp brand logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 transition-opacity hover:opacity-95"
            aria-label="DMPlay Official Website Home"
          >
            <Image
              src="/dmplay.webp"
              alt="DMPlay Official Website Logo"
              width={152}
              height={56}
              style={{ width: "151.67px", height: "55.61px" }}
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop Quick Internal Links (Crawlable 1-Click Silo Navigation) */}
          <nav
            aria-label="Primary Guides"
            className="hidden lg:flex items-center gap-5 text-xs font-semibold text-[#5A6578]"
          >
            <Link href="/dm-play-login" className="hover:text-[#FF5A3D] transition-colors">
              DM Play Login
            </Link>
            <Link href="/dm-play-register" className="hover:text-[#FF5A3D] transition-colors">
              Registration
            </Link>
            <Link href="/wingo-prediction-trick" className="hover:text-[#FF5A3D] transition-colors">
              WinGo 30s Logic
            </Link>
            <Link href="/dm-play-withdrawal" className="hover:text-[#FF5A3D] transition-colors">
              3-Min Withdrawal
            </Link>
            <Link href="/dm-play-invitation-code" className="hover:text-[#FF5A3D] transition-colors">
              Invite Code
            </Link>
            <a href="#app-download" className="hover:text-[#FF5A3D] transition-colors">
              App Download
            </a>
          </nav>

          {/* Right side: Registration & Login Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={REGISTER_URL}
              target="_self"
              rel="noopener noreferrer nofollow sponsored"
              className="flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF7A5C] to-[#FF5A3D] px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white shadow-sm shadow-[#FF5A3D]/25 transition-all duration-200 hover:opacity-95 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#FF5A3D]"
            >
              Registration
            </a>
            <a
              href={LOGIN_URL}
              target="_self"
              rel="noopener noreferrer nofollow sponsored"
              className="flex items-center justify-center rounded-full border border-[#F0E5E0] bg-[#FFF9F7] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#1E2637] transition-all duration-200 hover:border-[#FF5A3D] hover:bg-white hover:text-[#FF5A3D] focus:outline-none focus:ring-2 focus:ring-[#FF5A3D]"
            >
              Login
            </a>
          </div>
        </div>

        {/* Mobile Quick-Access Internal Pill Strip */}
        <nav
          aria-label="Mobile Quick Guides"
          className="lg:hidden border-t border-[#F5ECE8] bg-[#FFFDFC] px-3 py-1.5 overflow-x-auto"
        >
          <div className="flex items-center gap-2 whitespace-nowrap text-[11px] font-semibold text-[#5A6578]">
            <Link
              href="/dm-play-login"
              className="rounded-full border border-[#F0E5E0] bg-white px-2.5 py-1 hover:border-[#FF5A3D] hover:text-[#FF5A3D]"
            >
              DM Play Login
            </Link>
            <Link
              href="/dm-play-register"
              className="rounded-full border border-[#F0E5E0] bg-white px-2.5 py-1 hover:border-[#FF5A3D] hover:text-[#FF5A3D]"
            >
              Registration
            </Link>
            <Link
              href="/wingo-prediction-trick"
              className="rounded-full border border-[#F0E5E0] bg-white px-2.5 py-1 hover:border-[#FF5A3D] hover:text-[#FF5A3D]"
            >
              WinGo 30s Trick
            </Link>
            <Link
              href="/dm-play-withdrawal"
              className="rounded-full border border-[#F0E5E0] bg-white px-2.5 py-1 hover:border-[#FF5A3D] hover:text-[#FF5A3D]"
            >
              3-Min Payout
            </Link>
            <Link
              href="/dm-play-invitation-code"
              className="rounded-full border border-[#F0E5E0] bg-white px-2.5 py-1 hover:border-[#FF5A3D] hover:text-[#FF5A3D]"
            >
              Invite Code
            </Link>
            <a
              href="#app-download"
              className="rounded-full border border-[#F0E5E0] bg-white px-2.5 py-1 hover:border-[#FF5A3D] hover:text-[#FF5A3D]"
            >
              App Download
            </a>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* ------------------------------------------------------------------ */}
        {/* 2. HERO SECTION (H1, Subtitle, AI Takeaways, Preview Card)         */}
        {/* ------------------------------------------------------------------ */}
        <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 bg-[#FFF7F4]">
          {/* Background warm radial accents */}
          <div
            className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#FF8C67]/15 blur-[120px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-1/2 right-0 -z-10 h-[400px] w-[500px] rounded-full bg-[#FEAA57]/15 blur-[120px]"
            aria-hidden="true"
          />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Heading, Copy, Actions, AI Summary */}
              <div className="text-center lg:col-span-7 lg:text-left">
                {/* Promotional badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3.5 py-1.5 text-xs font-bold text-[#FF5A3D] shadow-sm">
                  <span className="flex h-2 w-2 rounded-full bg-[#FF5A3D] animate-pulse" />
                  Verified DMPlay Website &bull; dmplay20.com Gateway
                </div>

                {/* Main H1 targeting DMPlay + DM Play Login Game + Register + App */}
                <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#1E2637] sm:text-4xl md:text-5xl lg:text-[3.15rem] lg:leading-[1.15]">
                  DMPlay Official{" "}
                  <span className="bg-gradient-to-r from-[#FF8C67] to-[#FF5A3D] bg-clip-text text-transparent">
                    DM Play Login
                  </span>{" "}
                  Game, Registration &amp; App Portal
                </h1>

                {/* Subtitle with Natural Target Keywords & Internal Silo Links */}
                <div className="mt-5 space-y-3 text-base text-[#5A6578] sm:text-lg sm:leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
                  <p>
                    Welcome to the verified <strong className="font-bold text-[#1E2637]">DMPlay website</strong> (<strong className="font-mono text-sm text-[#1E2637]">dmplaylogin5.com</strong>) — your fast, secure gateway to <strong className="font-semibold text-[#1E2637]">dmplay20.com</strong> for WinGo 30-sec &amp; 1-min colour prediction, K3, 5D, Slots, Poker, and Aviator.
                  </p>
                  <p>
                    Access instant{" "}
                    <Link
                      href="/dm-play-login"
                      className="font-semibold text-[#FF5A3D] underline underline-offset-4 hover:text-[#FF8C67]"
                    >
                      DM Play login &amp; password reset
                    </Link>
                    , complete 60-second{" "}
                    <Link
                      href="/dm-play-register"
                      className="font-semibold text-[#FF5A3D] underline underline-offset-4 hover:text-[#FF8C67]"
                    >
                      DM Play registration
                    </Link>{" "}
                    with code <strong className="font-mono text-[#1E2637]">97569840601</strong>, master{" "}
                    <Link
                      href="/wingo-prediction-trick"
                      className="font-semibold text-[#FF5A3D] underline underline-offset-4 hover:text-[#FF8C67]"
                    >
                      WinGo 30s logic &amp; number panel
                    </Link>
                    , and cash out via{" "}
                    <Link
                      href="/dm-play-withdrawal"
                      className="font-semibold text-[#FF5A3D] underline underline-offset-4 hover:text-[#FF8C67]"
                    >
                      3-minute UPI withdrawals
                    </Link>
                    .
                  </p>
                </div>

                {/* Direct Answer & AI Extraction / Top Summary Box */}
                <div className="mt-7 rounded-3xl border border-[#F0E5E0] bg-white/95 backdrop-blur-sm p-5 sm:p-6 shadow-[0_4px_20px_rgba(255,140,103,0.06)] text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2E8E4] pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#FF5A3D]" />
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF5A3D]">
                        Quick Access &amp; Verified Gateway Summary
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#A48C82]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Updated: December 2026 | Verified Active</span>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-2.5 text-xs sm:text-sm text-[#5A6578] leading-relaxed">
                    <p>
                      <strong className="text-[#1E2637] font-bold">Direct Login &amp; Register Path:</strong> Searching for <code className="font-mono text-xs bg-[#FFF9F7] px-1.5 py-0.5 rounded border border-[#F0E5E0]">https www dmplay20 com /#/ login</code> or <strong className="text-[#1E2637]">dm play login app</strong>? Tap <strong>Login</strong> or <strong>Register</strong> below to open the authentic 256-bit TLS portal with invite code <strong className="font-mono text-[#FF5A3D]">97569840601</strong> pre-applied.
                    </p>
                    <p>
                      <strong className="text-[#1E2637] font-bold">Zero-APK App Experience:</strong> DMPlay runs at 60 FPS inside Chrome &amp; Safari or installs as a lightweight Home Screen Web App — zero risky APK downloads, ₹100 minimum recharge, and ₹110 minimum 3-minute UPI payout.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF2EE] px-3 py-1 font-semibold text-[#FF5A3D]">
                        <Target className="h-3 w-3" /> Instant Web &amp; PWA App
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF8F1] px-3 py-1 font-semibold text-[#18B660]">
                        3–5 Min UPI Payout
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF5FE] px-3 py-1 font-semibold text-[#54B0FD]">
                        Code: 97569840601
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                  <a
                    href={REGISTER_URL}
                    target="_self"
                    rel="noopener noreferrer nofollow sponsored"
                    className="w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF7A5C] to-[#FF5A3D] px-7 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#FF5A3D]/25 transition-all duration-200 hover:opacity-95 hover:shadow-xl hover:shadow-[#FF5A3D]/35 focus:outline-none focus:ring-2 focus:ring-[#FF5A3D]"
                  >
                    <span>DM Play Register (Bonus)</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={LOGIN_URL}
                    target="_self"
                    rel="noopener noreferrer nofollow sponsored"
                    className="w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 rounded-2xl border border-[#F0E5E0] bg-white px-7 text-sm sm:text-base font-bold text-[#1E2637] shadow-sm transition-all duration-200 hover:border-[#FF5A3D] hover:text-[#FF5A3D] hover:bg-[#FFF9F7] focus:outline-none focus:ring-2 focus:ring-[#FF5A3D]"
                  >
                    <span>DM Play Login Game</span>
                  </a>
                </div>

                {/* Key Trust Indicators */}
                <div className="mt-6 pt-5 border-t border-[#F0E5E0]">
                  <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left text-xs sm:text-sm font-semibold text-[#1E2637]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#18B660] shrink-0" />
                      <span>60-Sec Registration</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#18B660] shrink-0" />
                      <span>Android &amp; iOS Web App</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#18B660] shrink-0" />
                      <span>256-Bit SSL Gateway</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Column: Platform Preview & Showcase Card */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-md rounded-3xl border border-[#F0E5E0] bg-white/95 backdrop-blur-sm p-5 sm:p-6 shadow-[0_12px_36px_rgba(255,140,103,0.1)]">
                  {/* Card Header Bar */}
                  <div className="flex items-center justify-between border-b border-[#F2E8E4] pb-3.5">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-[#FB5B5B]" />
                      <div className="h-3 w-3 rounded-full bg-[#FEAA57]" />
                      <div className="h-3 w-3 rounded-full bg-[#18B660]" />
                      <span className="ml-2 text-xs font-mono font-medium text-[#A48C82]">
                        dmplaylogin5.com
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full bg-[#EBF8F1] px-2.5 py-0.5 text-[11px] font-bold text-[#18B660]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#18B660] animate-ping" />
                      Live Verified
                    </div>
                  </div>

                  {/* Official DmPlay India Platform Banner */}
                  <div className="my-4 overflow-hidden rounded-2xl border border-[#F0E5E0] shadow-xs bg-[#FFF7F4]">
                    <Image
                      src="/dmplay-most-popular-game-site-india.webp"
                      alt="DmPlay Most Popular Game Site India - Stable, Safe and Fast"
                      title="DmPlay Gaming Platform India"
                      width={1200}
                      height={630}
                      style={{ width: "100%", height: "auto" }}
                      className="rounded-2xl object-cover hover:scale-[1.02] transition-transform duration-300"
                      priority
                    />
                  </div>

                  {/* Dual 3D Hero Phone Mockup Showcase */}
                  <div className="relative my-5 flex items-center justify-center min-h-[260px] py-2">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FF8C67]/15 via-[#FF5A3D]/10 to-[#FEAA57]/15 rounded-3xl blur-2xl -z-10" />

                    {/* Phone 1: WinGo 30s Live Gameplay */}
                    <div className="hero-phone relative z-10 -mr-5 sm:-mr-7 transform -rotate-6 transition-all duration-300 hover:rotate-0 hover:z-30 hover:scale-105 shadow-xl">
                      <img
                        src="/step3-wingo.webp"
                        alt="DM Play WinGo 30 Sec Prediction Live Game"
                        width={114}
                        height={247}
                        fetchPriority="high"
                        className="w-full h-auto rounded-[18px]"
                      />
                    </div>

                    {/* Phone 2: Verified ₹5,000 Withdrawal Proof */}
                    <div className="hero-phone relative z-20 transform rotate-6 transition-all duration-300 hover:rotate-0 hover:z-30 hover:scale-105 shadow-xl">
                      <img
                        src="/step6-proof.webp"
                        alt="DM Play Verified Completed ₹5000 Payout Proof"
                        width={114}
                        height={247}
                        fetchPriority="high"
                        className="w-full h-auto rounded-[18px]"
                      />
                    </div>
                  </div>

                  {/* Clean Performance Metrics */}
                  <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                    <div className="rounded-xl border border-[#F2E8E4] bg-[#FFFDFC] p-2">
                      <span className="block text-xs font-extrabold text-[#18B660]">30s–5M</span>
                      <span className="text-[10px] text-[#5A6578]">WinGo Rooms</span>
                    </div>
                    <div className="rounded-xl border border-[#F2E8E4] bg-[#FFFDFC] p-2">
                      <span className="block text-xs font-extrabold text-[#54B0FD]">0 MB</span>
                      <span className="text-[10px] text-[#5A6578]">Web App</span>
                    </div>
                    <div className="rounded-xl border border-[#F2E8E4] bg-[#FFFDFC] p-2">
                      <span className="block text-xs font-extrabold text-[#FF5A3D]">₹110+</span>
                      <span className="text-[10px] text-[#5A6578]">UPI Payout</span>
                    </div>
                  </div>

                  {/* Bottom Quick Callout */}
                  <div className="mt-4 rounded-2xl border border-[#FFE7DF] bg-gradient-to-r from-[#FFF5F1] to-[#FFEBE4] p-3.5 text-center">
                    <p className="text-xs font-semibold text-[#1E2637]">
                      Invitation Code:{" "}
                      <span className="font-mono font-extrabold text-[#FF5A3D]">
                        {siteConfig.invitationCode}
                      </span>
                    </p>
                    <div className="mt-2.5">
                      <a
                        href={REGISTER_URL}
                        target="_self"
                        rel="noopener noreferrer nofollow sponsored"
                        className="block w-full rounded-xl bg-gradient-to-r from-[#FF7A5C] to-[#FF5A3D] py-2.5 text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-95"
                      >
                        Quick Join via Invitation
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* 3. WHY CHOOSE DM PLAY? (Compact 4 Cards & Ultra-Soft Design)       */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="why-choose"
          className="border-y border-[#F0E5E0] bg-gradient-to-b from-white via-[#FFFDFC] to-white py-12 sm:py-16"
          aria-label="Why Choose DMPlay"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3.5 py-1 text-xs font-bold text-[#FF5A3D]">
                <Sparkles className="h-3.5 w-3.5" />
                Why Choose DMPlay?
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1E2637]">
                India&apos;s Trusted DMPlay Website &amp; Colour Prediction Hub
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A6578]">
                Built for speed, transparency, and mobile convenience — combining instant browser &amp; app sign-in, live WinGo 30s/1m charts, and automated 3-to-5 minute UPI payouts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              <div className="group relative flex flex-col justify-between rounded-2xl border border-[#F0E5E0] bg-gradient-to-b from-white to-[#FFFDFC] p-4 sm:p-5 transition-all duration-300 hover:bg-white hover:border-[#FFB8A5] hover:shadow-[0_8px_24px_rgba(255,140,103,0.12)] hover:-translate-y-1 shadow-[0_2px_12px_rgba(30,38,55,0.03)]">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF2EE] text-[#FF5A3D] shadow-sm">
                      <Award className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF5A3D] bg-[#FFF5F2] px-2.5 py-0.5 rounded-full border border-[#FFE7DF]">
                      Verified Hub
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#1E2637] group-hover:text-[#FF5A3D]">
                    #1 Colour Trading Website
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#5A6578]">
                    Recognized across India for cryptographic RNG fairness, live WinGo 30-sec &amp; 1-min draws, and authenticated dmplay20.com gateway routing.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F2E8E4]">
                  <Link
                    href="/wingo-prediction-trick"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18B660] hover:underline"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    Explore WinGo Logic &rarr;
                  </Link>
                </div>
              </div>

              <div className="group relative flex flex-col justify-between rounded-2xl border border-[#F0E5E0] bg-gradient-to-b from-white to-[#FFFDFC] p-4 sm:p-5 transition-all duration-300 hover:bg-white hover:border-[#54B0FD]/60 hover:shadow-[0_8px_24px_rgba(84,176,253,0.12)] hover:-translate-y-1 shadow-[0_2px_12px_rgba(30,38,55,0.03)]">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF5FE] text-[#54B0FD] shadow-sm">
                      <Smartphone className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#54B0FD] bg-[#F4F9FF] px-2.5 py-0.5 rounded-full border border-[#DEEAF8]">
                      Web &amp; PWA App
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#1E2637] group-hover:text-[#54B0FD]">
                    Zero-APK Login App Access
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#5A6578]">
                    Add the DMPlay login app shortcut directly to your Android or iPhone home screen in 10 seconds — clean UI, zero storage bloat, and zero APK malware risk.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F2E8E4]">
                  <Link
                    href="/dm-play-login"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#54B0FD] hover:underline"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    Login &amp; App Setup &rarr;
                  </Link>
                </div>
              </div>

              <div className="group relative flex flex-col justify-between rounded-2xl border border-[#F0E5E0] bg-gradient-to-b from-white to-[#FFFDFC] p-4 sm:p-5 transition-all duration-300 hover:bg-white hover:border-[#FEAA57]/60 hover:shadow-[0_8px_24px_rgba(254,170,87,0.12)] hover:-translate-y-1 shadow-[0_2px_12px_rgba(30,38,55,0.03)]">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF6EB] text-[#FEAA57] shadow-sm">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FEAA57] bg-[#FFFBF5] px-2.5 py-0.5 rounded-full border border-[#FDE5CC]">
                      Code 97569840601
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#1E2637] group-hover:text-[#FEAA57]">
                    Welcome Bonus &amp; Gift Codes
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#5A6578]">
                    Complete DM Play registration with official invite code 97569840601 to activate first deposit bonuses, daily check-ins, and Telegram gift drops.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F2E8E4]">
                  <Link
                    href="/dm-play-invitation-code"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E08A2E] hover:underline"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    Claim Invite Perks &rarr;
                  </Link>
                </div>
              </div>

              <div className="group relative flex flex-col justify-between rounded-2xl border border-[#F0E5E0] bg-gradient-to-b from-white to-[#FFFDFC] p-4 sm:p-5 transition-all duration-300 hover:bg-white hover:border-[#18B660]/60 hover:shadow-[0_8px_24px_rgba(24,182,96,0.12)] hover:-translate-y-1 shadow-[0_2px_12px_rgba(30,38,55,0.03)]">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF8F0] text-[#18B660] shadow-sm">
                      <Clock className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#18B660] bg-[#F2FBF6] px-2.5 py-0.5 rounded-full border border-[#CEEEDC]">
                      3–5 Mins
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#1E2637] group-hover:text-[#18B660]">
                    Fast UPI &amp; Bank Withdrawal
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#5A6578]">
                    Cash out from ₹110 directly to your Bank Account, PhonePe, Google Pay, or Paytm in 3 to 5 minutes with 0% platform deduction.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F2E8E4]">
                  <Link
                    href="/dm-play-withdrawal"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18B660] hover:underline"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    See ₹5,000 Proof &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* 4. HOW IT WORKS (6-Step Visual Player Guide & Screenshots)         */}
        {/* ------------------------------------------------------------------ */}
        <section id="how-it-works" className="relative py-16 sm:py-24 bg-[#FFF7F4]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3.5 py-1 text-xs font-bold text-[#FF5A3D]">
                <Sparkles className="h-3.5 w-3.5" />
                Step-by-Step Official Visual Walkthrough
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1E2637]">
                How DMPlay Works: 6-Step Login, Game &amp; Payout Guide
              </h2>
              <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-[#5A6578] font-normal">
                Follow real mobile screenshots from phone registration and DM Play login game lobby entry to WinGo 30s colour prediction, UPI deposit, and verified ₹5,000 bank withdrawal.
              </p>
            </div>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {stepsData.map((item, index) => (
                <div
                  key={index}
                  className="group relative flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 rounded-3xl border border-[#F0E5E0] bg-gradient-to-b from-white to-[#FFFDFC] p-5 sm:p-6 shadow-[0_2px_14px_rgba(30,38,55,0.03)] transition-all duration-300 hover:border-[#FFB8A5] hover:shadow-[0_10px_28px_rgba(255,140,103,0.12)] hover:-translate-y-0.5"
                >
                  <div className="flex flex-col items-center shrink-0">
                    <div className="hero-phone relative shrink-0">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={114}
                        height={247}
                        className="w-full h-auto rounded-[18px]"
                        loading="lazy"
                      />
                    </div>
                    <span className="mt-2.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#A48C82]">
                      Live Screen
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between h-full w-full text-left">
                    <div>
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-mono text-xs font-black uppercase tracking-wider text-[#FF5A3D] bg-[#FFF2EE] px-2.5 py-0.5 rounded-full border border-[#FFE7DF]">
                          {item.stepNum}
                        </span>
                        <span className="text-[11px] font-semibold text-[#18B660] bg-[#EAF8F0] px-2.5 py-0.5 rounded-full border border-[#CEEEDC]">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-base sm:text-lg font-bold text-[#1E2637] transition-colors group-hover:text-[#FF5A3D]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs text-[#5A6578] leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-3.5 space-y-2 rounded-2xl bg-[#FFF9F7] p-3.5 border border-[#F6E9E4]">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A3D]">
                          Step-by-Step Guidelines:
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#1E2637]">
                          {item.guidelines.map((guide, gIdx) => (
                            <li key={gIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#18B660] shrink-0 mt-0.5" />
                              <span className="text-[12px] leading-tight text-[#5A6578]">
                                {guide}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F2E8E4] flex items-center justify-between gap-2 flex-wrap">
                      <a
                        href={item.href}
                        target={item.href === TELEGRAM_URL ? "_blank" : "_self"}
                        rel={
                          item.href === TELEGRAM_URL
                            ? "noopener noreferrer nofollow"
                            : "noopener noreferrer nofollow sponsored"
                        }
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FF5A3D] transition-colors hover:text-[#FF8C67]"
                      >
                        <span>{item.actionText}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                      <Link
                        href={item.guideHref}
                        className="text-[11px] font-semibold text-[#18B660] hover:underline flex items-center gap-1"
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        <span>{item.guideLabel}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ------------------------------------------------------------------ */}
            {/* NEW SECTION: DMPLAY APP DOWNLOAD & DMPLAY20.COM/#/LOGIN GATEWAY    */}
            {/* ------------------------------------------------------------------ */}
            <div
              id="app-download"
              className="mt-16 sm:mt-20 rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-10 shadow-[0_4px_20px_rgba(30,38,55,0.04)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3 py-1 text-xs font-bold text-[#FF5A3D]">
                    <Download className="h-3.5 w-3.5" />
                    DMPlay App Download &amp; Verified Gateway
                  </div>
                  <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E2637]">
                    DMPlay App Download (Android &amp; iOS) &amp; Official dmplay20.com Login Link
                  </h2>
                </div>
                <Link
                  href="/dm-play-login"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#F0E5E0] bg-[#FFF9F7] px-4 py-2 text-xs font-bold text-[#1E2637] hover:border-[#FF5A3D] hover:text-[#FF5A3D] transition-colors"
                >
                  <Lock className="h-3.5 w-3.5 text-[#FF5A3D]" />
                  <span>Full Login &amp; Password Guide &rarr;</span>
                </Link>
              </div>

              <p className="text-sm sm:text-base text-[#5A6578] leading-relaxed mb-6">
                Players searching for <strong className="text-[#1E2637]">dmplay app download</strong>, <strong className="text-[#1E2637]">dm play login app</strong>, or typing <code className="font-mono text-xs bg-[#FFF9F7] px-1.5 py-0.5 rounded border border-[#F0E5E0]">https www dmplay20 com /#/ login</code> often run into fake APK download sites or expired mirror domains. DMPlay solves both problems with an encrypted cloud Web App (PWA) that installs safely from your browser in 15 seconds:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4.5">
                  <h3 className="text-sm font-bold text-[#1E2637] mb-2 flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-[#FF5A3D]" />
                    Android App Shortcut (Chrome)
                  </h3>
                  <ol className="list-decimal pl-4 space-y-1.5 text-xs text-[#5A6578] leading-relaxed">
                    <li>Open <code className="font-mono text-[#1E2637]">dmplaylogin5.com</code> in Google Chrome.</li>
                    <li>Tap the top-right <strong>3-dot menu (&vellip;)</strong> and select <strong>Add to Home screen</strong>.</li>
                    <li>Tap <strong>Install / Add</strong> — your 1-tap <strong>DM Play login app</strong> icon is ready.</li>
                  </ol>
                </div>

                <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4.5">
                  <h3 className="text-sm font-bold text-[#1E2637] mb-2 flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-[#54B0FD]" />
                    iPhone / iOS App Setup (Safari)
                  </h3>
                  <ol className="list-decimal pl-4 space-y-1.5 text-xs text-[#5A6578] leading-relaxed">
                    <li>Open <code className="font-mono text-[#1E2637]">dmplaylogin5.com</code> in Apple Safari.</li>
                    <li>Tap the bottom <strong>Share</strong> icon and choose <strong>Add to Home Screen</strong>.</li>
                    <li>Launch full-screen 60 FPS gameplay without App Store delays.</li>
                  </ol>
                </div>

                <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4.5">
                  <h3 className="text-sm font-bold text-[#1E2637] mb-2 flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#18B660]" />
                    dmplay20.com/#/login Routing
                  </h3>
                  <ul className="list-disc pl-4 space-y-1.5 text-xs text-[#5A6578] leading-relaxed">
                    <li>All Login &amp; Register buttons route over 256-bit TLS directly to <strong className="text-[#1E2637]">www.dmplay20.com</strong>.</li>
                    <li>Switch effortlessly between <strong>dm play login register</strong> tabs on one screen.</li>
                    <li>Pre-fills verified code <strong className="font-mono text-[#FF5A3D]">97569840601</strong> for new signups.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Structured Comparison Table */}
            <div id="specs" className="mt-16 sm:mt-20">
              <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3 py-1 text-xs font-bold text-[#FF5A3D]">
                    <TableIcon className="h-3.5 w-3.5" />
                    Structured Performance Comparison
                  </div>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E2637]">
                    DMPlay Game Modes &amp; Technical Latency Matrix
                  </h2>
                </div>
                <p className="text-xs text-[#A48C82] max-w-sm">
                  Tested across Indian Jio/Airtel 4G/5G mobile networks and broadband. Updated December 2026.
                </p>
              </div>

              <div className="overflow-x-auto rounded-3xl border border-[#F0E5E0] bg-white shadow-[0_4px_20px_rgba(30,38,55,0.04)]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#F0E5E0] bg-[#FFF4F0] text-xs font-bold text-[#1E2637] uppercase tracking-wider">
                      <th scope="col" className="p-4 sm:p-5">Game Title</th>
                      <th scope="col" className="p-4 sm:p-5">Category</th>
                      <th scope="col" className="p-4 sm:p-5">Benchmark Latency</th>
                      <th scope="col" className="p-4 sm:p-5">Device Compatibility</th>
                      <th scope="col" className="p-4 sm:p-5">Primary Use Case</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E8E4] text-[#5A6578]">
                    {gamesComparisonData.map((game, i) => (
                      <tr key={i} className="hover:bg-[#FFF9F7] transition-colors">
                        <td className="p-4 sm:p-5 font-bold text-[#1E2637]">{game.title}</td>
                        <td className="p-4 sm:p-5 text-xs sm:text-sm font-medium">{game.category}</td>
                        <td className="p-4 sm:p-5 text-xs font-semibold text-[#18B660]">{game.latency}</td>
                        <td className="p-4 sm:p-5 text-xs">{game.devices}</td>
                        <td className="p-4 sm:p-5 text-xs text-[#1E2637] font-medium">{game.useCase}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* 5. COMPREHENSIVE PLAYER GUIDE & SEO EDITORIAL ARTICLE (id="guide") */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="guide"
          className="py-16 sm:py-24 bg-[#FFF7F4] border-t border-[#F0E5E0]"
          aria-label="Player Guide and Editorial"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <article className="rounded-3xl border border-[#F0E5E0] bg-white p-7 sm:p-12 shadow-[0_4px_20px_rgba(30,38,55,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2E8E4] pb-5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3.5 py-1 text-xs font-bold text-[#FF5A3D]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Verified DMPlay Editorial &amp; Strategy Desk
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#A48C82]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Updated: December 2026 | Verified by DMPlay Desk</span>
                </div>
              </div>

              <h2 className="mt-6 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1E2637] tracking-tight leading-tight">
                DMPlay Website, DM Play Login Game &amp; WinGo Colour Prediction Guide (2026)
              </h2>

              <div className="mt-6 rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF5A3D] mb-2.5">
                  Quick Jump Table of Contents
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <a href="#guide-login" className="rounded-lg border border-[#F0E5E0] bg-white px-3 py-1 font-semibold text-[#1E2637] hover:border-[#FF5A3D] hover:text-[#FF5A3D] transition-colors">
                    1. Safe DM Play Login &amp; Password
                  </a>
                  <a href="#guide-colour-trading" className="rounded-lg border border-[#F0E5E0] bg-white px-3 py-1 font-semibold text-[#1E2637] hover:border-[#FF5A3D] hover:text-[#FF5A3D] transition-colors">
                    2. Best Colour Trading Website
                  </a>
                  <a href="#guide-modes" className="rounded-lg border border-[#F0E5E0] bg-white px-3 py-1 font-semibold text-[#1E2637] hover:border-[#FF5A3D] hover:text-[#FF5A3D] transition-colors">
                    3. WinGo 30s Logic &amp; Number Panel
                  </a>
                  <a href="#guide-bonus" className="rounded-lg border border-[#F0E5E0] bg-white px-3 py-1 font-semibold text-[#1E2637] hover:border-[#FF5A3D] hover:text-[#FF5A3D] transition-colors">
                    4. Invite Code &amp; Deposit Bonus
                  </a>
                  <a href="#guide-withdrawals" className="rounded-lg border border-[#F0E5E0] bg-white px-3 py-1 font-semibold text-[#1E2637] hover:border-[#FF5A3D] hover:text-[#FF5A3D] transition-colors">
                    5. 3–5 Minute UPI Withdrawals
                  </a>
                  <a href="#guide-troubleshooting" className="rounded-lg border border-[#F0E5E0] bg-white px-3 py-1 font-semibold text-[#1E2637] hover:border-[#FF5A3D] hover:text-[#FF5A3D] transition-colors">
                    6. Error Fixes &amp; Customer Care
                  </a>
                </div>
              </div>

              <div className="mt-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#5A6578] font-normal">
                <p>
                  <strong className="font-bold text-[#1E2637]">DMPlay</strong> (<strong className="font-mono text-[#FF5A3D]">dmplaylogin5.com</strong>) connects Indian players directly to the official <strong className="font-semibold text-[#1E2637]">dmplay20.com</strong> portal. You can register with a 10-digit mobile number in under a minute, play WinGo (30sec to 5Min), Aviator, Chicken Road 2, K3, and Slots in your browser, and withdraw from ₹110 via UPI or Bank Card.
                </p>

                {/* Section 1 */}
                <div id="guide-login" className="space-y-4 pt-4 border-t border-[#F2E8E4]">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1E2637] flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF2EE] text-xs font-bold text-[#FF5A3D]">01</span>
                    How to Open DM Play Login (dmplay20.com) Safely
                  </h3>
                  <p>
                    Typing <strong className="text-[#1E2637]">dm play login</strong> or <code className="font-mono text-xs bg-[#FFF9F7] px-1.5 py-0.5 rounded border border-[#F0E5E0]">https www dmplay20 com /#/ login</code> into Google often brings up copycat sites or broken links. Follow three quick habits before entering your password:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A6578]">
                    <li>
                      <strong className="text-[#1E2637]">Verify HTTPS Domain:</strong> Enter via{" "}
                      <strong className="font-mono text-[#1E2637]">dmplaylogin5.com</strong> or our dedicated{" "}
                      <Link href="/dm-play-login" className="text-[#FF5A3D] font-semibold underline">
                        DM Play Login &amp; Password Guide
                      </Link>{" "}
                      to reach the authentic <code className="font-mono text-xs">www.dmplay20.com</code> login/register screen.
                    </li>
                    <li>
                      <strong className="text-[#1E2637]">New vs Returning Users:</strong> Use the{" "}
                      <Link href="/dm-play-register" className="text-[#FF5A3D] font-semibold underline">
                        DM Play Registration Guide
                      </Link>{" "}
                      if your 10-digit mobile number isn&apos;t registered yet, or tap &ldquo;I have an account Login&rdquo; on the{" "}
                      <strong className="text-[#1E2637]">dm play login register</strong> screen.
                    </li>
                    <li>
                      <strong className="text-[#1E2637]">Password Recovery:</strong> If you mistype your{" "}
                      <strong className="text-[#1E2637]">dm play login password</strong>, use the SMS OTP reset flow rather than making 5 failed attempts in a row.
                    </li>
                  </ul>

                  <div className="mt-4 rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4 sm:p-5">
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                      <div className="flex flex-col items-center">
                        <div className="hero-phone relative shadow-md">
                          <img
                            src="/step1-register.webp"
                            alt="DM Play Registration Screen with Invite Code 97569840601"
                            width={114}
                            height={247}
                            className="w-full h-auto rounded-[18px]"
                            loading="lazy"
                          />
                        </div>
                        <span className="mt-2 text-[11px] font-semibold text-[#1E2637]">1. Registration Screen</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="hero-phone relative shadow-md">
                          <img
                            src="/step2-lobby.webp"
                            alt="DM Play Login Game Lobby Dashboard"
                            width={114}
                            height={247}
                            className="w-full h-auto rounded-[18px]"
                            loading="lazy"
                          />
                        </div>
                        <span className="mt-2 text-[11px] font-semibold text-[#1E2637]">2. Official Game Lobby</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2 */}
                <div id="guide-colour-trading" className="space-y-4 pt-4 border-t border-[#F2E8E4]">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1E2637] flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF2EE] text-xs font-bold text-[#FF5A3D]">02</span>
                    Why Players Rate DMPlay Among India&apos;s Best Colour Trading Websites
                  </h3>
                  <p>
                    Unlike heavy native apps that lag on mid-range phones, the <strong className="text-[#1E2637]">DMPlay website</strong> streams real-time countdown timers and historical parity charts over lightweight WebSockets:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4">
                      <h4 className="text-sm font-bold text-green-700">1. Multi-Speed WinGo Intervals</h4>
                      <p className="mt-1 text-xs text-[#5A6578] leading-relaxed">
                        Switch seamlessly between <strong>WinGo 30 sec prediction</strong>, 1-minute, 3-minute, and 5-minute draw rooms.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4">
                      <h4 className="text-sm font-bold text-blue-700">2. Full 100-Round Trend History</h4>
                      <p className="mt-1 text-xs text-[#5A6578] leading-relaxed">
                        Inspect live colour streaks, Big/Small parity distribution, and exact WinGo number panel frequency inside one view.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4">
                      <h4 className="text-sm font-bold text-amber-700">3. Server-Verified RNG Draws</h4>
                      <p className="mt-1 text-xs text-[#5A6578] leading-relaxed">
                        Automated cryptographic period IDs ensure transparent draw reveals at the end of every countdown cycle.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4">
                      <h4 className="text-sm font-bold text-purple-700">4. Clear Fixed Multipliers</h4>
                      <p className="mt-1 text-xs text-[#5A6578] leading-relaxed">
                        2x on Green/Red &amp; Big/Small, 4.5x on Violet (0 or 5), and 9x on exact single-digit predictions (0–9).
                      </p>
                    </div>
                  </div>
                </div>

                {/* Section 3 */}
                <div id="guide-modes" className="space-y-4 pt-4 border-t border-[#F2E8E4]">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1E2637] flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF2EE] text-xs font-bold text-[#FF5A3D]">03</span>
                    WinGo 30s Prediction, WinGo Logic &amp; Number Panel Multipliers
                  </h3>
                  <p>
                    Before placing entries, understand the exact payout structure on the <strong className="text-[#1E2637]">WinGo number panel</strong> (for deep chart patterns, read our full{" "}
                    <Link href="/wingo-prediction-trick" className="text-[#FF5A3D] font-semibold underline">
                      WinGo 30s &amp; 1-Minute Prediction Logic Guide
                    </Link>
                    ):
                  </p>

                  <div className="overflow-x-auto rounded-2xl border border-[#F0E5E0] bg-white">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="bg-[#FFF4F0] border-b border-[#F0E5E0] font-bold text-[#1E2637]">
                          <th className="p-3.5">Selection</th>
                          <th className="p-3.5">Winning Number Panel</th>
                          <th className="p-3.5">Payout Multiplier</th>
                          <th className="p-3.5">WinGo Logic Note</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F2E8E4] text-[#5A6578]">
                        <tr className="hover:bg-[#FFF9F7]">
                          <td className="p-3.5 font-bold text-[#18B660]">Green</td>
                          <td className="p-3.5">1, 3, 7, 9 (and 5 with Violet)</td>
                          <td className="p-3.5 font-semibold text-[#18B660]">2x (1.5x on 5)</td>
                          <td className="p-3.5">Primary odd-colour parity</td>
                        </tr>
                        <tr className="hover:bg-[#FFF9F7]">
                          <td className="p-3.5 font-bold text-[#FB5B5B]">Red</td>
                          <td className="p-3.5">2, 4, 6, 8 (and 0 with Violet)</td>
                          <td className="p-3.5 font-semibold text-[#FB5B5B]">2x (1.5x on 0)</td>
                          <td className="p-3.5">Primary even-colour parity</td>
                        </tr>
                        <tr className="hover:bg-[#FFF9F7]">
                          <td className="p-3.5 font-bold text-[#B659FE]">Violet</td>
                          <td className="p-3.5">0 or 5</td>
                          <td className="p-3.5 font-semibold text-[#B659FE]">4.5x Payout</td>
                          <td className="p-3.5">Dual-colour hedge trigger</td>
                        </tr>
                        <tr className="hover:bg-[#FFF9F7]">
                          <td className="p-3.5 font-bold text-[#1E2637]">Exact Digit (0–9)</td>
                          <td className="p-3.5">Exact drawn ball on number panel</td>
                          <td className="p-3.5 font-semibold text-[#FF5A3D]">9x Payout</td>
                          <td className="p-3.5">High variance — small stake only</td>
                        </tr>
                        <tr className="hover:bg-[#FFF9F7]">
                          <td className="p-3.5 font-bold text-[#54B0FD]">Big / Small</td>
                          <td className="p-3.5">Big (5–9) | Small (0–4)</td>
                          <td className="p-3.5 font-semibold text-[#54B0FD]">2x Payout</td>
                          <td className="p-3.5">Clean 50/50 parity bucket</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-[#5A6578] bg-[#FFF9F7] p-3.5 rounded-xl border border-[#F0E5E0]">
                    <strong className="text-[#1E2637]">Beginner Tip:</strong> Do not confuse payout odds (<strong>2x, 4.5x, 9x</strong>) with the green <strong>X1, X5, X10, X20, X50</strong> buttons below the balls — those buttons multiply your <em>bet stake</em> (for example, ₹10 &times; X5 places a ₹50 entry).
                  </p>
                </div>

                {/* Section 4 */}
                <div id="guide-bonus" className="space-y-4 pt-4 border-t border-[#F2E8E4]">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1E2637] flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF2EE] text-xs font-bold text-[#FF5A3D]">04</span>
                    Invite Code ({siteConfig.invitationCode}), Activity Tab &amp; Get ₹500 Rewards
                  </h3>
                  <p>
                    Registering with code <strong className="font-mono text-[#FF5A3D]">{siteConfig.invitationCode}</strong> during{" "}
                    <Link href="/dm-play-register" className="text-[#FF5A3D] font-semibold underline">
                      DM Play registration
                    </Link>{" "}
                    links your account to welcome deposit perks (from ₹100), daily gift code redemptions inside the <strong>Activity</strong> tab, spin milestones in the <strong>Get ₹500</strong> tab, and referral rewards in <strong>Promotion</strong>. Read full steps in our{" "}
                    <Link href="/dm-play-invitation-code" className="text-[#FF5A3D] font-semibold underline">
                      DM Play Invitation Code &amp; Gift Code Guide
                    </Link>
                    .
                  </p>
                </div>

                {/* Section 5 */}
                <div id="guide-withdrawals" className="space-y-4 pt-4 border-t border-[#F2E8E4]">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1E2637] flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF2EE] text-xs font-bold text-[#FF5A3D]">05</span>
                    Typical 3–5 Minute Withdrawals (Bank Card, UPI, ARPay &amp; USDT)
                  </h3>
                  <p>
                    Open <strong>Wallet &gt; Withdraw</strong>, bind your Bank Card (Account Number + 11-character IFSC) or UPI ID, and pick an amount from <strong>₹110 to ₹20,000</strong>. Complete 1x deposit turnover first (for example, if you deposit ₹200, place ₹200 in total game entries before withdrawing). Most payouts arrive in 3 to 5 minutes with ₹0 platform fee — see real ₹5,000 order proof in our{" "}
                    <Link href="/dm-play-withdrawal" className="text-[#FF5A3D] font-semibold underline">
                      DM Play 3-Minute Withdrawal Guide
                    </Link>
                    .
                  </p>
                </div>

                {/* Section 6 */}
                <div id="guide-troubleshooting" className="space-y-4 pt-4 border-t border-[#F2E8E4]">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1E2637] flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF2EE] text-xs font-bold text-[#FF5A3D]">06</span>
                    Quick Troubleshooting &amp; 24/7 Customer Care
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4">
                      <h4 className="font-bold text-[#1E2637] mb-1">Login Link Timeout or Blank Page?</h4>
                      <p className="text-[#5A6578] leading-relaxed">
                        Switch from Wi-Fi to 4G/5G mobile data, clear Chrome cache, and open via{" "}
                        <Link href="/dm-play-login" className="text-[#FF5A3D] underline font-semibold">
                          dmplaylogin5.com/dm-play-login
                        </Link>
                        .
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4">
                      <h4 className="font-bold text-[#1E2637] mb-1">Withdrawal Pending Over 15 Mins?</h4>
                      <p className="text-[#5A6578] leading-relaxed">
                        Verify IFSC &amp; beneficiary name accuracy or share your Order ID on the{" "}
                        <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer nofollow" className="text-[#54B0FD] underline font-semibold">
                          Official Telegram Desk
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>

                {/* Responsible Gaming Notice */}
                <div className="space-y-3 pt-4 border-t border-[#F2E8E4]">
                  <div className="rounded-2xl border border-[#F0E5E0] bg-[#FFF9F7] p-4 text-xs text-[#5A6578] leading-relaxed space-y-2">
                    <p>
                      <strong className="text-[#1E2637] font-bold">18+ Responsible Gaming Advisory:</strong> Online prediction games involve financial probability and risk of loss. Play strictly for entertainment with discretionary funds, never borrow money, and comply with your state laws.
                    </p>
                    <div className="pt-2 border-t border-[#F0E5E0] flex flex-wrap items-center gap-3 font-semibold text-[#1E2637]">
                      <span>Governance &amp; Policies:</span>
                      <Link href="/about" className="text-[#FF5A3D] underline underline-offset-2 hover:text-[#FF8C67]">About DMPlay &rarr;</Link>
                      <Link href="/responsible-gaming" className="text-[#FF5A3D] underline underline-offset-2 hover:text-[#FF8C67]">18+ Player Protection &rarr;</Link>
                      <Link href="/privacy" className="text-[#FF5A3D] underline underline-offset-2 hover:text-[#FF8C67]">Privacy Policy &rarr;</Link>
                      <Link href="/terms" className="text-[#FF5A3D] underline underline-offset-2 hover:text-[#FF8C67]">Terms &amp; Conditions &rarr;</Link>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Topic Hub Linking All Dedicated Pages */}
            <div className="mt-12">
              <RelatedGuides
                currentPath="/"
                heading="Complete DMPlay Portal Guides (Login, Register, WinGo & Payouts)"
              />
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* 6. STATIC SSR FAQ SECTION (100% Crawlable HTML <details>)          */}
        {/* ------------------------------------------------------------------ */}
        <section id="faq" className="relative py-16 sm:py-24 bg-white border-t border-[#F0E5E0]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3.5 py-1 text-xs font-bold text-[#FF5A3D]">
                <HelpCircle className="h-3.5 w-3.5" />
                Direct Answers &amp; FAQ
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E2637]">
                DMPlay Website, Login, App &amp; WinGo FAQs
              </h2>
              <p className="mt-4 text-base text-[#5A6578] sm:text-lg font-normal">
                Verified answers for DMPlay login password reset, app setup, dmplay20.com access, WinGo 30s logic, and 3-minute UPI withdrawals.
              </p>
            </div>

            <div className="mt-12 space-y-4">
              {faqsData.map((faq, index) => (
                <details
                  key={index}
                  open={index === 0}
                  className="group overflow-hidden rounded-2xl border border-[#F0E5E0] bg-gradient-to-b from-white to-[#FFFDFC] transition-all duration-200 hover:border-[#FFB8A5] shadow-[0_2px_8px_rgba(30,38,55,0.02)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between p-5 sm:p-6 text-left text-base font-bold text-[#1E2637] transition-colors hover:text-[#FF5A3D] [&::-webkit-details-marker]:hidden">
                    <span className="pr-4">{faq.question}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#A48C82] transition-transform duration-200 group-open:rotate-180 group-open:text-[#FF5A3D]" />
                  </summary>
                  <div className="border-t border-[#F2E8E4] bg-white px-5 sm:px-6 pt-3.5 pb-6 text-sm leading-relaxed text-[#5A6578] space-y-2">
                    <p className="font-semibold text-[#1E2637]">{faq.directAnswer}</p>
                    <p className="font-normal">{faq.detailedAnswer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* 7. PRE-FOOTER CALL TO ACTION BANNER                                */}
        {/* ------------------------------------------------------------------ */}
        <section className="relative py-16 sm:py-24 bg-gradient-to-b from-white via-[#FFF8F5] to-[#FFEFEA] border-t border-[#F0E5E0]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3.5 py-1 text-xs font-bold text-[#FF5A3D] mb-6 shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Verified DMPlay Gateway Online
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E2637]">
              Ready for Instant DMPlay Login or Registration?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#5A6578] max-w-2xl mx-auto leading-relaxed font-normal">
              Open the official DMPlay gateway in one click. Sign in with your registered mobile number or register with verified code{" "}
              <strong className="font-mono text-[#FF5A3D]">{siteConfig.invitationCode}</strong> in under 60 seconds.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={REGISTER_URL}
                target="_self"
                rel="noopener noreferrer nofollow sponsored"
                className="w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF7A5C] to-[#FF5A3D] px-8 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#FF5A3D]/25 transition-all duration-200 hover:opacity-95 hover:shadow-xl hover:shadow-[#FF5A3D]/35 focus:outline-none focus:ring-2 focus:ring-[#FF5A3D]"
              >
                Register Account (Code 97569840601)
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={LOGIN_URL}
                target="_self"
                rel="noopener noreferrer nofollow sponsored"
                className="w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 rounded-2xl border border-[#F0E5E0] bg-white px-8 text-sm sm:text-base font-bold text-[#1E2637] shadow-sm transition-all duration-200 hover:border-[#FF5A3D] hover:text-[#FF5A3D] hover:bg-[#FFF9F7] focus:outline-none focus:ring-2 focus:ring-[#FF5A3D]"
              >
                DM Play Login
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
