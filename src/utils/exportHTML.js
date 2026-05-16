import { THEMES } from "../constants/theme";

export function generateExportHTML(profile, theme) {
  const t = THEMES[theme];

  const projectsHTML = profile.projects
    .map(
      (p) => `
    <div class="project-card">
      <div class="project-header">
        <h3>${p.title}</h3>
        <a href="${p.link}" target="_blank" rel="noopener">↗</a>
      </div>
      <p>${p.description}</p>
      <div class="tags">${p.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
    </div>`,
    )
    .join("");

  const skillsHTML = profile.skills
    .map((s) => `<span class="skill-tag">${s}</span>`)
    .join("");

  const photoHTML = profile.photo
    ? `<img src="${profile.photo}" alt="${profile.name}" class="avatar" />`
    : `<div class="avatar-placeholder">${profile.name.charAt(0)}</div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${profile.name} — Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@400;700&family=Outfit:wght@400;500;600&family=Bebas+Neue&family=Space+Mono&family=Cormorant+Garamond:wght@400;600&family=Nunito:wght@400;600&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: ${t.bg};
      --surface: ${t.surface};
      --text: ${t.text};
      --subtext: ${t.subtext};
      --accent: ${t.accent};
      --accent-light: ${t.accentLight};
      --border: ${t.border};
      --card-bg: ${t.cardBg};
      --tag-bg: ${t.tagBg};
      --tag-text: ${t.tagText};
      --font: ${t.font};
      --body-font: ${t.bodyFont};
    }
    body { background: var(--bg); color: var(--text); font-family: var(--body-font); min-height: 100vh; }
    .container { max-width: 860px; margin: 0 auto; padding: clamp(32px, 8vw, 60px) clamp(16px, 5vw, 24px); }
    .hero { display: flex; gap: 24px; align-items: center; margin-bottom: clamp(36px, 8vw, 56px); flex-wrap: wrap; }
    .avatar { width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid var(--accent); }
    .avatar-placeholder { width: 80px; height: 80px; border-radius: 50%; background: var(--accent); color: var(--surface); display: flex; align-items: center; justify-content: center; font-size: 36px; font-family: var(--font); font-weight: 700; flex-shrink: 0; }
    .hero-text h1 { font-family: var(--font); font-size: clamp(1.8rem, 6vw, 3rem); line-height: 1.1; color: var(--text); }
    .hero-text .title { color: var(--accent); font-family: var(--body-font); font-size: clamp(0.75rem, 2.5vw, 1rem); font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; margin: 8px 0; }
    .bio { color: var(--subtext); line-height: 1.7; font-size: clamp(0.85rem, 2.5vw, 1rem); }
    .contact-links { display: flex; gap: 12px; margin-top: 16px; flex-wrap: wrap; }
    .contact-links a { color: var(--accent); font-size: clamp(0.75rem, 2vw, 0.85rem); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 0.2s; }
    .contact-links a:hover { border-color: var(--accent); }
    section { margin-bottom: clamp(36px, 8vw, 52px); }
    .section-title { font-family: var(--font); font-size: clamp(1.2rem, 4vw, 1.6rem); margin-bottom: 16px; position: relative; padding-bottom: 12px; }
    .section-title::after { content: ''; position: absolute; bottom: 0; left: 0; width: 40px; height: 2px; background: var(--accent); }
    .skills-grid { display: flex; flex-wrap: wrap; gap: 8px; }
    .skill-tag { background: var(--tag-bg); color: var(--tag-text); padding: 6px 14px; border-radius: 100px; font-size: clamp(0.75rem, 2vw, 0.85rem); font-weight: 500; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 16px; }
    .project-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; padding: clamp(16px, 4vw, 24px); transition: transform 0.2s, box-shadow 0.2s; }
    .project-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
    .project-header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px; gap: 8px; }
    .project-header h3 { font-family: var(--font); font-size: clamp(0.95rem, 3vw, 1.1rem); }
    .project-header a { color: var(--accent); font-size: 1.2rem; text-decoration: none; flex-shrink: 0; }
    .project-card p { color: var(--subtext); font-size: clamp(0.8rem, 2.2vw, 0.9rem); line-height: 1.6; margin-bottom: 14px; }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .tag { background: var(--tag-bg); color: var(--tag-text); padding: 3px 10px; border-radius: 100px; font-size: clamp(0.65rem, 1.8vw, 0.75rem); }
    footer { border-top: 1px solid var(--border); padding-top: 24px; text-align: center; color: var(--subtext); font-size: clamp(0.75rem, 2vw, 0.85rem); }
  </style>
</head>
<body>
  <div class="container">
    <div class="hero">
      ${photoHTML}
      <div class="hero-text">
        <h1>${profile.name}</h1>
        <div class="title">${profile.title}</div>
        <p class="bio">${profile.bio}</p>
        <div class="contact-links">
          ${profile.email ? `<a href="mailto:${profile.email}">${profile.email}</a>` : ""}
          ${profile.github ? `<a href="https://${profile.github}" target="_blank">${profile.github}</a>` : ""}
          ${profile.website ? `<a href="https://${profile.website}" target="_blank">${profile.website}</a>` : ""}
        </div>
      </div>
    </div>
    ${profile.skills.length ? `<section><h2 class="section-title">Skills</h2><div class="skills-grid">${skillsHTML}</div></section>` : ""}
    ${profile.projects.length ? `<section><h2 class="section-title">Projects</h2><div class="projects-grid">${projectsHTML}</div></section>` : ""}
    <footer>Built with TLMO'S Portfolio Builder · ${new Date().getFullYear()}</footer>
  </div>
</body>
</html>`;
}
