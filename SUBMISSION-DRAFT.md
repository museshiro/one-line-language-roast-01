# SUBMISSION-DRAFT — builder notes (not submitted as the entry)

Slug: `u-kiencx-one-line-language-roast-2f3f1500`
Repo: `museshiro/one-line-language-roast-01`
Built: 1 Dec 2026 ~03:03 WIB (session started after opensAt 2026-11-30T14:23:37Z)

## Final line (exact)

> TypeScript is JavaScript with a lawyer: it won't stop the crash, it just makes you sign a waiver first.

- **Characters: 103** (limit 160; counted with Python `len()`, single line, no trailing newline in entry.txt)
- Language roasted: **TypeScript**

## Novelty score: 5/5

- **Web check (exact-phrase, 1 Dec 2026):**
  - `"TypeScript is JavaScript with a lawyer"` — no match anywhere; results only show the generic "JavaScript with a checker / extra rules / extra steps" phrasing, a different mechanism.
  - `"Kotlin is Java after therapy"` (for candidate F) — no exact match, but an Instagram reel calls TypeScript "JavaScript after it went to therapy", so the therapy framing is already used for TS — candidate F downgraded.
  - `"borrowed by me" "five lines ago" Rust variable` (candidate B) — no match.
  - `"ways to initialize a variable" C++ joke` (candidate D) — the init-syntax debate is a live meme (bell-curve post, reels), so candidate D downgraded.
- **Cliché-premise check:** passes. No "works on my machine", no Java-null / JS-`==` / Python-indent / C++-segfault meme. The premise is type erasure: TypeScript's types vanish at compile time, so runtime crashes still happen — a true, daily experience for TS developers, dressed as a lawyer who only makes you sign a waiver.
- **Ledger check (`~/workspace/makefun/submitted-lines.md`):** no prior language-roast line in the ledger; premise (type erasure as legal paperwork) and mechanism (personification as a lawyer) differ from every line there.

## Candidates drafted (7, all ≤ 160 chars)

| # | Line | Chars | Score | Verdict |
|---|------|-------|-------|---------|
| A | TypeScript is JavaScript with a lawyer: it won't stop the crash, it just makes you sign a waiver first. | 103 | 5 | **FINAL** |
| B | Rust wouldn't let me use my own variable — it was already borrowed by me, five lines ago, from myself. | 102 | 4 | Runner-up for mock judge |
| C | Go's design philosophy: write `if err != nil` so many times the error gets bored and fixes itself. | 98 | 3 | Oldest Go joke, rejected |
| D | C++ offers 47 ways to initialize a variable, and a standards committee to argue about every single one. | 103 | 3 | Init-syntax meme is live, rejected |
| E | MATLAB charges $2,000 a year to tell you your matrix is the wrong shape, in a language that counts from one. | 108 | 4 | Fresh but niche audience |
| F | Kotlin is Java after therapy: same trauma, better coping mechanisms, still runs on the JVM. | 91 | 3 | Therapy framing already used for TS |
| G | In R, `df$col`, `df[,'col']`, and `df[,1]` all work — just never the way you meant when you typed them. | 103 | 3 | True but weak punch |

## Top 2 for the coordinator's mock judge

- **A (final):** TypeScript is JavaScript with a lawyer: it won't stop the crash, it just makes you sign a waiver first.
- **B (runner-up):** Rust wouldn't let me use my own variable — it was already borrowed by me, five lines ago, from myself.

## Why A was chosen

1. **Language clear from the first two words** — judge criterion #1.
2. **Freshest premise** — the lawyer/waiver mechanism has no exact-phrase footprint; the "TS with X" jokes in the wild use checker/inspector/therapy, not a lawyer.
3. **Truest jab** — type erasure is the one thing every working TS developer has actually felt: the compiler is strict, the runtime is still JavaScript.
4. **Tightest** — one sentence, punch packed into the last four words.

## Local test

- `node main.ts` → exit 0; `/output/entry.txt` contains exactly the final line: 103 bytes, no trailing newline, sha256 `7e7601dc31600c24aff679cbaea8944924ed1617309fd4dfc232056b7b492c84`.
- Read-only working-directory test: run from a read-only cwd — program only touches absolute `/output`, so it still exits 0 with identical output.
- `main.ts` also self-checks the 1–160 character gate before writing, and throws instead of producing an entry the scorer would refuse.
