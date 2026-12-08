import type { CaseContextTheme } from "../components";
import { MiniBuilding, vars } from "../context-icons";

export const careCoursesTheme: CaseContextTheme = {
  "--ctx-accent": "#5b4fe0",
  "--ctx-surface": "#f5f4fd",
  "--ctx-ink": "#1c1a33",
  "--ctx-card": "#fff",
  "--ctx-screen": "#fff",
};

export function CareCoursesModelArt() {
  return (
    <div className="ca-row" style={{ gap: 10 }}>
      <div className="ca-card ca-col" style={{ alignItems: "center", gap: 6, padding: 12 }}>
        <span className="ca-icon" style={{ color: "#5b4fe0", inlineSize: 30, blockSize: 30 }}><MiniBuilding /></span>
        <span className="ca-title">Agency</span>
      </div>
      <span className="ca-arrow">→</span>
      <div className="ca-col" style={{ alignItems: "center", gap: 6 }}>
        <div className="ca-avatars">
          <span className="ca-avatar" style={vars({ "--c": "#a79ff2" })}>MJ</span>
          <span className="ca-avatar">TR</span>
          <span className="ca-avatar" style={vars({ "--c": "#2d2670" })}>OS</span>
        </div>
        <span className="ca-muted">Caregivers</span>
      </div>
    </div>
  );
}

export function CareCoursesUsersArt() {
  return (
    <div className="ca-row" style={{ gap: 10, alignItems: "flex-end" }}>
      <div className="ca-phone">
        <span className="ca-media" style={{ blockSize: 34 }} />
        <span className="ca-line" style={vars({ "--w": "80%" })} />
        <span className="ca-line" style={vars({ "--w": "55%" })} />
        <div className="ca-phone-bar"><i /><i data-accent /><i /></div>
      </div>
      <div className="ca-laptop">
        {["85%", "40%", "65%"].map((value) => (
          <div className="ca-row" key={value} style={{ gap: 5 }}>
            <span className="ca-avatar" style={{ inlineSize: 12, blockSize: 12, borderWidth: 0 }} />
            <div className="ca-progress" style={{ ...vars({ "--value": value }), flex: 1 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CareCoursesGoalArt() {
  return (
    <div className="ca-card ca-stack" style={{ gap: 8 }}>
      <span className="ca-title">Annual training</span>
      <div className="ca-progress" style={vars({ "--value": "72%" })} />
      <div className="ca-row">
        <span className="ca-muted">5 of 7 modules</span>
        <span className="ca-pill" data-on style={{ marginInlineStart: "auto" }}>Due in 5 days</span>
      </div>
    </div>
  );
}

export function CareCoursesConstraintArt() {
  return (
    <div className="ca-col" style={{ alignItems: "center", gap: 10, inlineSize: "100%" }}>
      <div className="ca-timeline">
        <span style={vars({ "--f": "3" })}>Shift</span>
        <span data-accent style={vars({ "--f": "1.4" })}>5 min</span>
        <span style={vars({ "--f": "2.4" })}>Shift</span>
      </div>
      <span className="ca-muted">One lesson between visits</span>
    </div>
  );
}
