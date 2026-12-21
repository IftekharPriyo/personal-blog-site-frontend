---
name: devlog-design
description: DevLog's design system workflow. Use before creating, restyling or reviewing any page, component, cover image, animation or visible text in this repo, including small Tailwind or CSS changes.
---

# Designing for DevLog

`DESIGN.md` in the repo root holds the rules and values. This skill is how to
apply them.

## Before you start

1. Read `DESIGN.md` in full.
2. Check its Components table and reuse what is there. Look at a finished page that
   is close to what you need: `/blog` for lists, `/blog/[slug]` for long text,
   `/about` for sections behind a menu.
3. Follow `AGENTS.md` on reading the bundled Next.js docs before writing code.

## While you work

- Decide what the page's one loud thing is. Keep the rest quiet.
- Use tokens and the existing classes. If a value is missing, add it to `DESIGN.md` first.
- Prefer server components. Use a client component only for real interaction.
- Use real content. Never invent projects, numbers or credentials.

## Before you finish

Look at the result in a browser. Passing lint is not a design check.

- [ ] 375 px and 1280 px wide, with no sideways scrolling
- [ ] Light and dark themes
- [ ] Keyboard only: focus is visible and in a sensible order
- [ ] Reduced motion shows everything
- [ ] Long titles, missing cover image and empty lists still look right
- [ ] Nothing from "Not in this design" was added
- [ ] `pnpm lint` and `pnpm exec tsc --noEmit` pass
- [ ] `DESIGN.md` updated if a rule or shared component changed

Opening an article page in a browser records a view. If the local backend is
connected to the live database, block `/api/posts/*/view` or use the local
database when taking screenshots.

If a change to `globals.css` doesn't show up in the dev server, save the file again
or check it in a production build before looking for a bug.
