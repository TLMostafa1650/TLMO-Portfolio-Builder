import { THEMES } from "../../constants/theme";
import SectionTitle from "../Sidebar/SectionTitle";

export default function LivePreview({ profile, theme }) {
  const t = THEMES[theme];

  return (
    <div
      style={{
        background: t.bg,
        color: t.text,
        fontFamily: t.bodyFont,
        height: "100%",
        overflowY: "auto",
        padding: "clamp(20px, 5vw, 40px) clamp(16px, 4vw, 32px)",
        transition: "background 0.4s, color 0.3s",
        WebkitOverflowScrolling: "touch",
      }}
    >
      {/* ── HERO SECTION ── */}
      <div
        style={{
          display: "flex",
          gap: "clamp(14px, 3vw, 24px)",
          alignItems: "center",
          marginBottom: "clamp(32px, 7vw, 48px)",
          flexWrap: "wrap",
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: "clamp(56px, 12vw, 80px)",
            height: "clamp(56px, 12vw, 80px)",
            borderRadius: "50%",
            background: profile.photo ? "transparent" : t.accent,
            border: `3px solid ${t.accent}`,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            boxShadow: `0 0 0 4px ${t.accentLight}`,
          }}
        >
          {profile.photo ? (
            <img
              src={profile.photo}
              alt={profile.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <span
              style={{
                fontFamily: t.font,
                fontSize: "clamp(22px, 5vw, 32px)",
                fontWeight: 700,
                color: t.surface,
              }}
            >
              {profile.name?.charAt(0) || "?"}
            </span>
          )}
        </div>

        {/* Name + title + bio */}
        <div style={{ flex: 1, minWidth: 160 }}>
          <h1
            style={{
              fontFamily: t.font,
              fontSize: "clamp(1.4rem, 5vw, 2.4rem)",
              lineHeight: 1.1,
              color: t.text,
              marginBottom: 4,
            }}
          >
            {profile.name || "Your Name"}
          </h1>

          {profile.title && (
            <p
              style={{
                fontSize: "clamp(10px, 2.5vw, 12px)",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: t.accent,
                marginBottom: 10,
              }}
            >
              {profile.title}
            </p>
          )}

          {profile.bio && (
            <p
              style={{
                color: t.subtext,
                fontSize: "clamp(12px, 2.5vw, 14px)",
                lineHeight: 1.7,
                maxWidth: 480,
              }}
            >
              {profile.bio}
            </p>
          )}

          {/* Contact links */}
          <div
            style={{
              display: "flex",
              gap: "clamp(10px, 3vw, 16px)",
              marginTop: 12,
              flexWrap: "wrap",
            }}
          >
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                style={{
                  color: t.accent,
                  fontSize: "clamp(10px, 2vw, 12px)",
                  textDecoration: "none",
                }}
              >
                ✉ {profile.email}
              </a>
            )}
            {profile.github && (
              <a
                href={`https://${profile.github}`}
                style={{
                  color: t.accent,
                  fontSize: "clamp(10px, 2vw, 12px)",
                  textDecoration: "none",
                }}
                target="_blank"
                rel="noopener noreferrer"
              >
                ⌥ {profile.github}
              </a>
            )}
            {profile.website && (
              <a
                href={`https://${profile.website}`}
                style={{
                  color: t.accent,
                  fontSize: "clamp(10px, 2vw, 12px)",
                  textDecoration: "none",
                }}
                target="_blank"
                rel="noopener noreferrer"
              >
                ⊕ {profile.website}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ── SKILLS SECTION ── */}
      {profile.skills.length > 0 && (
        <section style={{ marginBottom: "clamp(28px, 7vw, 44px)" }}>
          <SectionTitle label="Skills" theme={t} />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "clamp(6px, 2vw, 8px)",
              marginTop: 16,
            }}
          >
            {profile.skills.map((s) => (
              <span
                key={s}
                style={{
                  background: t.tagBg,
                  color: t.tagText,
                  padding: "5px 14px",
                  borderRadius: 100,
                  fontSize: "clamp(11px, 2.5vw, 13px)",
                  fontWeight: 500,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ── PROJECTS SECTION ── */}
      {profile.projects.length > 0 && (
        <section style={{ marginBottom: "clamp(28px, 7vw, 44px)" }}>
          <SectionTitle label="Projects" theme={t} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 240px), 1fr))",
              gap: "clamp(12px, 3vw, 16px)",
              marginTop: 16,
            }}
          >
            {profile.projects.map((proj) => (
              <div
                key={proj.id}
                style={{
                  background: t.cardBg,
                  border: `1px solid ${t.border}`,
                  borderRadius: 12,
                  padding: "clamp(14px, 3vw, 20px)",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-3px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    marginBottom: 8,
                    gap: 8,
                  }}
                >
                  <h3
                    style={{
                      fontFamily: t.font,
                      fontSize: "clamp(14px, 3vw, 16px)",
                      fontWeight: 700,
                      color: t.text,
                    }}
                  >
                    {proj.title}
                  </h3>
                  {proj.link && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: t.accent,
                        fontSize: 16,
                        textDecoration: "none",
                        flexShrink: 0,
                      }}
                    >
                      ↗
                    </a>
                  )}
                </div>

                <p
                  style={{
                    color: t.subtext,
                    fontSize: "clamp(11px, 2.5vw, 13px)",
                    lineHeight: 1.6,
                    marginBottom: 12,
                  }}
                >
                  {proj.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: t.tagBg,
                        color: t.tagText,
                        padding: "2px 9px",
                        borderRadius: 100,
                        fontSize: "clamp(10px, 2vw, 11px)",
                        fontWeight: 600,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── FOOTER ── */}
      <div
        style={{
          borderTop: `1px solid ${t.border}`,
          paddingTop: 20,
          textAlign: "center",
          color: t.subtext,
          fontSize: "clamp(10px, 2vw, 12px)",
        }}
      >
        Built with TLMO'S Portfolio Builder · {new Date().getFullYear()}
      </div>
    </div>
  );
}
