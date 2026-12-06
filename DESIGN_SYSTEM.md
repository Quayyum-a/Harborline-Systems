# Harborline Systems design system

## Brand and positioning

Harborline Systems builds software, digital products, AI-powered solutions and business automation for businesses, and provides confidential white-label engineering capacity to digital agencies. The website should make both audiences and the next step clear without unsupported proof or inflated claims.

Primary homepage headline: “We build the software that moves your business forward.” Supporting copy explains the business and agency offers directly. Use practical calls to action such as “Build a solution with us” and “Explore agency partnerships.”

Keep commercial facts unchanged. Published prices, included hours, exclusions, delivery terms and the “Payment coming soon” checkout status must remain accurate. Do not add client relationships, adoption, revenue, testimonials, performance results, deployments or other unverified claims. Product work must retain its prototype or work-in-progress status.

## Visual direction

Premium, minimal software engineering, informed by the clarity, confidence and restraint of high-quality product sites without copying another brand's layout, wording or graphics. Use generous whitespace, precise alignment, strong hierarchy, a calm reading rhythm and a direct route to action.

The main design language includes two deliberate CSS 3D treatments:

1. The home hero presents a layered conceptual systems model: software, APIs and integrations, AI and automation, and cloud foundations. It is an original HTML/CSS composition, explicitly described as conceptual rather than a deployed customer system. Its perspective and gentle floating motion are decorative; the headline and service copy carry the meaning without animation.
2. Audience pathways and homepage capability tiles use offset backing planes, perspective and restrained hover/focus lift to give the key offers physical depth. Their text and links remain in ordinary document flow, and the cards remain understandable without pointer interaction.

Do not add a large 3D engine for these effects. Avoid excessive gradients, neon borders, generic AI images, stock laptop photography in the homepage hero, or decoration that obscures service information or calls to action. Existing photography outside the hero must remain identified as illustrative where relevant.

## Palette and typography

The live tokens are maintained in `src/styles.css`.

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#F5F7F5` | Main canvas and header |
| Bright paper | `#FFFFFF` | Raised content surfaces |
| Ink | `#171B19` | Main text and dark contact/footer fields |
| Ink soft | `#353C38` | Secondary strong text |
| Slate | `#69736D` | Body copy and secondary information |
| Rule | `#E0E5E1` | Separators and quiet boundaries |
| Sea | `#176B66` | Single brand accent: actions, key words and focus |
| Deep sea | `#10534F` | High-contrast pressed/hover state |
| Sea pale | `#E7EFEB` | Restrained depth planes and soft surfaces |

DM Sans is used across display and body text, with system-sans fallbacks. Headings can be large but must remain legible and responsive. Body copy stays readable; small uppercase labels are supplementary and never the only way to understand a section.

## Components and layout

Use a readable maximum measure of about 1220 pixels on desktop and consistent side gutters. The header remains a solid, high-contrast navigation surface with working page-preview menus for hover, keyboard and touch. Buttons use clear verbs and directional cues that appear on hover/focus, not as always-visible arrows that crowd labels.

Home content should identify both customer paths and give useful detail about each service. The homepage includes the eight requested service families: custom software; web and mobile applications; backend and APIs; AI engineering; business automation and integrations; cloud infrastructure and DevOps; ongoing engineering support; and white-label development. Service descriptions explain deliverables and the problem they address rather than listing technology alone.

Keep pricing and process information readable as business information, not decorative proof. Contact stays on the verified email route unless an existing submission endpoint is confirmed. The current Careers portal remains static and email-draft-only; it does not collect applications or CVs.

## Motion and accessibility

Motion is restrained and purposeful. The hero model may float gently; the 3D cards lift only as an enhancement on hover or keyboard focus. Under `prefers-reduced-motion: reduce`, the hero remains as a static layered 3D illustration and motion is removed. On touch devices, the depth surfaces remain visible without requiring hover or pointer tracking.

Preserve semantic HTML, keyboard-operable links and controls, visible focus states, useful alternative text, one clear H1 per page, reduced-motion support, responsive reading order and layouts from 320px upward. Do not hijack scrolling or make any content depend on animation or JavaScript for comprehension.
