# Design System Strategy: Digital Asset Protection for Sports Media

## 1. Overview & Creative North Star
### The Creative North Star: "The Obsidian Shield"
In the high-stakes arena of Sports Media, digital assets are as valuable as the athletes themselves. This design system moves away from the "utility-first" look of standard fintech, adopting an editorial, high-tech aesthetic titled **The Obsidian Shield**. 

The system is built on the tension between **Absolute Security** (deep, immutable dark surfaces) and **Electric Intelligence** (vibrant, neon-infused data points). We break the traditional grid-template feel through intentional asymmetry: large-scale serif typography juxtaposed with ultra-refined sans-serif labels, and floating glassmorphic modules that appear to hover over a void. This is not just a dashboard; it is a command center.

---

## 2. Colors
Our palette is rooted in deep space, utilizing the Material Design convention to create a sophisticated, high-contrast environment.

- **Primary & Vibrancy:** The `primary` (#81ecff) and `secondary` (#a68cff) tokens are our "Electric" accents. Use these sparingly for critical status indicators, active states, and high-priority call-to-actions.
- **Tonal Depth:** The core of the experience lives in the `surface` (#0d0e11) and its container variants.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section off content. Traditional borders create visual noise that disrupts the "Obsidian" feel. Boundaries must be defined solely through:
1.  **Background Shifts:** Placing a `surface-container-high` card on a `surface` background.
2.  **Tonal Transitions:** Using the `surface-container-low` for large section backgrounds to subtly differentiate from the global `background`.

### The "Glass & Gradient" Rule
To achieve a premium, custom feel, use Glassmorphism for floating overlays. Apply a semi-transparent `surface-container-highest` with a 20px-40px backdrop blur. 
**Signature Textures:** For primary action buttons or hero data visualizations, use a linear gradient transitioning from `primary` (#81ecff) to `primary-container` (#00e3fd) at a 135-degree angle. This adds "soul" and a sense of liquid intelligence.

---

## 3. Typography
The typography system is an editorial blend of tradition and modernity, reflecting the authoritative nature of sports media and the speed of digital protection.

- **Display & Headlines (`notoSerif`):** Used for high-level messaging and section titles. The serif choice conveys "The Curator"—an authoritative, established presence. Use `display-lg` for hero stats and `headline-md` for primary module titles.
- **Body & Labels (`manrope`):** A high-tech sans-serif used for all functional data. It is engineered for legibility at high speeds. 
- **The Hierarchy:** By pairing the "Classic" serif with the "Technical" sans-serif, we communicate that this platform is both a trusted institution and a cutting-edge technological powerhouse.

---

## 4. Elevation & Depth
Depth is not a drop shadow; it is a physical layering of light and glass.

- **The Layering Principle:** Stacking determines importance. 
    - Base: `background` (#0d0e11)
    - Sections: `surface-container-low` (#121316)
    - Content Cards: `surface-container-high` (#1e2023)
    - Hover States/Modals: `surface-container-highest` (#24262a)
- **Ambient Shadows:** For floating elements, use a shadow with a 40px-60px blur, 4% opacity, using the `on-surface` color. It should feel like a soft glow rather than a dark stain.
- **The "Ghost Border" Fallback:** If a container sits on a background of the same color, use the `outline-variant` token at **15% opacity**. This creates a "hairline" edge that is felt rather than seen.
- **Backdrop Blurs:** Any element using `surface-tint` or glassmorphic containers must utilize a `blur(12px)` to maintain legibility of the "Obsidian" depth beneath it.

---

## 5. Components

### Buttons
- **Primary:** Gradient fill (`primary` to `primary-container`). White `on-primary` text. No border. `rounded-md` (0.75rem).
- **Secondary:** `surface-container-highest` background with a `primary` "Ghost Border."
- **Tertiary:** Ghost button. `primary` text, no background. Use for low-emphasis actions like "Cancel" or "Learn More."

### Cards & Lists
- **The Card Rule:** Strictly forbid divider lines. Separate list items using vertical white space (using the 1.5rem `xl` scale) or by alternating background tints between `surface-container-low` and `surface-container-highest`.
- **Media Cards:** For sports assets, use a `rounded-lg` (1rem) corner. The footer of the card should be a glassmorphic blur overlaying the bottom 20% of the image.

### Input Fields
- **Default State:** `surface-container-high` background with a subtle `outline-variant` at 20% opacity.
- **Focus State:** `primary` (#81ecff) ghost border with a subtle outer glow (0px 0px 8px `primary` at 20% opacity).
- **Error State:** Use `error_dim` (#d7383b) for text and a `surface-container-highest` background to ensure high-tech urgency.

### Asset Protection Chips
- Small, `rounded-full` elements using `secondary_container` for "Protected" status and `tertiary_container` for "At Risk" alerts. Use `label-sm` for the internal text.

---

## 6. Do's and Don'ts

### Do
- **DO** use generous white space. High-end design breathes.
- **DO** use `secondary` (#a68cff) for secondary data points like "Time Remaining" or "Asset Metadata" to distinguish them from "Active Action" teal.
- **DO** utilize `notoSerif` for large numbers in data dashboards to give them a "Financial Editorial" weight.
- **DO** overlap elements (e.g., a glass card overlapping a serif headline) to create a sense of three-dimensional space.

### Don't
- **DON'T** use 100% white (#ffffff). Use `on-surface` (#ebeaee) to prevent eye strain in dark environments.
- **DON'T** use standard 1px borders or horizontal rules (`<hr>`). Use the elevation tokens instead.
- **DON'T** use high-opacity shadows. If a shadow is obvious, it is too heavy.
- **DON'T** mix the serif font into body copy. Keep `notoSerif` strictly for headlines and "Hero" data.