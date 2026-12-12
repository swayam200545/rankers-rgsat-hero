# RANKERS — RGSAT Responsive Hero Section

A clean, fresher-friendly hero section built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** matching the RANKERS launch period aesthetic.

## Project Files
- `index.html` — Navbar, Hero heading/description, course pills (`JEE`, `NEET`, `UPSC`, `Digital SAT`, `GRE`, `IELTS`, `and 20+ more`), CTA buttons, Official launch countdown banner, three feature cards, and registration modal.
- `styles.css` — Organized into 8 clear sections with deep navy launch theme, Flexbox, CSS Grid, and `@media (max-width: 768px)` responsive rules.
- `script.js` — Mobile menu toggle, interactive course pills, live countdown timer (`setInterval` targeting `June 14, 2027 at 11:53 AM IST`), and CTA registration modal.

## How to Explain in Interview
1. **Course Pills & CTA:** Clicking any course pill updates the active pill state and syncs the selected exam in both the hero text and modal.
2. **Live Countdown:** Uses `new Date("2027-06-14T11:53:00+05:30").getTime() - Date.now()` inside `setInterval(..., 1000)` to calculate `Days`, `Hours`, `Mins`, and `Secs` in real time.
3. **Responsive Design:** Uses CSS Grid (`repeat(3, 1fr)` on desktop → `1fr` on mobile) for the 3 feature cards, and `flex-direction: column` on the launch countdown banner below `768px`.
