# Mahadi Hasan — Updated Portfolio Website

A fast, responsive, zero-dependency personal portfolio built with pure **HTML5, CSS3, and vanilla JavaScript**.

## What Was Upgraded
- **Performance:** Removed jQuery, OwlCarousel, Typed.js, Waypoints, and Font Awesome CDN payloads. Replaced icons with inline SVGs and optimized all images from **~5.5 MB → ~194 KB** (96.5% smaller WebP files).
- **Updated Skills & Positioning:** Highlighted HTML, CSS, JavaScript, Python, AI Automation (n8n, AI agents, LLMs), Firebase, WordPress, visual design, and digital marketing basics.
- **New Sections & Features:**
  - Dark / Light theme toggle (saved in `localStorage`)
  - Working Ability / Services & 3-step workflow strip
  - Filterable Skills matrix with scroll-triggered progress bars
  - Filterable Completed Projects grid with an interactive Project Details modal
  - Dedicated **My Goal & Vision** section with roadmap timeline
  - Validated Contact Form with character counter, Copy Email button, and `mailto:` launch
  - Footer social media icon links (Facebook, Instagram, GitHub, LinkedIn, X, YouTube)

## Quick Customization Checklist
1. **Update placeholder social URLs** in `index.html` (search for `TODO:` in the footer):
   - LinkedIn (`https://linkedin.com/in/yourprofile`)
   - X / Twitter (`https://x.com/yourprofile`)
   - YouTube (`https://youtube.com/@yourchannel`)
2. **Optional live form inbox:** Replace the `mailto:` handler in `script.js` with a free service like [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) if hosting on GitHub Pages or Netlify.
3. **Preview locally:** Open `index.html` directly in any browser or run `python -m http.server 8000`.
