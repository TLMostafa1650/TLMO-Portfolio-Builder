export default function SectionTitle({ label, theme: t }) {
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <h2
        style={{
          fontFamily: t.font,
          fontSize: "clamp(1.1rem, 3.5vw, 1.4rem)",
          fontWeight: 700,
          color: t.text,
          paddingBottom: 8,
        }}
      >
        {label}
      </h2>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 36,
          height: 2,
          background: t.accent,
          borderRadius: 2,
        }}
      />
    </div>
  );
}
