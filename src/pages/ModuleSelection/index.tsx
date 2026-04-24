import React from "react";
import { LogOut, ChevronDown, ArrowRight } from "lucide-react";
import BniLogoImg from "../../assets/logobni.svg";

import {
  PageWrapper,
  WaveLeft,
  WaveRight,
  Navbar,
  NavBrand,
  BniLogo,
  NavUser,
  NavUserText,
  NavAvatar,
  NavChevron,
  Main,
  Hero,
  HeroTitle,
  HeroSub,
  CardGrid,
  ModuleCard,
  CardContent,
  CardTopRow,
  CardIcon,
  CardTitle,
  CardDesc,
  CardIllustration,
  CardFooter,
  CardLink,
  LogoutBtn,
} from "./ModuleSelection.style";

interface Module {
  id: string;
  title: string;
  description: string;
  accent: string;
  lightBg: string;
  iconBg: string;
  href: string;
  illustration: React.ReactNode;
}

/* ══════════════════════════════════════════
   1. BNI MOVE HUB — Orange city skyline + arrow
══════════════════════════════════════════ */
const CityIllustration = () => (
  <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="160" cy="190" rx="210" ry="65" fill="#FDBA74" opacity="0.6" />
    <ellipse cx="160" cy="198" rx="190" ry="52" fill="#FB923C" opacity="0.4" />
    <rect x="15"  y="135" width="26" height="52" rx="3" fill="#FDBA74" />
    <rect x="20"  y="145" width="6"  height="6"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="30"  y="145" width="6"  height="6"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="20"  y="157" width="6"  height="6"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="30"  y="157" width="6"  height="6"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="48"  y="112" width="30" height="75" rx="3" fill="#FB923C" />
    <rect x="53"  y="122" width="7"  height="7"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="65"  y="122" width="7"  height="7"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="53"  y="135" width="7"  height="7"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="65"  y="135" width="7"  height="7"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="53"  y="148" width="7"  height="7"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="65"  y="148" width="7"  height="7"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="86"  y="80"  width="40" height="107" rx="3" fill="#F97316" />
    <rect x="92"  y="92"  width="9"  height="9"   rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="107" y="92"  width="9"  height="9"   rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="92"  y="107" width="9"  height="9"   rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="107" y="107" width="9"  height="9"   rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="92"  y="122" width="9"  height="9"   rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="107" y="122" width="9"  height="9"   rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="92"  y="137" width="9"  height="9"   rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="107" y="137" width="9"  height="9"   rx="1" fill="#FFF7ED" opacity="0.9" />
    <line x1="106" y1="80" x2="106" y2="63" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
    <circle cx="106" cy="61" r="4" fill="#EA580C" />
    <rect x="134" y="108" width="28" height="79" rx="3" fill="#FDBA74" />
    <rect x="139" y="118" width="7"  height="7"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="150" y="118" width="7"  height="7"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="139" y="132" width="7"  height="7"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <rect x="150" y="132" width="7"  height="7"  rx="1" fill="#FFF7ED" opacity="0.9" />
    <line x1="65" y1="178" x2="252" y2="32" stroke="#C2410C" strokeWidth="7" strokeLinecap="round" />
    <polygon points="252,32 229,40 240,58" fill="#C2410C" />
    <circle cx="265" cy="25"  r="5"   fill="#FED7AA" />
    <circle cx="280" cy="48"  r="3.5" fill="#FB923C" opacity="0.7" />
    <circle cx="258" cy="52"  r="2.5" fill="#FDBA74" />
    <circle cx="275" cy="35"  r="2"   fill="#EA580C" opacity="0.5" />
    <circle cx="288" cy="62"  r="2"   fill="#FED7AA" opacity="0.6" />
  </svg>
);

/* ══════════════════════════════════════════
   2. CCOS — Document + green checkmark + leaves
══════════════════════════════════════════ */
const DocumentIllustration = () => (
  <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="160" cy="188" rx="130" ry="18" fill="#99F6E4" opacity="0.5" />
    <ellipse cx="55"  cy="158" rx="34" ry="17" fill="#34D399" transform="rotate(-38 55 158)" />
    <ellipse cx="38"  cy="145" rx="27" ry="13" fill="#10B981" transform="rotate(-55 38 145)" />
    <ellipse cx="70"  cy="170" rx="25" ry="12" fill="#6EE7B7" transform="rotate(-28 70 170)" />
    <line x1="58" y1="172" x2="58" y2="188" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="265" cy="158" rx="34" ry="17" fill="#34D399" transform="rotate(38 265 158)" />
    <ellipse cx="282" cy="145" rx="27" ry="13" fill="#10B981" transform="rotate(55 282 145)" />
    <ellipse cx="250" cy="170" rx="25" ry="12" fill="#6EE7B7" transform="rotate(28 250 170)" />
    <line x1="262" y1="172" x2="262" y2="188" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
    <rect x="88" y="38" width="144" height="130" rx="14" fill="#CCFBF1" />
    <rect x="88" y="38" width="144" height="38" rx="14" fill="#5EEAD4" />
    <rect x="88" y="62" width="144" height="14" fill="#5EEAD4" />
    <rect x="138" y="28" width="44" height="22" rx="8" fill="#14B8A6" />
    <rect x="148" y="34" width="24" height="10" rx="5" fill="#CCFBF1" />
    <rect x="106" y="92"  width="108" height="9" rx="4" fill="#5EEAD4" />
    <rect x="106" y="108" width="108" height="9" rx="4" fill="#5EEAD4" />
    <rect x="106" y="124" width="75"  height="9" rx="4" fill="#5EEAD4" />
    <rect x="106" y="140" width="90"  height="9" rx="4" fill="#5EEAD4" />
    <circle cx="205" cy="145" r="36" fill="white" />
    <circle cx="205" cy="145" r="29" fill="#22C55E" />
    <path
      d="M190 145 L201 157 L222 130"
      stroke="white"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <circle cx="76"  cy="52"  r="4"   fill="#99F6E4" opacity="0.8" />
    <circle cx="252" cy="45"  r="3.5" fill="#6EE7B7" opacity="0.7" />
    <circle cx="268" cy="68"  r="2.5" fill="#34D399" opacity="0.6" />
  </svg>
);

/* ══════════════════════════════════════════
   3. ELO PRODUKTIF — Bar chart + arrow + house
══════════════════════════════════════════ */
const ChartIllustration = () => (
  <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="145" cy="192" rx="160" ry="14" fill="#BFDBFE" opacity="0.5" />
    <rect x="18"  y="158" width="28" height="22"  rx="4" fill="#93C5FD" />
    <rect x="54"  y="140" width="28" height="40"  rx="4" fill="#60A5FA" />
    <rect x="90"  y="115" width="28" height="65"  rx="4" fill="#3B82F6" />
    <rect x="126" y="85"  width="28" height="95"  rx="4" fill="#2563EB" />
    <rect x="162" y="55"  width="28" height="125" rx="4" fill="#1D4ED8" />
    <line x1="22" y1="172" x2="218" y2="25" stroke="#1E40AF" strokeWidth="6.5" strokeLinecap="round" />
    <polygon points="218,25 197,33 207,50" fill="#1E40AF" />
    <rect x="218" y="122" width="80" height="58" rx="4" fill="#DBEAFE" />
    <polygon points="210,124 258,82 306,124" fill="#93C5FD" />
    <rect x="280" y="85" width="12" height="26" rx="3" fill="#60A5FA" />
    <rect x="246" y="150" width="18" height="22" rx="3" fill="#3B82F6" />
    <circle cx="261" cy="162" r="2.5" fill="#BFDBFE" />
    <rect x="226" y="132" width="16" height="14" rx="3" fill="#3B82F6" opacity="0.6" />
    <rect x="276" y="132" width="16" height="14" rx="3" fill="#3B82F6" opacity="0.6" />
    <circle cx="232" cy="42"  r="4"   fill="#93C5FD" opacity="0.8" />
    <circle cx="248" cy="25"  r="3"   fill="#60A5FA" opacity="0.7" />
    <circle cx="258" cy="50"  r="2.5" fill="#BFDBFE" />
    <circle cx="16"  cy="105" r="3"   fill="#93C5FD" opacity="0.5" />
  </svg>
);

/* ══════════════════════════════════════════
   4. ELO KONSUMER — Cart + bag + small bag
══════════════════════════════════════════ */
const ShoppingIllustration = () => (
  <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="165" cy="190" rx="145" ry="16" fill="#DDD6FE" opacity="0.5" />
    <path d="M12 88 L28 88" stroke="#A78BFA" strokeWidth="4" strokeLinecap="round" />
    <path
      d="M28 78 L28 155 Q28 162 35 162 L100 162 Q107 162 107 155 L107 88 Z"
      fill="#EDE9FE"
      stroke="#A78BFA"
      strokeWidth="2.5"
    />
    <rect x="28" y="78" width="79" height="16" rx="8" fill="#C4B5FD" />
    <rect x="38"  y="108" width="20" height="20" rx="4" fill="#C4B5FD" />
    <rect x="64"  y="108" width="20" height="20" rx="4" fill="#A78BFA" />
    <rect x="38"  y="134" width="20" height="20" rx="4" fill="#A78BFA" />
    <rect x="64"  y="134" width="20" height="20" rx="4" fill="#C4B5FD" />
    <circle cx="48"  cy="172" r="11" fill="#7C3AED" />
    <circle cx="48"  cy="172" r="5.5" fill="#EDE9FE" />
    <circle cx="95"  cy="172" r="11" fill="#7C3AED" />
    <circle cx="95"  cy="172" r="5.5" fill="#EDE9FE" />
    <rect x="118" y="62" width="100" height="118" rx="14" fill="#7C3AED" />
    <rect x="118" y="62" width="100" height="36" rx="14" fill="#6D28D9" />
    <rect x="118" y="82" width="100" height="16" fill="#6D28D9" />
    <path
      d="M143 62 Q168 36 193 62"
      stroke="#C4B5FD"
      strokeWidth="7"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="168" cy="132" r="27" fill="#A78BFA" />
    <circle cx="168" cy="132" r="21" fill="#8B5CF6" />
    <path
      d="M156 132 L165 142 L182 120"
      stroke="white"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <rect x="232" y="88" width="72" height="90" rx="10" fill="#C4B5FD" />
    <rect x="232" y="88" width="72" height="28" rx="10" fill="#A78BFA" />
    <rect x="232" y="102" width="72" height="14" fill="#A78BFA" />
    <path
      d="M248 88 Q268 66 288 88"
      stroke="#DDD6FE"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="113" cy="55"  r="4.5" fill="#C4B5FD" opacity="0.8" />
    <circle cx="305" cy="70"  r="3.5" fill="#A78BFA" opacity="0.7" />
    <circle cx="312" cy="98"  r="2.5" fill="#DDD6FE" />
    <circle cx="108" cy="82"  r="2.5" fill="#DDD6FE" opacity="0.6" />
    <circle cx="300" cy="50"  r="2"   fill="#C4B5FD" opacity="0.5" />
  </svg>
);

/* ─────────────── Module Data ─────────────── */
const MODULES: Module[] = [
  {
    id: "movehub",
    title: "BNI Move Hub",
    description: "Central application for retail credit management",
    accent: "#F97316",
    lightBg: "#FFF7ED",
    iconBg: "#FFF7ED",
    href: "#",
    illustration: <CityIllustration />,
  },
  {
    id: "ccos",
    title: "CCOS",
    description: "Electronic Loan Origination for retail credit",
    accent: "#14B8A6",
    lightBg: "#F0FDFA",
    iconBg: "#ECFEFF",
    href: "#",
    illustration: <DocumentIllustration />,
  },
  {
    id: "produktif",
    title: "Elo Produktif",
    description: "Loan origination for productive business",
    accent: "#2563EB",
    lightBg: "#EFF6FF",
    iconBg: "#EFF6FF",
    href: "#",
    illustration: <ChartIllustration />,
  },
  {
    id: "konsumer",
    title: "Elo Konsumer",
    description: "Loan origination for consumer financing",
    accent: "#7C3AED",
    lightBg: "#FAF5FF",
    iconBg: "#FAF5FF",
    href: "#",
    illustration: <ShoppingIllustration />,
  },
];

/* ─────────────── BNI Logo ─────────────── */
const BniLogoSvg = () => (
  <img src={BniLogoImg} alt="BNI Logo" width={120} height={40} style={{ objectFit: "contain" }} />
);

/* ─────────────── Page Component ─────────────── */
const ModuleSelectionPage = () => {
  return (
    <PageWrapper>
      {/* ── Orange wave — bottom left ── */}
      <WaveLeft>
        <svg viewBox="0 0 800 500" preserveAspectRatio="xMinYMax meet" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#f97316" stopOpacity="1" />
              <stop offset="60%"  stopColor="#fb923c" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#fed7aa" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path d="M-20 500 L-20 320 C80 260, 200 200, 380 280 C500 330, 620 200, 820 180 L820 500 Z" fill="#fed7aa" opacity="0.35" />
          <path d="M-20 500 L-20 360 C60 300, 180 250, 340 310 C460 355, 560 260, 720 260 L820 500 Z" fill="#fb923c" opacity="0.45" />
          <path d="M-20 500 L-20 410 C50 365, 160 320, 300 355 C400 380, 480 340, 580 350 L820 500 Z" fill="url(#orangeGrad)" opacity="0.9" />
          <path d="M-20 430 C80 395, 200 370, 350 390 C460 405, 540 375, 660 380" stroke="white" strokeWidth="2" fill="none" opacity="0.4" />
          <path d="M-20 455 C90 425, 220 405, 380 420 C490 430, 580 405, 700 410" stroke="white" strokeWidth="1.5" fill="none" opacity="0.3" />
        </svg>
      </WaveLeft>

      {/* ── Teal wave — bottom right ── */}
      <WaveRight>
        <svg viewBox="0 0 700 440" preserveAspectRatio="xMaxYMax meet" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="tealGrad" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%"   stopColor="#006885" stopOpacity="1" />
              <stop offset="50%"  stopColor="#0891b2" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#cffafe" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d="M-20 440 L-20 220 C80 180, 200 240, 340 200 C460 165, 580 100, 720 80 L720 440 Z" fill="#cffafe" opacity="0.4" />
          <path d="M-20 440 L-20 270 C80 235, 220 280, 360 245 C480 215, 600 155, 720 140 L720 440 Z" fill="#22d3ee" opacity="0.3" />
          <path d="M-20 440 L-20 320 C80 290, 230 330, 380 295 C500 265, 620 205, 720 195 L720 440 Z" fill="url(#tealGrad)" opacity="0.85" />
          <path d="M-20 345 C100 318, 250 355, 400 320 C510 292, 630 232, 720 220" stroke="white" strokeWidth="2" fill="none" opacity="0.35" />
          <path d="M-20 370 C110 348, 265 378, 415 345 C525 320, 640 260, 720 248" stroke="white" strokeWidth="1.5" fill="none" opacity="0.25" />
        </svg>
      </WaveRight>

      <Navbar>
        <NavBrand>
          {/* Hanya logo SVG, tanpa teks */}
          <BniLogo><BniLogoSvg /></BniLogo>
        </NavBrand>

        <NavUser>
          <NavUserText>
            <span>Hello,</span>
            <span>User</span>
          </NavUserText>
          <NavAvatar>U</NavAvatar>
          <NavChevron><ChevronDown size={14} /></NavChevron>
        </NavUser>
      </Navbar>

      <Main>
        <Hero>
          <HeroTitle>Welcome to Module Selection</HeroTitle>
          <HeroSub>Choose a module to continue your journey</HeroSub>
        </Hero>

        <CardGrid>
          {MODULES.map((mod) => (
            <ModuleCard key={mod.id}>
              <CardContent>
                <CardTopRow>
                  <CardIcon $bg={mod.iconBg} $accent={mod.accent}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <rect x="4" y="2" width="13" height="18" rx="3" fill={mod.accent} opacity="0.15" />
                      <rect x="4" y="2" width="13" height="18" rx="3" stroke={mod.accent} strokeWidth="1.5" />
                      <path d="M8 8h7M8 12h7M8 16h4" stroke={mod.accent} strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M14 2v5h5" stroke={mod.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </CardIcon>
                </CardTopRow>

                <CardTitle>{mod.title}</CardTitle>
                <CardDesc>{mod.description}</CardDesc>
              </CardContent>

              <CardIllustration $bg={mod.lightBg}>
                {mod.illustration}
              </CardIllustration>

              <CardFooter>
                <CardLink $color={mod.accent} href={mod.href}>
                  Open Module
                  <ArrowRight size={14} />
                </CardLink>
              </CardFooter>
            </ModuleCard>
          ))}
        </CardGrid>

        <LogoutBtn>
          <LogOut size={16} />
          Logout
        </LogoutBtn>
      </Main>
    </PageWrapper>
  );
};

export default ModuleSelectionPage;