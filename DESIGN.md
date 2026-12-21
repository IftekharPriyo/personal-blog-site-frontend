# DevLog design system

The source of truth for how DevLog looks, reads and moves. If code and this file
disagree, fix one of them in the same pull request.

**Status:** every page uses this design. Article covers made before it still have
the old look. See [Article covers](#article-covers).

## The idea

DevLog is a working engineer's **field notebook**: what Iftekhar learned, drawn and
explained so it takes the reader minutes instead of days.

It borrows how a notebook works, not how it looks: dates in the margin, sketches
that explain, short notes beside the text. No paper textures, spiral bindings,
tape or tilted cards.

## Principles

1. **Explain with a drawing.** If a sketch says it faster than a paragraph, draw it.
2. **One loud thing per page.** On the homepage it is the headline with its marker
   stroke. The sketch supports it, and everything else stays quiet.
3. **Rows before boxes.** Separate items with space or a rule. Use a box only
   when something is truly a separate object, such as a sketch, form or code block.
4. **Every mark means something.** If a line, letter, label or animation carries
   no information, remove it.
5. **Built for reading.** Articles are the product. Comfort beats style.

## Color

Use the token names, never raw hex values, in components.

| Role | Token in code | Light | Dark | Use |
|---|---|---|---|---|
| Page | `background` | `#F4F6F8` | `#1A202E` | Page |
| Surface | `card` | `#FBFCFD` | `#222A3B` | Sketches, code blocks, forms, menus |
| Text | `foreground` | `#1B2333` | `#E8ECF4` | Headings and body text |
| Muted | `muted-foreground` | `#525C70` | `#A9B3C7` | Dates, captions |
| Rule | `border` | `#CBD3DD` | `#364056` | Dividers (decorative only) |
| Control | `input` | `#6C7890` | `#7483A0` | Input and button borders |
| Pen | `primary` | `#1F3A8A` | `#A9BEFF` | Drawn lines, notes, links, primary action |
| Highlighter | `--highlighter` | `#FFE45C` | `#FFE45C` | One phrase, and one detail in a sketch |
| Margin line | `--margin-line` | `#E3A0A0` | `#8A5560` | The line beside dates, nothing else |
| Live | `live` | `#1A7340` | `#63D491` | Live or happening now, nothing else |
| Danger | `destructive` | `#B42318` | `#FF9A8F` | Errors and destructive actions |

- Text on the highlighter is always `#1B2333`, in both themes.
- Highlight at most one phrase per page or article section.
- Every text color above has at least 4.5:1 contrast on the page and on a surface.
  Control has at least 3:1. Re-check before changing a value.
- Never use color alone for meaning. Pair it with a word or shape.
- Both themes are designed. Check both before calling a change finished.

## Type

| Role | Font | Why |
|---|---|---|
| Headings | Zilla Slab, 700 | Sturdy, like an old engineering manual |
| Body, navigation | Atkinson Hyperlegible Next, 400 and 600 | Made for easy reading |
| Notes and sketch labels | Shantell Sans, 500 | Handwriting that stays legible |
| Code, commands | JetBrains Mono | Clear at small sizes |

| Step | Size | Line height | Use |
|---|---|---|---|
| Display | `clamp(2.5rem, 6vw, 4.5rem)` | 1.08 | Homepage headline only |
| H1 | `clamp(2rem, 4vw, 3rem)` | 1.1 | Article and page titles |
| H2 | `2rem`, `1.75rem` in articles | 1.2 | Sections |
| H3 | `1.5rem`, `1.375rem` in articles | 1.35 | Subsections, titles in lists |
| Body | `1.125rem` | 1.7 | Reading text |
| Small | `0.9375rem` | 1.5 | Dates, captions |

- Handwriting is for short asides and sketch labels. Never for headings, body
  text, buttons or anything longer than two sentences.
- Keep reading text to about 68 characters per line.
- Use sentence case. No all-caps labels.

## Layout

- Spacing steps: 4, 8, 12, 16, 24, 32, 48, 72, 112 px.
- Page width: 1120 px. Reading column: 68ch.
- Left-align text. Group with space first, a rule second, a box last.
- Corner radius: 4 px on controls and code blocks, 0 on images and rows.
- No drop shadows, except on menus and dialogs that float over content.
- Design at 375 px wide first. The page must never scroll sideways.
- Touch targets are at least 44 by 44 px. Links inside sentences and the admin
  tools, which are used on a computer, may be smaller.

**Homepage.** The headline, the sketch, the three newest articles and a link to the
rest. Projects have their own page. Keep it this short.

## Components

Reuse these before writing anything new. Styles live in `src/app/globals.css`.

| Need | Use |
|---|---|
| Public page wrapper | `NotebookPage` |
| List of articles | `ArticleEntries` |
| Any other list with a margin | `.notebook-ruled` on the list, `.notebook-entry` on rows, then `.notebook-margin`, `.notebook-main`, `.notebook-side` |
| One long page with a margin | `.notebook-sheet .notebook-ruled` with the same three parts |
| Page title, section title | `.page-title`, `.notebook-heading` |
| Menu that shows one section at a time | `AboutSections`. The active item is bold and underlined |
| Link in text | `.text-link` |
| Marker stroke, handwriting | `.highlight`, `.handwritten` |
| Live or current | `ProjectStatusBadge`, or `.live-dot` with a word |
| Article text | `.mdx-content`. Style plain elements there, not in `mdx-components.tsx` |

**Entry.** A row with the date and reading time in the left margin, the title and
summary in the middle, and an optional note on the right. From 1024 px a margin
line runs beside the dates. On phones the parts stack. The title is the link. No
thumbnail, tag pills or arrow icon.

**Margin note.** One short handwritten aside that helps the reader choose or
understand. List and article-header notes live in `src/config/notebook.ts`, keyed by article
slug. A new article appears without one until a note is added. Notes that describe
Iftekhar's own experience ("this took me two days") must come from Iftekhar.

Inside an article, write `<Note>…</Note>` (the "Margin note" button in the editor).
It sits between paragraphs. The right side belongs to the contents.

**Contents.** Articles with three or more headings get a list of them, made from the
text by `rehypeArticleHeadings`. On wide screens it stays on the right and marks the
part being read. On smaller ones it folds out above the text. Write headings that
make sense on their own, because readers see them there first.

**Callout.** `<Callout>…</Callout>` in an article, for something the reader must not
miss. At most one or two per article.

**Sketch.** See Images and covers. The homepage sketch shows what Iftekhar does in
general, so it doesn't depend on which articles are listed.

**Project.** The name, one sentence on what it does, its status in words and its
logo. A real screenshot or recording is better when there is one.

**Status.** A word, in the live color only for "Live" or a current role.

**Links and buttons.** Links in text are underlined. At most one primary button
per view. Labels name the action: "Browse all articles", not "See more".

**Focus.** A 2 px pen-colored outline with a 2 px offset on every interactive
element. Never remove it.

## Images and covers

Sketches explain an idea: what connects to what. `what-i-do-sketch.tsx` is the model
to follow.

- SVG, 2.5 px pen lines that bow and overshoot a little at the corners.
- On a surface with a 20 px grid. The grid belongs to sketches only.
- Six drawings at most, each with a short label. Readable at 335 px wide.
- Include a title and description for screen readers.
- Covers are 16:9, with important content inside the middle 80%.
- Photos of Iftekhar's real sketches are welcome, and better than drawn ones.
- No generated 3D art, glows, gradients, or walls of brand logos.

The owl stays. It is the site's one character: use it once per page at most, and
only where it helps, such as an empty page or a pointer to About. It must never
cover text, so the floating version is hidden below 1024 px.

## Motion

- Only respond to the visitor: 120 to 180 ms, color or opacity.
- One exception: the marker stroke (`.highlight`) draws itself once, left to right,
  when it appears. Nothing else animates in.
- Only two things loop: the dot next to "Live" or a current role, and the glowing
  dot that follows the arrows in the homepage sketch to show the direction of the
  loop. One dot at a time, and no other glows.
- On a page of short sections, one scroll moves to the next section: add
  `SectionScroll` and mark each section with `data-scroll-section`. Only the homepage
  uses it. Never use it on articles, lists or forms, where people scroll to read.
- Content is visible without JavaScript or animation.
- With `prefers-reduced-motion`, show the finished state.

## Writing

- Write as Iftekhar would explain it to a friend starting out: plain and direct.
- Say what the reader will be able to do. Avoid "journey", "unlock", "seamless"
  and "dive in".
- Headings say what the section contains. Don't add a label that repeats it.
- Errors say what happened and what to do next.
- Never claim experience, numbers or certifications that aren't confirmed.

## Not in this design

Don't bring these back:

- a small colored label above a heading
- typewriter titles, rotating words, blinking cursors
- identical card grids, tag pills, corner arrow icons
- near-black with a single orange accent
- gradients, glows, glass effects, hover zoom

## Article covers

Existing covers are generated 3D art from before this design. They still show at
the top of their article and in link previews, but not in lists. Replace them with
sketches when an article is next updated. New articles start with a sketch cover,
or none.

## Changing this system

Change the rule here first, with the reason in the pull request, then change the
code. A one-off exception is fine if a comment in the code says why. If the same
exception appears twice, it should become a rule.
