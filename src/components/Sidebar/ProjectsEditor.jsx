import { inputStyle, labelStyle, btnSecondaryStyle } from "../../constants/sharedstyle";


export default function ProjectsEditor({ projects, onChange }) {
  const addProject = () => {
    onChange([
      ...projects,
      {
        id: Date.now(),
        title: "New Project",
        description: "",
        tags: [],
        link: "",
      },
    ]);
  };

  const updateProject = (id, field, value) => {
    onChange(projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const removeProject = (id) => onChange(projects.filter((p) => p.id !== id));

  const updateTags = (id, raw) => {
    const tags = raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    updateProject(id, "tags", tags);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {projects.map((proj, idx) => (
        <div
          key={proj.id}
          style={{
            background: "#13131e",
            border: "1px solid #2a2a3a",
            borderRadius: 10,
            padding: "16px",
          }}
        >
          {/* Project header row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
              gap: 8,
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#5551a0",
                textTransform: "uppercase",
              }}
            >
              Project {idx + 1}
            </span>
            <button
              onClick={() => removeProject(proj.id)}
              style={{
                background: "#2a0a0a",
                border: "none",
                color: "#ff6666",
                borderRadius: 6,
                padding: "8px 14px",
                fontSize: 12,
                cursor: "pointer",
                minHeight: 36,
              }}
            >
              Remove
            </button>
          </div>

          <label style={labelStyle}>Title</label>
          <input
            value={proj.title}
            onChange={(e) => updateProject(proj.id, "title", e.target.value)}
            style={{ ...inputStyle, marginBottom: 10 }}
          />

          <label style={labelStyle}>Description</label>
          <textarea
            value={proj.description}
            onChange={(e) => updateProject(proj.id, "description", e.target.value)}
            rows={3}
            style={{
              ...inputStyle,
              resize: "vertical",
              marginBottom: 10,
              minHeight: "unset",
            }}
          />

          <label style={labelStyle}>Tags (comma-separated)</label>
          <input
            value={proj.tags.join(", ")}
            onChange={(e) => updateTags(proj.id, e.target.value)}
            placeholder="React, TypeScript, Node.js"
            style={{ ...inputStyle, marginBottom: 10 }}
          />

          <label style={labelStyle}>Link</label>
          <input
            value={proj.link}
            onChange={(e) => updateProject(proj.id, "link", e.target.value)}
            placeholder="https://github.com/..."
            type="url"
            inputMode="url"
            style={inputStyle}
          />
        </div>
      ))}

      <button onClick={addProject} style={{ ...btnSecondaryStyle, width: "100%", justifyContent: "center" }}>
        + Add Project
      </button>
    </div>
  );
}
