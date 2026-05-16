import { THEMES } from "../../constants/theme";


export default function ThemePicker({ activeTheme, onSelect }) {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {Object.entries(THEMES).map(([key, t]) => (
        <button
          key={key}
          onClick={() => onSelect(key)}
          title={t.label}
          style={{
            padding: "8px 14px",
            borderRadius: 8,
            border: `2px solid ${activeTheme === key ? t.accent : "#3a3a4a"}`,
            background: t.bg,
            color: t.text,
            fontFamily: t.bodyFont,
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            transition: "all 0.2s",
            boxShadow: activeTheme === key ? `0 0 0 3px ${t.accent}44` : "none",
            // Touch-friendly minimum tap target
            minHeight: 40,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: t.accent,
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          {t.label}
        </button>
      ))}
    </div>
  );
}
