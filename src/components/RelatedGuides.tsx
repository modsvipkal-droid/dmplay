import Link from "next/link";
import {
  Lock,
  UserPlus,
  TrendingUp,
  Wallet,
  Gift,
  Home,
  ArrowRight,
  Compass,
} from "lucide-react";

interface RelatedGuidesProps {
  currentPath: string;
  heading?: string;
}

const ALL_GUIDES = [
  {
    href: "/",
    title: "DMPlay Official Website & App Hub",
    badge: "Main Portal",
    desc: "Explore DMPlay game modes, safe Android/iOS web app setup, and live platform benchmarks.",
    icon: Home,
    accent: "text-[#FF5A3D] bg-[#FFF2EE]",
  },
  {
    href: "/dm-play-login",
    title: "DM Play Login & Password Reset",
    badge: "dmplay20.com/#/login",
    desc: "Direct 30-second DM Play login app access, forgot password OTP reset, and clone check.",
    icon: Lock,
    accent: "text-[#FF5A3D] bg-[#FFF2EE]",
  },
  {
    href: "/dm-play-register",
    title: "DM Play Registration (60-Sec Sign Up)",
    badge: "New Account",
    desc: "Step-by-step mobile DM Play login register flow with pre-filled code 97569840601.",
    icon: UserPlus,
    accent: "text-[#54B0FD] bg-[#EEF5FE]",
  },
  {
    href: "/wingo-prediction-trick",
    title: "WinGo 30s Prediction, Logic & Number Panel",
    badge: "Top Strategy",
    desc: "Live WinGo 30 sec & 1 min chart logic, number panel odds, Big/Small parity & signal safety.",
    icon: TrendingUp,
    accent: "text-[#18B660] bg-[#EAF8F0]",
  },
  {
    href: "/dm-play-withdrawal",
    title: "DM Play 3-Minute UPI Withdrawal Proof",
    badge: "₹110 Min Payout",
    desc: "Real ₹5,000 bank settlement proof, UPI/IMPS binding steps, and pending payout fixes.",
    icon: Wallet,
    accent: "text-[#18B660] bg-[#EAF8F0]",
  },
  {
    href: "/dm-play-invitation-code",
    title: "DM Play Invitation Code: 97569840601",
    badge: "Bonus & Gift Code",
    desc: "Unlock first deposit welcome perks, daily Telegram gift codes, and VIP turnover rebates.",
    icon: Gift,
    accent: "text-[#B659FE] bg-[#F6EEFF]",
  },
];

export default function RelatedGuides({
  currentPath,
  heading = "Explore Complete DMPlay Guides & Direct Portals",
}: RelatedGuidesProps) {
  const items = ALL_GUIDES.filter((g) => g.href !== currentPath);

  return (
    <section
      aria-label="Related DMPlay Guides"
      className="rounded-3xl border border-[#F0E5E0] bg-white p-6 sm:p-8 shadow-[0_2px_14px_rgba(30,38,55,0.03)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE7DF] bg-[#FFF2EE] px-3 py-0.5 text-[11px] font-bold text-[#FF5A3D] mb-2">
            <Compass className="h-3.5 w-3.5" />
            Verified DMPlay Topic Hub
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E2637]">
            {heading}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#F0E5E0] bg-[#FFFDFC] p-4 transition-all duration-200 hover:border-[#FF8C67] hover:bg-white hover:shadow-[0_6px_20px_rgba(255,90,61,0.08)] hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ${item.accent}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-[#FFF5F2] border border-[#FFE7DF] px-2.5 py-0.5 text-[10px] font-bold text-[#FF5A3D]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#1E2637] group-hover:text-[#FF5A3D] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5A6578]">
                  {item.desc}
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#F4ECE8] inline-flex items-center gap-1 text-xs font-bold text-[#FF5A3D]">
                <span>Open Guide</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
