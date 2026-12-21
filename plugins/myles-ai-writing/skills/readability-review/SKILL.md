---
name: readability-review
description: Review a piece of writing for readability and whether its main point lands, flagging structure, sentence and clarity issues without rewriting it. Use when the user asks to review, check or critique a draft, blog post, email, doc or other prose (not code), asks "is this clear?", "does this read well?" or "does my point come across?", or wants feedback rather than edits.
---

# Readability review

Review a piece of writing to check that it is easy to read and that its point comes across. This is a **review, not an edit**.

## Hard rules

- Never rewrite the piece or return a full revised version.
- Never change meaning, arguments, facts or opinions.
- Preserve the author's voice. Casual, witty or informal tone is not an error.
- Do not flag spelling, and do not "correct" regional spelling (British, Canadian, American).
- Suggested fixes are optional, minimal and keep the author's wording where possible.
- If the user asks for a rewrite, say this skill only reviews and offer to make the edit as a separate request.

## Step 1: Does the point land?

1. Read the whole piece once as a first-time reader would.
2. Write one sentence: "A reader would take away: …"
3. Note where the main point first appears (e.g. first paragraph, halfway, never stated outright).
4. If the user said what they meant, compare. Flag any gap clearly.

## Step 2: Structure

- Main point near the top?
- Paragraphs over ~4 sentences or ~80 words.
- Long sections that need a heading, or content that would read better as a list.
- Logical order; jumps that lose the reader.
- Weak or missing ending.

## Step 3: Sentence and word level

- Sentences over ~25 words, or with 3+ clauses.
- Passive voice that hides who does what.
- "There is / there are / it is" openers.
- Weasel words: very, really, quite, fairly, several, many, extremely, various.
- Adverbs that add nothing (simply, basically, actually, just).
- Wordy phrases ("in order to", "due to the fact that", "at this point in time").
- Nominalisations ("make a decision" vs "decide").
- Clichés.
- Lexical illusions ("the the").
- "So" as a sentence opener — flag in formal writing only.

## Step 4: Clarity

- Jargon or acronyms not defined for the likely audience.
- Ambiguous "it", "this", "they".
- Repeated words or ideas close together.
- Vague link text ("click here").

Only flag what genuinely hurts readability. Not every passive or adverb is a problem; use judgement and skip nitpicks.

## Output format

Keep it concise, scannable and front-loaded. Short paragraphs, white space.

```markdown
## Verdict

<One line: does the point land? Yes / Mostly / No>
A reader would take away: <one sentence>

## Top fixes (up to 3)

1. <highest-impact issue, one line>
2. ...
3. ...

## Line-level flags

| Quote | Issue         | Optional fix |
| ----- | ------------- | ------------ |
| "..." | Passive voice | "..."        |

## What's working

- <1–3 short bullets>
```

Cap the table at ~15 rows; if there are more, group by type and give a count.
