/**
 * Centralized Site Configuration
 *
 * All external landing, login, and registration links are defined here.
 * NEVER hardcode these URLs in components.
 */

export const LOGIN_URL = "https://www.dmplay20.com/#/register?invitationCode=97569840601";
export const REGISTER_URL = "https://www.dmplay20.com/#/register?invitationCode=97569840601";
export const TELEGRAM_URL = "https://t.me/+D80H_HPuQeQ4NTFl";

export const siteConfig = {
  name: "DMPlay",
  brandAlt: "DM Play",
  legalName: "DMPlay Official Gaming Portal",
  domain: "dmplaylogin5.com",
  gatewayDomain: "www.dmplay20.com",
  url: "https://dmplaylogin5.com",
  ogImage: "https://dmplaylogin5.com/dmplay-most-popular-game-site-india.webp",
  title: "DMPlay Website: Official DM Play Login, Register & App 2026",
  description:
    "Official DMPlay website & dmplay20.com gateway: instant DM Play login game, quick registration (Code 97569840601), free app download & 3-min UPI payout!",
  links: {
    login: LOGIN_URL,
    register: REGISTER_URL,
    telegram: TELEGRAM_URL,
  },
  portalPages: [
    {
      title: "DM Play Login",
      shortTitle: "Login & Password",
      href: "/dm-play-login",
      desc: "www.dmplay20.com/#/login access, login app & password reset",
    },
    {
      title: "DM Play Registration",
      shortTitle: "Registration",
      href: "/dm-play-register",
      desc: "60-second mobile sign-up with invite code 97569840601",
    },
    {
      title: "WinGo 30s & 1-Min Logic",
      shortTitle: "WinGo Logic & Signal",
      href: "/wingo-prediction-trick",
      desc: "WinGo 30 sec prediction, number panel, live chart logic & Big/Small",
    },
    {
      title: "3-Min UPI Withdrawal",
      shortTitle: "3-Min Withdrawal",
      href: "/dm-play-withdrawal",
      desc: "Instant ₹110+ UPI & bank payout proof & pending status fix",
    },
    {
      title: "Invitation & Gift Code",
      shortTitle: "Invite Code",
      href: "/dm-play-invitation-code",
      desc: "Verified code 97569840601 welcome bonus & daily gift codes",
    },
  ],
  mainNav: [
    { title: "Why Choose Us", href: "#why-choose" },
    { title: "How It Works", href: "#how-it-works" },
    { title: "App & Gateway", href: "#app-download" },
    { title: "Player Guide", href: "#guide" },
    { title: "FAQ", href: "#faq" },
  ],
  invitationCode: "97569840601",
  lastUpdated: "2026-12-03T00:00:00Z",
  publishedDate: "2026-01-15T00:00:00Z",
} as const;

export type SiteConfig = typeof siteConfig;
