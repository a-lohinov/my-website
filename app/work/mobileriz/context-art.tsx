import type { CaseContextTheme } from "../components";
import { vars } from "../context-icons";

export const mobilerizTheme: CaseContextTheme = {
  "--ctx-accent": "#1fae68",
  "--ctx-surface": "#f4f5f7",
  "--ctx-ink": "#16181d",
  "--ctx-card": "#fff",
  "--ctx-screen": "#fff",
};

const stores = [
  { mark: "T", color: "#f27a1a" },
  { mark: "H", color: "#ff9f1c" },
  { mark: "Ç", color: "#2f7de1" },
];

function StoreBadges() {
  return (
    <>
      {stores.map(({ mark, color }) => (
        <span key={mark} className="ca-badge" style={vars({ "--c": color })}>{mark}</span>
      ))}
    </>
  );
}

export function MobilerizModelArt() {
  return (
    <div className="ca-row" style={{ gap: 10 }}>
      <div className="ca-col"><StoreBadges /></div>
      <span className="ca-arrow">→</span>
      <div className="ca-phone">
        <span className="ca-title" style={{ fontSize: 8 }}>Today</span>
        <span className="ca-line" data-accent style={vars({ "--w": "65%" })} />
        <span className="ca-line" />
        <span className="ca-line" style={vars({ "--w": "75%" })} />
        <div className="ca-phone-bar"><i data-accent /><i /><i /></div>
      </div>
    </div>
  );
}

export function MobilerizUsersArt() {
  return (
    <div className="ca-card ca-stack" style={{ gap: 8 }}>
      <div className="ca-row">
        <span className="ca-avatar" style={vars({ "--c": "#16181d" })}>EK</span>
        <div className="ca-col" style={{ gap: 3 }}>
          <span className="ca-title">Elif’s Store</span>
          <span className="ca-muted">İstanbul, TR</span>
        </div>
      </div>
      <div className="ca-row" style={{ gap: 5 }}><StoreBadges /><span className="ca-muted">3 stores</span></div>
    </div>
  );
}

export function MobilerizGoalArt() {
  return (
    <div className="ca-card ca-stack" style={{ gap: 8 }}>
      <span className="ca-muted">Sales · last 7 days</span>
      <span className="ca-big">₺48,250</span>
      <div className="ca-row" style={{ gap: 5 }}>
        <StoreBadges />
        <span className="ca-pill" data-on style={{ marginInlineStart: "auto" }}>+12%</span>
      </div>
    </div>
  );
}

export function MobilerizConstraintArt() {
  const labels = ["Kargoda", "Yolda", "Gönderildi"];
  return (
    <div className="ca-row" style={{ gap: 10 }}>
      <div className="ca-col">
        {stores.map(({ mark, color }, index) => (
          <div className="ca-row" key={mark} style={{ gap: 5 }}>
            <span className="ca-badge" style={vars({ "--c": color })}>{mark}</span>
            <span className="ca-pill">{labels[index]}</span>
          </div>
        ))}
      </div>
      <span className="ca-arrow">→</span>
      <span className="ca-pill" data-on>Shipped</span>
    </div>
  );
}
