import type { CaseContextTheme } from "../components";
import { MiniCheck, vars } from "../context-icons";

export const roxfitTheme: CaseContextTheme = {
  "--ctx-accent": "#f3e23a",
  "--ctx-on-accent": "#111",
  "--ctx-surface": "#0b0b0b",
  "--ctx-screen": "#151515",
};

export function RoxfitModelArt() {
  return (
    <div className="ca-row" style={{ gap: 14 }}>
      <span className="ca-badge" style={{ inlineSize: 52, blockSize: 52, borderRadius: 14, fontSize: 22, color: "#111" }}>R</span>
      <div className="ca-col">
        <span className="ca-pill">App Store</span>
        <span className="ca-pill">Google Play</span>
      </div>
    </div>
  );
}

export function RoxfitUsersArt() {
  return (
    <div className="ca-col" style={{ alignItems: "center", gap: 12 }}>
      <div className="ca-avatars">
        <span className="ca-avatar" style={vars({ "--c": "#3a3a3a" })}>JM</span>
        <span className="ca-avatar" style={vars({ "--c": "#555" })}>AK</span>
        <span className="ca-avatar" style={{ color: "#111" }}>LS</span>
        <span className="ca-avatar" style={vars({ "--c": "#2a2a2a" })}>+</span>
      </div>
      <div className="ca-row" style={{ gap: 5 }}>
        <span className="ca-pill">Run</span>
        <span className="ca-pill" data-on>Strength</span>
        <span className="ca-pill">Stations</span>
      </div>
    </div>
  );
}

export function RoxfitGoalArt() {
  return (
    <div className="ca-row" style={{ gap: 6 }}>
      <div className="ca-phone">
        <span className="ca-title" style={{ fontSize: 8 }}>Push Pull</span>
        <span className="ca-line" data-accent style={vars({ "--w": "70%" })} />
        <span className="ca-line" />
        <span className="ca-line" style={vars({ "--w": "60%" })} />
        <div className="ca-phone-bar"><i /><i data-accent /><i /></div>
      </div>
      <span className="ca-arrow">→</span>
      <div className="ca-watch"><span className="ca-big">12:48</span></div>
      <span className="ca-arrow">→</span>
      <div className="ca-phone" style={{ alignItems: "center", justifyContent: "center" }}>
        <span className="ca-check"><MiniCheck /></span>
        <span style={{ fontSize: 8 }}>Synced</span>
      </div>
    </div>
  );
}

export function RoxfitConstraintArt() {
  return (
    <div className="ca-watch" data-size="large">
      <span className="ca-big">12:48</span>
      <span className="ca-pill" data-on style={{ paddingInline: 16 }}>Pause</span>
      <span className="ca-muted" style={{ fontSize: 9, color: "#888" }}>Lap · End</span>
    </div>
  );
}
