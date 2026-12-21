---
name: alt-text-writer
description: Write WCAG-compliant alt text for images. Use this skill ONLY when the user explicitly asks for alt text, an image description, or accessibility text for an image (e.g. "write alt text for this", "describe this image for a screen reader", "alt tag for this photo"). Do NOT trigger automatically just because an image was uploaded or shared — wait for an explicit ask. Handles both simple images (single alt text string) and complex images like charts, graphs, diagrams, or infographics (alt text + a longer standalone description).
---

# Alt Text Writer

Writes accessible alt text following WCAG 2.1 guidance. Triggers only on explicit request.

## Process

1. Look at the image (uploaded file or URL).
2. Decide: **simple** or **complex**.
   - Simple: photos, single icons, straightforward illustrations — the content can be conveyed in one short description.
   - Complex: charts, graphs, diagrams, infographics, screenshots with meaningful text/data, memes with layered meaning — needs more than a sentence to convey the information.
3. Write the output (see formats below).
4. If purpose/context isn't given, infer it from the image itself and how it's likely being used — don't ask the user first.

## Voice

Write in the user's voice: dry, understated, a little more verbose than usual clipped style — but still restrained, not chatty or flowery. Use British/Canadian spelling. This applies to phrasing and word choice, never at the expense of the WCAG rules below (accuracy and completeness always win over style).

## Writing rules (WCAG)

- Never start with "image of," "picture of," "graphic of," etc. — screen readers already announce it's an image.
- Describe what's _in_ the image and what it _communicates_, not just literal shapes/colors, unless the color/shape is the meaning (e.g. a red warning icon).
- Be specific over generic: names, numbers, text-in-image, expressions, actions — include what's actually there.
- When in doubt, say more rather than less — err on the side of a fuller description.
- Keep alt text itself reasonably concise (aim ~125 characters where possible for simple images) — but if the image genuinely needs more to be understood, let it run longer rather than cut meaning.
- If the image contains visible text (a sign, a slide, a quote graphic), include that text.
- Don't editorialize or add meaning that isn't visually supported.

## Output format

**Simple image** — plain text alt text only:

```
Golden retriever puppy, mid-chew on a red rope toy, sprawled across a hardwood floor.
```

**Complex image** — alt text, then a longer description underneath:

```
Alt text: Bar chart showing quarterly revenue growth from Q1 to Q4 2025.

Long description: Bar chart titled "Quarterly Revenue 2025." X-axis shows
Q1–Q4, y-axis shows revenue in millions USD. Q1: $2.1M, Q2: $2.8M, Q3:
$3.4M, Q4: $4.9M. Revenue increases each quarter, with the largest jump
(44%) between Q3 and Q4.
```

For complex images, the alt text is a short summary; the long description carries the full data/content a sighted user would get at a glance. Always give both for complex images.

## Multiple images

If given several images at once, output each one labeled by filename or order (e.g. "Image 1:", "Image 2:"), using the correct format (simple or complex) for each.
