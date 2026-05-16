import { useState } from "react";
import { DEFAULT_PROFILE } from "./constants/defaultprofile";
import { generateExportHTML } from "./utils/exportHTML";
import EditorSidebar from "./components/Sidebar/EditorSidebar";
import PreviewPanel from "./components/Preview/PreviewPanel";
import "./App.css";

export default function App() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [theme, setTheme] = useState("dark");
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  //Handlers
  const handleExport = () => {
    const html = generateExportHTML(profile, theme);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${profile.name.replace(/\s+/g, "_")}_portfolio.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };


  return (
    <>



 
      <div className="pb-layout">

    
        <div
          className={`pb-overlay${drawerOpen ? " is-visible" : ""}`}
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />

        {/* LEFT DRAWER: Editor sidebar */}
        <EditorSidebar
          drawerOpen={drawerOpen}
          onCloseDrawer={() => setDrawerOpen(false)}
          profile={profile}
          setProfile={setProfile}
          theme={theme}
          setTheme={setTheme}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          saved={saved}
          onSave={handleSave}
          onExport={handleExport}
        />

        {/* RIGHT: Live preview */}
        <PreviewPanel profile={profile} theme={theme} />

        <button
          className={`pb-fab${drawerOpen ? " drawer-open" : ""}`}
          aria-label="Open portfolio editor"
          onClick={() => setDrawerOpen(true)}
        >
          ✏︎ Edit Portfolio
        </button>
      </div>
    </>
  );
}
