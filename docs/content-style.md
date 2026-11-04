# Content style: writing a chapter that reads like a course

The Atlas chapters are accurate, but many read like lab reports: one dense 8–12 sentence paragraph per section,
the experiment described before the idea is taught, and lists, comparisons and results buried inside prose.
This guide is the standard for rewriting them. The reference example is
`multi-agent/05-hand-offs.html` (compare it with its version at commit `dc495b4` to see the before/after).

**The rule of the rewrite:** same facts, same numbers, same widgets. Better teaching, better layout.
You are restructuring and clarifying, not inventing results. Never change a measured number, a claim's meaning,
or what the simulator shows.

---

## 1. Principles

1. **Teach the idea before the evidence.** Each `h2` section opens with 1–2 plain sentences saying what the
   thing is and why it matters. Results, numbers and experiments come after.
2. **One idea per paragraph, 2–4 sentences.** A paragraph over ~70 words is almost always two paragraphs or a
   list. Sentences over ~30 words are split.
3. **If it is a list, make it a list.** "Three things…", "first… second…", "A, B and C each…" → `ul`/`ol`.
   Steps in order → `ol`. Options or causes → `ul`.
4. **If it compares, make it a table.** Two or more options measured on the same axes, or a before/after,
   or "X gave 10 of 10, Y gave 0 of 10" → `table.t.cmp`.
5. **Name the takeaway.** When a section ends with a fix, rule or recommendation, put it in a `callout tip`
   (🔧 "The fix: …" or 💡 "In practice") so a skimming reader finds it.
6. **Explain jargon on first use** in the chapter, in a clause: "the condition number (the ratio of the
   largest to the smallest curvature)".
7. **Ambiguity check.** Every "it", "this", "that" must have an obvious referent. Every number needs its unit
   and its context ("87.8% test accuracy after 5 epochs", not "87.8%"). Say what was measured, on what,
   before giving the result.
8. **Plain, direct English, British spelling** ("optimise", "colour", "behaviour"). Active voice. No filler
   ("It is worth noting that", "In order to"). Keep the course's measured, calm tone; no hype, no emoji in prose.
9. **Fix every grammar, spelling, punctuation and spacing error** you find, including doubled words
   ("it it"), missing articles, comma splices, and missing spaces after full stops.
10. **Depth stays.** The rewrite usually makes a chapter longer, because ideas that were compressed get room.
    Do not drop content to make it shorter. A section that was one paragraph may become 3–6 short blocks.

## 2. The structure of a chapter

Keep the existing order of sections; improve what is inside them.

| Part | What it should look like after the rewrite |
|---|---|
| `section.hero` → `p.lead` | **1–2 short leads** (≤ 60 words each): what the topic is, why it matters, what the chapter will show. No experiment setup, no tables of numbers here. |
| `ul.objectives` | Keep; fix wording. Each starts with a verb. |
| `.callout.tip` "What you need before this chapter" | **One `li` per prerequisite**, each `<b>Topic:</b> link`. Split any `li` that crams several prerequisites together. |
| Experiment setup (if the chapter is built on one) | Move it out of the lead into a `.callout.house` titled "🧪 The experiment behind this chapter" right after the prerequisites box: a one-line intro, then a `ul` of setup facts (data, model, hardware, what varies), then what is compared. |
| Teaching sections (`h2`) | Concept first → evidence (table/list) → interpretation → the fix/rule (callout). Use `h3` for sub-steps if a section grows past ~4 blocks. |
| Simulator intro paragraph and "Things to try" | Keep; tidy wording; "Things to try" stays a `ul`. |
| `.callout.usecase`, `.callout.danger`, `.callout.interview`, `.takeaways` | Keep the content and the item count; fix grammar; split very long sentences. Model answers in `details.ans` may become 2–3 short paragraphs (`<p>` inside the `div`). |
| `.quiz` blocks | Fix grammar and ambiguity in question, options and `.explain` only. **Never** change which option is right, the option order, or `data-answer`. |

## 3. The toolkit (all existing shared classes — do not add CSS)

```html
<!-- Comparison / results table. First column is bold and nowrap: keep its labels SHORT (1–3 words). -->
<div class="table-wrap">
  <table class="t cmp">
    <thead><tr><th>Option</th><th>Result</th><th>What happened</th></tr></thead>
    <tbody>
      <tr><td>Typed fields</td><td><span class="cx good">10 of 10</span></td><td>…</td></tr>
      <tr><td>Summary note</td><td><span class="cx bad">0 of 10</span></td><td>…</td></tr>
      <tr><td>Partial</td><td><span class="cx mid">6 of 10</span></td><td>…</td></tr>
    </tbody>
  </table>
</div>
<!-- td class="best" highlights a winning cell. -->

<!-- Key rule / fix / recommendation -->
<div class="callout tip"><div class="ico">🔧</div><div class="body"><div class="title">The fix: …</div>
  <ul class="mb0"><li>…</li></ul>
  <p>…</p>
</div></div>
<!-- Other callouts: warn (⚠️ a caveat/pitfall inside a section), proof (🧮 why something is true / a derivation),
     house (🧪 experiment setup, or "My convention: …"). -->

<!-- Two to four parallel ideas side by side -->
<div class="grid c3">   <!-- or c2 / c4 -->
  <div class="card"><h4 class="mt0">🎯 Short title</h4><p class="small mb0">Two sentences.</p></div>
</div>

<!-- Pros and cons -->
<div class="pros-cons"> … </div>  <!-- only if the course already uses it; check style.css -->

<!-- Inline formula or signature on its own line -->
<pre class="code"><span class="f">issue_refund</span>(account_id, invoice_id, amount, …)</pre>
```

Use emoji only as the `.ico` of a callout or at the start of a card title, like the existing chapters do.

## 4. Hard rules (the guard enforces most of these)

Run `node tools/prose-guard.cjs main <file>` after every chapter. It fails if any of these change:

- any `<script>` or `<style>` block, any `div.panel` (the interactive widget, including its markup), the
  `<body>` tag, any `id="…"` or `data-*` attribute, quiz count / `data-answer`, the generated
  `callout xref` "Related chapters in other courses" block;
- and it fails on unbalanced tags or null bytes.

Also, without the guard's help:

- Do not change `<head>` (title, meta description) except to fix a typo.
- Do not rename `h2` headings in ways that change their meaning; light rewording is fine (the sidebar TOC and
  search index are generated from them). Do not remove `h2`s. Adding `h3`s is fine.
- Code listings (`pre.code`) are not prose: leave the code alone, except an obviously wrong comment.
- Links: keep every `href` working; do not add links to chapters that do not exist.
- Touch only your course folder (plus your log line in `docs/sessions/rewrite-<course>.md`).
- Skip files that are placeholders (contain `:placeholder -->`).

## 5. Per-chapter process

1. Read the whole chapter's prose (headings, paragraphs, lists, callouts, quiz text).
2. Rewrite section by section with the toolkit above.
3. `node tools/prose-guard.cjs main <file>` → must print `ok`.
4. Commit: `<Course> <N>: rewrite for readability` (one commit per chapter).

Per course, when all chapters are done:

1. `node tools/content-audit.cjs check <folder>` → 0 errors.
2. `node <folder>/tools/build-study-data.js` (search index + flashcards from the new text).
3. `node <folder>/build.js` (rebuilds `<folder>/dist/…html`; commit it).
4. `node tools/crosslinks.cjs check` passes.
5. Commit: `<Course>: rebuild study data and offline bundle after the rewrite`.
