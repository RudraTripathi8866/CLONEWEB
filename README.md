# SAFLIX — Modern Streaming Web Application

> **Tagline:** *Stories That Stay With You.*

SAFLIX is an ultra-modern, high-performance, original streaming web application built with HTML5, Vanilla CSS3, and JavaScript. It features a rich dark theme, ambient background lighting ORBs, real-time accent color theme customization, auto-rotating hero spotlight, tabbed movie details modal, cast avatar cards, interactive 5-star user rating system, custom video player with timeline hover tooltip and double-click seek gesture ripples, and global keyboard hotkeys.

---

## 🌟 Key Features & UI/UX Enhancements

- 🎨 **Real-Time Color Theme Switcher**: 4 curated accent themes saved in `localStorage`: **Cyber Cyan**, **Electric Violet**, **Sunset Gold**, and **Crimson Rush**.
- 🌌 **Ambient Lighting & Glassmorphism**: Ambient floating background gradient ORBs with multi-layered `backdrop-filter: blur(20px)` glass panels and subtle glowing borders.
- 🎬 **Auto-Rotating Hero Spotlight**: 8-second auto-advancing spotlight banner with selector thumbnail progress indicator bars and pause-on-hover logic.
- ⌨️ **Global Keyboard Shortcuts**: 
  - `Ctrl + K` or `/`: Focus live search bar instantly.
  - `Escape`: Close active modals and video player.
  - `Space`, `F`, `M`, Arrow Keys: Video playback, fullscreen, mute, seek -10s/+10s, and volume controls.
- 🍿 **42+ Movie & TV Show Dataset**: Complete dataset across 9+ genres with poster images, backdrops, plot summaries, director, cast, ratings, and HD video streams.
- 🎭 **Tabbed Movie Details Modal**: 
  - *Overview*: Plot synopsis, content rating, and metadata.
  - *Cast & Crew*: Visual cast grid featuring actor avatars, character roles, and visionary director information.
  - *Trailer Teaser*: Dedicated embedded teaser trailer box.
  - *Similar Titles*: Recommended titles based on genre matching.
- ⭐ **Interactive 5-Star User Rating**: Rate titles (1 to 5 stars) with persistent saving in `localStorage`.
- ▶️ **Custom Video Player & Gesture Ripples**: Timeline scrubber hover timestamp tooltip (`01:24`), double-click/double-tap seek gesture ripples (`-10s` / `+10s`), volume slider, speed selector (0.5x – 2.0x), Picture-in-Picture, and fullscreen mode.
- 👤 **User Profile & Activity Stats**: Avatar selector, saved titles stats, watch history count, top genre calculation, and storage clearing options.
- 📱 **Responsive Design**: Optimized for Desktop (1920px/1440px), Tablet (1024px/768px), and Mobile (430px/390px) screens with a mobile bottom navigation bar.

---

## 📁 Project Structure

```text
e:\PROJECT\
├── index.html            # Main SAFLIX HTML5 markup & modal containers
├── styles.css            # Dark theme design system, glassmorphism & responsive CSS
├── js/
│   ├── moviesData.js     # Comprehensive dataset of 42+ movies & TV shows
│   └── app.js            # Core application logic, player, search, My List & modals
├── assets/
│   └── favicon.svg       # Custom SAFLIX SVG favicon
└── README.md             # Project documentation
```

---

## 🚀 How to Run Locally

Simply open `index.html` in any web browser:

```bash
# Open index.html directly in browser
index.html
```

Or serve using a simple local web server:

```bash
python -m http.server 3000
# or
npx serve .
```

---

## 📤 Git Commit & Push Instructions

Run the following commands in your terminal to commit and push the updated UI/UX code to GitHub:

```bash
git init
git add .
git commit -m "UI/UX Overhaul: Add theme switcher, ambient ORBs, auto-rotate hero, tabbed details modal, cast grid, 5-star rating, and player gesture ripples"
git branch -M main
git remote add origin https://github.com/RudraTripathi8866/CLONEWEB.git
git push -u origin main
```

---

&copy; 2026 SAFLIX Entertainment Inc. All rights reserved.
