import type { CaseContextTheme } from "../components";
import { MiniGear, MiniGrid, MiniLock, vars } from "../context-icons";

export const valorxTheme: CaseContextTheme = {
  "--ctx-accent": "#7b5cff",
  "--ctx-surface": "#f6f5fb",
  "--ctx-ink": "#1f1d2e",
  "--ctx-card": "#fff",
};

export function ValorxModelArt() {
  return (
    <div className="ca-card ca-stack">
      <div className="ca-row">
        <span className="ca-badge" style={vars({ "--c": "#0b9bd8" })}>SF</span>
        <span className="ca-title">Valorx Wave</span>
      </div>
      <span className="ca-line" style={vars({ "--w": "80%" })} />
      <div className="ca-row" style={{ gap: 5 }}>
        <span className="ca-pill" data-on>AppExchange</span>
        <span className="ca-pill">Chrome · Edge</span>
      </div>
    </div>
  );
}

export function ValorxUsersArt() {
  return (
    <div className="ca-stack" style={{ gap: 10 }}>
      <div className="ca-row">
        <span className="ca-icon" style={{ color: "#7b5cff" }}><MiniGear /></span>
        <span className="ca-title">Admin</span>
        <span className="ca-pill" style={{ marginInlineStart: "auto" }}>Builds grids</span>
      </div>
      <div className="ca-row">
        <div className="ca-avatars">
          <span className="ca-avatar" style={vars({ "--c": "#b3a6ff" })}>RO</span>
          <span className="ca-avatar">SL</span>
          <span className="ca-avatar" style={vars({ "--c": "#4a3fa8" })}>AM</span>
        </div>
        <span className="ca-pill" data-on style={{ marginInlineStart: "auto" }}>Edit records</span>
      </div>
    </div>
  );
}

export function ValorxGoalArt() {
  return (
    <div className="ca-card ca-stack" style={{ gap: 4, padding: 8 }}>
      <div className="ca-row" style={{ padding: "4px 6px" }}>
        <span className="ca-icon" style={{ inlineSize: 18, blockSize: 18 }}><MiniGrid /></span>
        <span className="ca-title">Global Grid</span>
      </div>
      <div className="ca-card ca-row" data-accent style={{ display: "flex", padding: "5px 6px", marginInlineStart: 18 }}>
        <span className="ca-muted">↳</span><span>My Q3 view</span>
      </div>
      <div className="ca-row" style={{ padding: "5px 6px", marginInlineStart: 18 }}>
        <span className="ca-muted">↳</span><span className="ca-muted">Team forecast</span>
      </div>
    </div>
  );
}

export function ValorxConstraintArt() {
  const cells = Array.from({ length: 16 }, (_, index) => index);
  return (
    <div className="ca-col" style={{ alignItems: "center", gap: 10, inlineSize: "100%" }}>
      <div className="ca-grid">
        {cells.map((cell) => (
          <span key={cell} data-head={cell < 4 || undefined} data-locked={(cell % 4 === 2 && cell > 3) || undefined} />
        ))}
      </div>
      <span className="ca-pill"><MiniLock />Salesforce permissions</span>
    </div>
  );
}
