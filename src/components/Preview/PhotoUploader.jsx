import { useRef } from "react";
import { btnSecondaryStyle } from "../../constants/sharedstyle";

export default function PhotoUploader({ photo, name, onChange }) {
  const fileRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
      {/* Avatar preview */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          background: photo ? "transparent" : "#2a2a4a",
          border: "2px solid #4a45a0",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {photo ? (
          <img
            src={photo}
            alt="avatar"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <span style={{ fontSize: 24, color: "#a78bfa" }}>
            {name?.charAt(0) || "?"}
          </span>
        )}
      </div>

      {/* Upload / clear buttons — wrap on narrow screens */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button
          onClick={() => fileRef.current.click()}
          style={btnSecondaryStyle}
        >
          Upload Photo
        </button>
        {photo && (
          <button
            onClick={() => onChange("")}
            style={{
              ...btnSecondaryStyle,
              background: "#2a0a0a",
              color: "#ff8080",
              borderColor: "#4a1a1a",
            }}
          >
            Remove
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="user"
          style={{ display: "none" }}
          onChange={handleFile}
        />
      </div>
    </div>
  );
}
