import { useCallback } from "react";
import ThemePicker from "./ThemePicker";
import SkillsEditor from "./SkillsEditor";
import ProjectsEditor from "./ProjectsEditor";
import PhotoUploader from "../Preview/PhotoUploader";
import { inputStyle, labelStyle } from "../../constants/sharedstyle";


export default function EditorSidebar({
  drawerOpen,
  onCloseDrawer,
  profile,
  setProfile,
  theme,
  setTheme,
  activeTab,
  setActiveTab,
  saved,
  onSave,
  onExport,
}) {
  const updateField = useCallback(
    (field) => (e) => setProfile((p) => ({ ...p, [field]: e.target.value })),
    [setProfile]
  );

  const tabBtnStyle = (active) => ({
    flex: 1,
    padding: "12px 4px",
    background: active ? "#1c1c2e" : "transparent",
    border: "none",
    borderBottom: `2px solid ${active ? "#a78bfa" : "transparent"}`,
    color: active ? "#e0ddf8" : "#5551a0",
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    cursor: "pointer",
    transition: "all 0.2s",
    minHeight: 44,
  });

  return (
    <div
      className={`pb-sidebar${drawerOpen ? " is-open" : ""}`}
      style={{
        width: 360,
        minWidth: 320,
        flexShrink: 0,
        background: "#0f0f1a",
        borderRight: "1px solid #1e1e30",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >

      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid #1e1e30",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: "linear-gradient(135deg, #00b7ff, #6d5aed)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 9,
            flexShrink: 0,
          }}
        >
          TLMO
          
        </div>
        <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: "-0.01em", flex: 1 }}>
          TLMO'S Portfolio Builder
        </span>

        <button
          onClick={onCloseDrawer}
          aria-label="Close editor"
          className="drawer-close-btn"
          style={{
            background: "#1c1c30",
            border: "1px solid #3a3a5a",
            borderRadius: 8,
            color: "#a89fef",
            width: 36,
            height: 36,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: 18,
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          ×
        </button>
      </div>

      {/* ── Theme Picker ── */}
      <div style={{ padding: "14px 20px", borderBottom: "1px solid #1e1e30" }}>
        <p style={{ ...labelStyle, marginBottom: 10 }}>Theme</p>
        <ThemePicker activeTheme={theme} onSelect={setTheme} />
      </div>

      {/* ── Editor Tabs ── */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #1e1e30",
          padding: "0 12px",
        }}
      >
        {["profile", "skills", "projects"].map((tab) => (
          <button
            key={tab}
            style={tabBtnStyle(activeTab === tab)}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Scrollable Editor Area ── */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "18px 20px",
          WebkitOverflowScrolling: "touch",
          paddingBottom: 32,
        }}
      >
        {/* TAB: PROFILE */}
        {activeTab === "profile" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={labelStyle}>Photo</label>
              <PhotoUploader
                photo={profile.photo}
                name={profile.name}
                onChange={(v) => setProfile((p) => ({ ...p, photo: v }))}
              />
            </div>

            <div>
              <label style={labelStyle}>Full Name</label>
              <input
                value={profile.name}
                onChange={updateField("name")}
                placeholder="Jane Doe"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Job Title / Tagline</label>
              <input
                value={profile.title}
                onChange={updateField("title")}
                placeholder="Full-Stack Developer"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Bio</label>
              <textarea
                value={profile.bio}
                onChange={updateField("bio")}
                placeholder="Tell the world about yourself..."
                rows={4}
                style={{
                  ...inputStyle,
                  resize: "vertical",
                  minHeight: "unset",
                }}
              />
            </div>

            <div style={{ height: 1, background: "#1e1e30", margin: "4px 0" }} />

            <div>
              <label style={labelStyle}>Email</label>
              <input
                value={profile.email}
                onChange={updateField("email")}
                placeholder="hello@example.com"
                type="email"
                inputMode="email"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>GitHub (without https://)</label>
              <input
                value={profile.github}
                onChange={updateField("github")}
                placeholder="github.com/username"
                type="url"
                inputMode="url"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Website (without https://)</label>
              <input
                value={profile.website}
                onChange={updateField("website")}
                placeholder="yoursite.dev"
                type="url"
                inputMode="url"
                style={inputStyle}
              />
            </div>
          </div>
        )}

        {/* TAB: SKILLS */}
        {activeTab === "skills" && (
          <div>
            <p style={{ fontSize: 12, color: "#5551a0", marginBottom: 14, lineHeight: 1.5 }}>
              Type a skill and press Enter (or click Add) to add it to your profile.
            </p>
            <SkillsEditor
              skills={profile.skills}
              onChange={(skills) => setProfile((p) => ({ ...p, skills }))}
            />
          </div>
        )}

        {/* TAB: PROJECTS */}
        {activeTab === "projects" && (
          <ProjectsEditor
            projects={profile.projects}
            onChange={(projects) => setProfile((p) => ({ ...p, projects }))}
          />
        )}
      </div>

      {/* ── Footer Action Buttons ── */}
      <div
        style={{
          padding: "14px 20px",
          borderTop: "1px solid #1e1e30",
          display: "flex",
          gap: 10,
        }}
      >
        <button
          onClick={onSave}
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: 10,
            border: "none",
            background: saved
              ? "linear-gradient(135deg, #1f7a1f, #2d9a2d)"
              : "linear-gradient(135deg, #6d5aed, #a78bfa)",
            color: "#fff",
            fontWeight: 700,
            fontSize: 14,
            cursor: "pointer",
            transition: "background 0.3s",
            minHeight: 48,
          }}
        >
          {saved ? "✓ Saved!" : "Save"}
        </button>

        <button
          onClick={onExport}
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: 10,
            border: "1px solid #3a3a5a",
            background: "#1c1c30",
            color: "#a89fef",
            fontWeight: 700,
            fontSize: 14,
            cursor: "pointer",
            minHeight: 48,
          }}
        >
          ↓ Export HTML
        </button>
      </div>
    </div>
  );
}
