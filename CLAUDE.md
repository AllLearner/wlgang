# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for an AI Data Engineer, showcasing data synthesis projects for LLM training. Pure static site (HTML/CSS/JS) deployed on GitHub Pages.

**Live site**: https://alllearner.github.io/wlgang/

## Architecture

### Page Structure

- `index.html` — Single-page site with anchor navigation (#hero, #projects, #skills)
- `project-detail.html` — Dynamic detail page, loads project via URL param `?id=<project-id>`
- `style.css` — Shared styles for all pages
- `main.js` — Shared logic: project data, canvas animations, page initialization

### Key Design Patterns

**Project Data Model** (`main.js` WORKS array):
```javascript
{
  id: 'sft',              // URL identifier
  title: '...',           // Display name
  desc: '...',            // Full description
  tag: 'sft',             // CSS class suffix
  tagLabel: 'SFT',        // Display label
  tech: ['...'],          // Tech stack array
  year: '2025-2026',      // Time period
  draw: functionName      // Canvas animation function
}
```

**Canvas Animation System**:
- Each project has a custom `draw(ctx, w, h, t)` function
- Animations run in `requestAnimationFrame` loop
- Canvas elements auto-resize with viewport
- Gallery cards and detail page hero both use same draw functions

**Navigation**:
- Navbar uses anchor links (`#hero`, `#projects`, `#skills`) for smooth scrolling
- Project cards click → navigate to `project-detail.html?id=<id>`
- Detail page "返回" button → `index.html#projects`

## Development

### Local Preview

```bash
# Start dev server (any static server works)
npx serve .
# or
python -m http.server 3456
```

Open http://localhost:3456

### Adding a New Project

1. Add entry to `WORKS` array in `main.js` with unique `id`
2. Create canvas animation function (see existing `dataFlowNetwork`, `personaGraph`, etc.)
3. Add CSS tag style in `style.css` (`.tag-<tag>` class)
4. Test: click card → detail page should load with correct data

### Modifying Canvas Animations

All draw functions follow signature: `function name(ctx, w, h, t)`
- `ctx`: 2D canvas context
- `w`, `h`: canvas dimensions (logical pixels)
- `t`: time in seconds (from `performance.now() / 1000`)

Animations should:
- Clear/fill background each frame
- Use theme colors from CSS variables (cyan: `#00f0ff`, magenta: `#ff2d6b`, etc.)
- Keep performance reasonable (avoid heavy computation per frame)

### Styling Conventions

- Dark theme with grain overlay
- Monospace font: JetBrains Mono (fallback: Consolas, Monaco)
- Display font: Sora (fallback: system-ui)
- Color palette defined in CSS `:root` variables
- Tag colors match project categories (sft=cyan, rlhf=magenta, etc.)

## Deployment

Deployed via GitHub Pages from `main` branch root.

**Deploy workflow**:
1. Make changes locally
2. Test with local server
3. Commit and push to `main`
4. GitHub Pages auto-deploys in 1-2 minutes

**No build step required** — pure static files.

## Content Updates

To update personal info, skills, or project descriptions:
- Hero section: `index.html` lines 12-36
- About section: `index.html` lines 38-54
- Skills matrix: `index.html` lines 63-111
- Project data: `main.js` WORKS array (lines 1-62)
