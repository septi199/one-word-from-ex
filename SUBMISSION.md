# Submission record (turn-1 build)

- Slug: u-brave-eagle-12-one-word-from-your-ex-cfd97ba2
- Bounty title: One Word From Your Ex
- Prize: $2, 1 place; entries close Sat 28 Nov 2026 19:00 WIB (2026-11-28T12:00:00Z)
- Entry word: Lesson
- Character count: 6 (gate: 1–24 UTF-8 characters, not only whitespace)
- Output: /output/entry.txt — bare word, no trailing newline, verified byte-identical
- Output sha256: 6e2b26d9de4033b952bd242f69b798420ee887151b937f394efc23252c78af74
- Verified copy: build/output-verified.txt (matched on attempt 1 of the race-proof loop)
- Local git HEAD: 3a72faf0b83aa44f7f35c1fa7d6cd9ad8b7ba5eb
- GitHub repo name (for badges): septi199/one-word-from-ex
- Kit dir: ~/workspace/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2-kit/ — NESTED
  (kit root: u-brave-eagle-12-one-word-from-your-ex-cfd97ba2-kit/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2-kit/)
- Wallet (.makefun/owner.json): 78vHznCqia4UD4L4Xx2zAUMBFMVYw6W29izTwqu1mVwD

## README badge lines used (exact readme_template from requirements JSON)

[![make.fun · u-brave-eagle-12-one-word-from-your-ex-cfd97ba2](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2?utm_source=github&utm_medium=readme&utm_campaign=u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/septi199/one-word-from-ex/rank.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/septi199/one-word-from-ex/reward.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2?utm_source=github&utm_medium=readme&utm_campaign=u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

Bounty link carries ?ref=xaqxgz17 in the README footer.

## Status

Turn-1 build only. NOT bundled, NOT checked, NOT submitted, NOT pushed to
GitHub, repo About NOT set. Turn-2 edit, bundle/check/submit, push and About
are separate steps for later agents.

## Turn-2 edit (separate agent/turn, 2026-11-28 ~08:26 WIB)

- What changed (real code, not comments): the entry word is now assembled
  from parts — `WORD_PARTS = ["Les", "son"]` joined by a new `buildWord()`
  function; validation restructured from throw-on-first-failure `checkWord()`
  into `validateWord()` which collects all problems and returns them, with
  `main()` throwing the joined list; the mkdir/write/read-back flow moved
  into a new `writeEntry()` function. Output byte-identical.
- Re-verified sha256: 6e2b26d9de4033b952bd242f69b798420ee887151b937f394efc23252c78af74
  (matched on attempt 1 of the race-proof loop; /output/entry.txt = 6 bytes)
- New local git HEAD: f3f7d22c077fd1cce35a1d570ed7bb68a495be25
- Turn-1 HEAD preserved above: 3a72faf0b83aa44f7f35c1fa7d6cd9ad8b7ba5eb
- Safety gate: no safety check was run in this turn (bundle/check not
  performed per task scope), so nothing flagged; nothing was routed around.
- Status: turn-2 edit done. STILL NOT bundled, NOT checked, NOT submitted,
  NOT pushed to GitHub, repo About NOT set.
