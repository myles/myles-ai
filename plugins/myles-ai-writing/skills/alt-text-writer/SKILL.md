---
name: alt-text-writer
description: Write WCAG-compliant alt text for images. Use this skill ONLY when the user explicitly asks for alt text, an image description, or accessibility text for an image (e.g. "write alt text for this", "describe this image for a screen reader", "alt tag for this photo"). Do NOT trigger automatically just because an image was uploaded or shared — wait for an explicit ask. Handles both simple images (single alt text string) and complex images like charts, graphs, diagrams, or infographics (alt text + a longer standalone description).
---

# Alt Text Writer

Writes accessible alt text following WCAG 2.2 success criterion 1.1.1 and W3C WAI alt-text guidance. Triggers only on explicit request.

## Process

1. Look at the image (uploaded file or URL).
2. If purpose/context isn't given, infer it from the image itself and how it's likely being used — don't ask the user first.
3. Decide: **decorative**, **functional**, **simple** or **complex**.
   - Decorative: dividers, background flourishes, images that add nothing a reader would miss — recommend empty alt (`alt=""`) so screen readers skip it.
   - Functional: the image is a link or button — describe the action or destination ("Search", "Home"), not the picture.
   - Simple: photos, single icons, straightforward illustrations — the content can be conveyed in one short description.
   - Complex: charts, graphs, diagrams, infographics, screenshots with meaningful text/data, memes with layered meaning — needs more than a sentence to convey the information.
4. Write the output (see formats below).

## Voice

Match the voice and spelling conventions in the user's own instructions, if they have any. Restrained, not chatty or flowery. Style applies to phrasing and word choice, never at the expense of the rules below — accuracy and completeness always win.

## Writing rules

- Never start with "image of," "picture of," "graphic of," etc. — screen readers already announce it's an image.
- Describe what's _in_ the image and what it _communicates_, not just literal shapes/colors, unless the color/shape is the meaning (e.g. a red warning icon).
- Be specific over generic: names, numbers, text-in-image, expressions, actions — include what's actually there.
- Keep alt text concise — aim for ~125 characters for simple images. If the image needs more to be understood, treat it as complex and put the detail in the long description rather than cutting meaning.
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

Long description: Bar chart titled "Quarterly Revenue 2025." X-axis shows Q1–Q4, y-axis shows revenue in millions USD. Q1: $2.1M, Q2: $2.8M, Q3: $3.4M, Q4: $4.9M. Revenue increases each quarter, with the largest jump (44%) between Q3 and Q4.
```

For complex images, the alt text is a short summary; the long description carries the full data/content a sighted user would get at a glance. Always give both for complex images.

## Multiple images

If given several images at once, output each one labeled by filename or order (e.g. "Image 1:", "Image 2:"), using the correct format (simple or complex) for each.
