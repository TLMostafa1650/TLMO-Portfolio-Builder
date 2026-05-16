import { useState } from "react";
import { inputStyle, btnSecondaryStyle } from "../../constants/sharedstyle";


export default function SkillsEditor({ skills, onChange }) {
  const [input, setInput] = useState("");

  const addSkill = () => {
    const val = input.trim();
    if (val && !skills.includes(val)) {
      onChange([...skills, val]);
    }
    setInput("");
  };

  const removeSkill = (skill) => onChange(skills.filter((s) => s !== skill));

  return (
    <div>
      {/* Skill tag list */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
        {skills.map((skill) => (
          <span
            key={skill}
            style={{
              background: "#252535",
              color: "#c4b8f8",
              padding: "6px 12px",
              borderRadius: 100,
              fontSize: 13,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              minHeight: 36,
            }}
          >
            {skill}
            <button
              onClick={() => removeSkill(skill)}
              aria-label={`Remove ${skill}`}
              style={{
                background: "none",
                border: "none",
                color: "#7770a0",
                cursor: "pointer",
                padding: "0 2px",
                fontSize: 16,
                lineHeight: 1,
                minWidth: 24,
                minHeight: 24,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ×
            </button>
          </span>
        ))}
      </div>

      {/* Input row — stacks vertically on very narrow screens */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addSkill()}
          placeholder="Add a skill & press Enter"
          style={{ ...inputStyle, flex: "1 1 160px" }}
        />
        <button onClick={addSkill} style={btnSecondaryStyle}>
          Add
        </button>
      </div>
    </div>
  );
}
