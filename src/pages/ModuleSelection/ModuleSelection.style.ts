import styled, { keyframes } from "styled-components";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

// ================= PAGE =================
export const PageWrapper = styled.div`
  min-height: 100vh;
  background: #ffffff;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  font-family: "Inter", "Segoe UI", sans-serif;
`;

// ================= BACKGROUND WAVES (SVG containers) =================
export const WaveLeft = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  width: 55vw;
  height: 65vh;
  z-index: 0;
  pointer-events: none;

  svg {
    width: 100%;
    height: 100%;
  }
`;

export const WaveRight = styled.div`
  position: fixed;
  bottom: 0;
  right: 0;
  width: 50vw;
  height: 55vh;
  z-index: 0;
  pointer-events: none;

  svg {
    width: 100%;
    height: 100%;
  }
`;

// ================= NAVBAR =================
export const Navbar = styled.header`
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 50px;
`;

export const NavBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const BniLogo = styled.div`
  display: flex;
  align-items: center;
`;

export const NavUser = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
`;

export const NavUserText = styled.div`
  text-align: right;

  span:first-child {
    display: block;
    font-size: 12px;
    color: #6b7280;
  }

  span:last-child {
    display: block;
    font-size: 16px;
    font-weight: 700;
    color: #111827;
  }
`;

export const NavAvatar = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fb923c, #f97316);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 16px;
`;

export const NavChevron = styled.div`
  color: #6b7280;
`;

// ================= MAIN =================
export const Main = styled.main`
  position: relative;
  z-index: 10;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 40px;
`;

// ================= HERO =================
export const Hero = styled.div`
  text-align: center;
  margin-bottom: 40px;
  animation: ${fadeUp} 0.5s ease;
`;

export const HeroTitle = styled.h1`
  font-size: clamp(28px, 4vw, 48px);
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 10px;
`;

export const HeroSub = styled.p`
  font-size: 17px;
  color: #64748b;
`;

// ================= CARD GRID =================
export const CardGrid = styled.div`
  width: 100%;
  max-width: 1300px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

// ================= MODULE CARD =================
export const ModuleCard = styled.div`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0px 8px 28px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
  animation: ${fadeUp} 0.5s ease both;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0px 16px 40px rgba(0, 0, 0, 0.12);
  }
`;

export const CardContent = styled.div`
  padding: 22px 22px 16px;
`;

export const CardTopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

export const CardIcon = styled.div<{ $bg: string; $accent: string }>`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${({ $bg }) => $bg};
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid ${({ $accent }) => $accent}22;
`;

export const RoleBadge = styled.div<{ $color: string }>`
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: ${({ $color }) => $color};
  background: ${({ $color }) => $color}18;
  padding: 5px 9px;
  border-radius: 999px;
  white-space: nowrap;
`;

export const CardTitle = styled.h3`
  font-size: 22px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
`;

export const CardDesc = styled.p`
  font-size: 14px;
  color: #6b7280;
  line-height: 1.6;
  min-height: 44px;
`;

// ================= SVG ILLUSTRATION AREA =================
export const CardIllustration = styled.div<{ $bg: string }>`
  width: 100%;
  background: ${({ $bg }) => $bg};
  padding: 20px 16px 16px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  flex: 1;

  svg {
    width: 100%;
    height: auto;
    max-height: 160px;
  }
`;

// ================= FOOTER — putih =================
export const CardFooter = styled.div`
  background: #ffffff;
  padding: 16px 22px;
  border-top: 1px solid #f1f5f9;
`;

export const CardLink = styled.a<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-size: 15px;
  font-weight: 700;
  color: ${({ $color }) => $color};
  transition: gap 0.2s ease;

  &:hover {
    gap: 14px;
  }
`;

// ================= LOGOUT =================
export const LogoutBtn = styled.button`
  margin-top: 36px;
  padding: 14px 30px;
  border-radius: 16px;
  background: white;
  border: none;
  box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;
