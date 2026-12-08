# Shagun Dry Fruits — Design Specification & Architecture Blueprint

## Inspiration Analysis (`https://henrietta.wearetattoodigital.com/`)

This blueprint documents the structural, visual, typographic, and interactive patterns inspected from `henrietta.wearetattoodigital.com` and maps each pattern directly to **Shagun Dry Fruits** (by **Vinod Trading Company**, Jaipur).

---

### 1. Layout & Structural Rhythm
- **Header & Navigation**:
  - *Inspiration*: Floating translucent header container (`.header-contaner`, `height: 65px`, `border-radius: 5px`, `backdrop-filter: blur(5px)`), hairline vertical dividers (`.header-divider`) separating navigation links, centered/prominent brand identity, and animated 3-line burger icon (`top`, `middle`, `bottom`) on mobile (`<= 991px`).
  - *Shagun Adaptation*: Sticky floating 3-zone header (`top: 12px`, `max-width: 1240px`, `height: 68px`, `border-radius: 10px`) transitioning smoothly from airy translucent ivory (`rgba(250, 246, 238, 0.86)`) to solid frosted ivory (`#FAF6EE`) with soft shadow on scroll. Single-line wordmark left (`Shagun Dry Fruits`), 5 divided navigation links center (`Home`, `Products`, `About`, `FAQ`, `Contact`), and primary `Cart (0)` button right.
- **Section Order (Homepage)**:
  1. **Hero Stage**: Oversized editorial headline (`"Premium Dry Fruits from Jaipur"`), dual CTAs (`Explore Products` + `Contact Us`), interactive mouse-parallax botanical nut silhouettes in the background, elevated duo showcase of original Shagun Cashew & Almond packaging (uncropped), and a bottom full-width continuous horizontal **Marquee Ticker** framed by hairline dividers.
  2. **Curved Scroll-Velocity Ribbon & Heritage Standards**: Curved SVG `<textPath>` ribbon responding to scroll velocity (inspired by Henrietta's `.hn-marquee-outer`), followed by a 4-column wholesale/craft standards row.
  3. **Vertically Stacked Product Showcase (`#products`)**: Inspired by Henrietta's one-flavor-at-a-time editorial storytelling (`.hp-section-2`). Displays all **8 Shagun cashew & almond varieties** one at a time, stacked vertically in raised ivory-white showcase cards with alternating desktop alignment, editorial index (`01`–`08`), full uncropped Shagun packaging photo, pack size, description, `"Price on request"`, and `"Add to Cart"` button.
  4. **Frequently Asked Questions (`#faq`)**: Clean expandable vanilla JS accordion covering pack sizes, wholesale pricing, freshness, and Jaipur supply hours.
  5. **About Shagun & Our Vision (`#about`)**: Positioned near the bottom of the homepage with generous breathing room, 2010 -> 2020 milestones, and the exact brand & vision narratives.
  6. **Contact & Trade Enquiry (`#contact`)**: Inspired by Henrietta's closing shelf CTA (`.hp-section-6`) with circular magnetic seal CTA, Jaipur business address, clickable phone & email, Monday–Saturday 11 am–7 pm hours, and trade enquiry form.
  7. **Framed Editorial Footer**: Inspired by Henrietta's `.footer-wrapper` — inset rounded editorial block (`margin: 0 16px 16px`, `border-radius: 14px`) in deep forest green featuring a centered large display brand title (`SHAGUN DRY FRUITS`), hairline-divided links, and quiet copyright.
- **Spacing Scale & Max-Widths**:
  - Content container: `max-width: 1200px` (`900px`–`1200px` desktop baseline at 1440px viewport), horizontal padding `20px` (mobile) to `32px` (desktop).
  - Section vertical rhythm: `72px`–`104px` on desktop, `52px`–`64px` on mobile.
  - Card inner padding: `24px` (mobile) to `44px` (desktop), ensuring outer container padding >= inner child spacing.

---

### 2. Typography
- **Inspiration Font Roles**: Oversized expressive display headings (`Sink` / `Changa One`), handcrafted marquee accents (`Thedodgerinky`), and crisp UI copy.
- **Shagun Free Google Fonts Match (2-Font Discipline)**:
  - **Display & Headings**: `'Playfair Display', Georgia, serif`
    - Hero `H1`: `clamp(2.5rem, 5.4vw, 4.75rem)`, weight `700`, `line-height: 1.02`, `letter-spacing: -0.025em`, `text-wrap: balance`.
    - Section `H2`: `clamp(1.85rem, 3.2vw, 2.85rem)`, weight `600`, `line-height: 1.12`, `letter-spacing: -0.02em`.
    - Product `H3`: `clamp(1.45rem, 2.2vw, 2rem)`, weight `600`, `line-height: 1.18`.
  - **Body & UI Controls**: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif`
    - Body Prose: `16px`, weight `400`, `line-height: 1.65`, measure capped at `65ch`.
    - Controls & Nav Links: `14px`, weight `500`–`600`, single-line (`white-space: nowrap`), tabular numerals (`font-variant-numeric: tabular-nums`) for counts and indices.
    - Quiet Metadata: `13px`, weight `500`, clean unboxed text with `·` separators (zero pill clutter).

---

### 3. Color Palette (Exact Hex Tokens)
Adapted from Henrietta's high-contrast warm-cream + bold-accent editorial system into Shagun's packaging-inspired ivory, deep forest green, and subtle antique gold:

| Role | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Warm Ivory Canvas (60%)** | `#FAF6EE` | Page background canvas |
| **Warm Parchment Surface** | `#F2EBDD` | Header bar, marquee track, subtle alternating bands |
| **Raised Card Surface (30%)** | `#FFFDF8` | Elevated product cards, modals, cart drawer |
| **Deep Forest Green (10% Accent)** | `#11392B` | Primary CTAs, brand crest accents, footer card, active filter states |
| **Forest Green Hover** | `#0A261C` | Primary button hover & active press state |
| **Botanical Deep Sage** | `#1E5240` | Secondary green accents & link hovers |
| **Antique Gold Detail** | `#B88E2F` | Hairline accents, editorial index numbers, circular seal rings, subtle highlights |
| **Soft Champagne Gold** | `#E6CF8B` | Gold typography accents on deep forest-green surfaces |
| **Primary Ink** | `#1B2420` | Headings & primary text (contrast ratio > 13:1 on `#FAF6EE`) |
| **Muted Body Ink** | `#4D5953` | Descriptions & secondary copy (contrast ratio > 6.5:1 on `#FAF6EE`) |
| **Hairline Border** | `rgba(17, 57, 43, 0.14)` | Section dividers & subtle card outlines |
| **Gold Hairline** | `rgba(184, 142, 47, 0.35)` | Marquee borders & decorative accents |
| **Raised Card Shadow** | `0 14px 36px rgba(17, 57, 43, 0.08)` | Soft raised card depth |

---

### 4. Imagery Style
- **Zero-Crop Packaging Presentation**: All 8 Shagun Dry Fruits packs (pouches & boxes) use `object-fit: contain` inside generous studio frames (`#FFFFFF` subtle studio pedestal inside `#FFFDF8` card) with padding so every corner of the Shagun label, vacuum-pack sash, and net weight stays 100% visible without clipping.
- **Border Radius & Depth**: Consistent `14px` outer card radius, `10px` inner media frame radius (`r_inner = r_outer - padding` harmony), soft directional floor shadow, and gentle `scale(1.03)` + `-4px` lift on card hover.
- **Hero Duo Composition**: Features the original Shagun Cashew pouch (`shagun-cashew-pouch.webp`) and Shagun California Almonds pouch (`shagun-california-almonds-pouch.webp`) side-by-side with subtle layered depth and ambient floating nut/leaf silhouettes behind.

---

### 5. Animations & Interactions (Vanilla JS + CSS)
All motion strictly animates compositor-only properties (`transform`, `opacity`), obeys `prefers-reduced-motion: reduce`, and keeps routine hover/button feedback within `150ms–200ms`:
- **Page-Load Sequence**: Staggered upward reveal (`cubic-bezier(0.16, 1, 0.3, 1)`, `0.65s`) of Hero eyebrow, split-word display headline, subtitle, CTAs, and hero packaging duo.
- **Header Scroll Transition**: Smoothly adds `.is-scrolled` past `36px` scroll offset for solid frosted surface + elevation shadow.
- **Staggered Link Hover**: Henrietta-style roll-up text duplication on desktop nav links (`180ms` ease-out).
- **Hero Mouse Parallax & Floating Field**: Smooth lerp (`0.08` factor) + gentle sinusoidal ambient drift on background almond & cashew SVG silhouettes (`data-parallax="scene"`), inspired directly by Henrietta's `.peanuts-overlay`.
- **Infinite Horizontal Marquee**: Seamless dual-track CSS keyframe loop (`26s linear infinite`), pauses gently on hover.
- **Curved SVG Scroll-Velocity Ribbon**: Vanilla JS scroll listener updates `<textPath startOffset>` with momentum + friction (`0.94`), inspired by Henrietta's `#hn-tp` curved ribbon.
- **Scroll Reveals**: `IntersectionObserver` (`threshold: 0.12`) triggers smooth `opacity` + `translateY(24px -> 0)` entrance on each vertically stacked product card and section.
- **Magnetic Circular Seal CTA**: Subtle pointer-follow magnetic pull (`max 12px`) on the circular `"Enquire Now"` seal in the Contact section (inspired by Henrietta's `.button-v-1`).
- **Interactive Modules**: Persistent `localStorage` Demo Cart Drawer, clearly labeled Demo Checkout Modal (zero payment fields), FAQ Accordion, Category Filters, and Preset Demo Support Chat Widget.

---

### 6. Responsive Breakpoints
Mirroring Henrietta's responsive breakpoints:
- **Desktop (`>= 992px`)**: Full 3-zone header with horizontal nav links, 2-column hero split, alternating 2-column horizontally laid-out single-product vertical stack cards, 2-column About/Contact splits, 3-column framed footer nav.
- **Tablet (`<= 991px`)**: Collapses center nav into smooth animated burger menu drawer, hero stacks cleanly with generous padding, product cards switch to clean single-column stacked presentation (`image top`, `details bottom`), sticky header stays compact (`<= 12%` viewport height).
- **Mobile (`<= 767px`)**: Single-column layout throughout, touch targets `>= 44px`, full-width action buttons, compact marquee typography, bottom-sheet style cart drawer and chat popover.
- **Small Mobile (`<= 479px`)**: Refined display heading scale (`2.15rem`), tight `16px` horizontal gutters, crisp uncropped product photos centered at `260px` max height.
