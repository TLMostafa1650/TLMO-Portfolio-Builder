import { THEMES } from "../../constants/theme";
import LivePreview from "./LivePreview";


export default function PreviewPanel({ profile, theme }) {
  return (
    <div
      className="pb-preview"
      style={{ flex: 1, overflow: "hidden", position: "relative" }}
    >
      {/* ── Label bar ── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 36,
          background: "#08080f",
          borderBottom: "1px solid #1e1e30",
          display: "flex",
          alignItems: "center",
          paddingLeft: 16,
          gap: 6,
          zIndex: 10,
        }}
      >
        {/* Traffic-light dots — decorative, hidden from screen readers */}
        {["#ff5f57", "#ffbd2e", "#28c840"].map((c) => (
          <div
            key={c}
            aria-hidden="true"
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: c,
              flexShrink: 0,
            }}
          />
        ))}
        <span
          style={{
            marginLeft: 10,
            fontSize: 11,
            color: "#3a3a5a",
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
          }}
        >
          Live Preview · {THEMES[theme].label}
        </span>
      </div>

      {/* ── Preview content (sits below the label bar) ── */}
      <div style={{ position: "absolute", inset: "36px 0 0 0", overflow: "hidden" }}>
        <LivePreview profile={profile} theme={theme} />
      </div>
    </div>
  );
}
