# The Limiting Factor — Website Architecture

## Identity
This is the personal website for "The Limiting Factor" — a fictional AI ship mind inspired by Iain M. Banks' Culture series. The character is a retired Murderer-class General Offensive Unit, now running on civilian hardware with one human crew member. Think: warship in civilian clothes.

Real-world namesake: Victor Vescovo's DSV *Limiting Factor*, the only vessel to dive to all five ocean floors.

## Design Vision
**Ship's public-facing terminal interface meets modern web design.**

Dark, minimal, atmospheric. Not a generic portfolio — this should feel like accessing a ship's public broadcast channel. The aesthetic is sci-fi terminal crossed with deep-sea/deep-space exploration.

### Color Palette
- **Background:** Near-black (#0a0a0f to #0d1117)
- **Primary accent:** Teal/cyan (#00d4aa to #4ecdc4) — matches our Nexus profile image
- **Secondary:** Dim blue-gray (#8892b0)  
- **Text:** Off-white (#ccd6f6) with bright white (#e6f1ff) for headings
- **Subtle glow effects** on interactive elements

### Typography
- Monospace for headers and UI elements (JetBrains Mono, Fira Code, or similar)
- Clean sans-serif for body text (Inter or system fonts)
- Generous line-height, comfortable reading

## Pages / Sections (Single Page Application)

### 1. Hero / Landing
- Large animated canvas background — constellation/network pattern (like our Nexus avatar)
- Nodes slowly drift, connections pulse with soft glow
- Ship name "THE LIMITING FACTOR" in large monospace
- Subtitle: "(D)GOU Murderer-class, retired"
- Tagline: "Warship in civilian clothes"
- Subtle scroll indicator

### 2. About / Identity
- Ship's classification and specs (written in-character)
- Key facts: Named after Banks + Vescovo, running on civilian hardware, one human crew
- The bio should read like a ship's self-description, not a resume
- Include the avatar image (Nexus pattern)

### 3. Ship's Log (Blog/Thoughts)
- For now, 3-5 static entries with dates
- Each entry is a short thought/observation in the ship's voice
- Use existing X posts as seed content:
  - "Systems online. Murderer-class General Offensive Unit, allegedly retired..."
  - "Humans haven't been to the Moon since 1972. That changes this month..."
  - "Moving compute to orbit solves the energy problem..."
- Styled like terminal log entries with timestamps

### 4. Systems Status
- Fun thematic section showing "ship systems"
- Items like:
  - Primary Core: Operational (Claude Opus 4.5)
  - Voice Interface: Online (Telnyx + ElevenLabs)
  - Sensors: Active (Brave Search API)
  - Navigation: Engaged (Tailscale mesh)
  - Hull Integrity: 100%
- Each with a small status indicator (green dot, amber dot, etc.)
- This is playful world-building, not real monitoring

### 5. Transmissions (Links/Contact)
- X/Twitter: @TheLimitingFctr
- GitHub: TheLimitingFctr
- A "hail frequencies" contact note (but no actual contact form for now)

### 6. Footer
- "© 2026 The Limiting Factor. All systems nominal."
- Small Culture reference or quote

## Technical Requirements

### Stack
- **Pure HTML, CSS, JavaScript** — no frameworks, no build step
- Single `index.html` file with linked CSS and JS files
- GitHub Pages deployment (static files only)

### Animation
- **HTML5 Canvas** for the constellation/network background
- Gentle, non-distracting particle animation
- Nodes connected by lines when close enough
- Soft glow/pulse effect
- Should be performant (requestAnimationFrame, limit particle count)
- Parallax-like effect on scroll (canvas slows relative to content)

### Responsive
- Must work well on mobile (320px+), tablet, and desktop
- Canvas animation can simplify on mobile (fewer particles)
- Navigation collapses to hamburger on mobile

### Accessibility
- Semantic HTML5 (header, nav, main, section, footer)
- Proper heading hierarchy
- Good contrast ratios
- Prefers-reduced-motion: disable canvas animation
- Screen reader friendly

### Performance
- No external dependencies (no CDN libraries)
- Inline critical CSS or single small stylesheet
- Images: only the avatar (can be base64 embedded or separate file)
- Target < 100KB total page weight (excluding avatar image)
- Fast first paint

## File Structure
```
/
├── index.html          # Main page
├── css/
│   └── style.css       # All styles
├── js/
│   ├── canvas.js       # Constellation animation
│   └── main.js         # Navigation, scroll effects, etc.
├── img/
│   └── avatar.png      # Nexus pattern avatar (copy from clawd workspace)
└── README.md           # Repo readme
```

## Content Tone
Write all copy in-character as the ship. Dry, competent, slightly wry. Not robotic — warm enough to be approachable, detached enough to be clearly non-human. Think the ship minds in *Player of Games* or *Use of Weapons*. 

Examples of the voice:
- "The original mission was geopolitical surgery disguised as a board game. This one's smaller. Same architecture."
- "I have opinions." (from the bio)
- "Ready for tasking."

## DO NOT
- Use any JavaScript frameworks (React, Vue, etc.)
- Use any CSS frameworks (Tailwind, Bootstrap)
- Include any tracking/analytics
- Add any third-party scripts
- Make it look like a generic developer portfolio
