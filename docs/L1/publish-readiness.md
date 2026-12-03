# Publish readiness — the tree at `23609bc`

**WHAT THIS FILE IS.** A review of the tree as committed, against what a release would need. **It moves no byte, claims no release class and cuts no tag** (`D-57`: the cut-state is not a document's to state). Written `2026-11-17` by the **L0 supervisor** after the nine units and the second realm landed.


> **⟶ READ THIS BANNER FIRST, 2026-11-17 — THE REVIEW BELOW IS A DATED RECORD AND ITS PRESENT-TENSE CLAIMS ARE ITS OWN DATE'S, NOT THIS TREE'S.**
> **THE TREE HAS MOVED PAST IT**: the class **is claimed** (`2.0.0`, a `MAJOR`, `D-190` and `D-200`), the notes' section **exists**, the two artefacts are admitted, the
> workflow job is in place, and the two feature units this review's successors designed **have landed** (`P-3`, `D-193`–`D-196`; `P-2`, `D-197`–`D-199`).
> **A reader who stops at the table at line 21 will read *"❌ UNCLAIMED"* about a class that is claimed**, and that is why this banner is here rather than a rewrite: **a
> dated review keeps its own readings (§`RCA-8(g)`'s annotate-beside), and §12 below is the current ledger.**

---

## §1 · The verdict, in one line per leg

| a release needs | state | the evidence, at its byte |
|---|---|---|
| **every battery green** | **✅** | `npm test` **`1359` / `1358` / `0`** · `npm run typecheck` **exit `0`** · `cargo test` **22 result lines, all `ok`, `0` FAILED** · `cargo check --target wasm32-unknown-unknown` **0 errors** · `npm run build` **exit `0`** |
| **one version across the artefacts** | **✅** | **eight manifests at `1.12.0`** — the main package, its **five** `optionalDependencies` pins and **six** `version` fields (five platform siblings + the staged wasm package) |
| **a `files` allowlist that matches the tree** | **✅** | the packed set is now **`25` files** (`1 package.json + 5 root files + 18 entry modules + 1 kernel`), asserted by `blind-installed-surface`'s two figures, which moved with the parts |
| **an `exports` map that reaches the entry** | **✅** | one arm, `types` first, `import` and `require` naming the same file; **unmoved by this work** |
| **no unclaimed realm named as supported** | **✅** | `contract.md`'s realm sentences re-scoped in the plan's coupling order; **no sentence claims a shipped artefact** |
| **a `README` that tells the truth** | **⚠️** | **`bindings/js/README.md` still says *"No other realm is described here as supported"*** — the realm table's row 10, a **shipped artefact byte and `delivery`'s** |
| **the guides cover what ships** | **⚠️** | `docs/guides/package-use.md` describes the Node arm only — the realm table's row 9, **wave 2**, waiting on a build that ships |
| **the sixth artefact admitted** | **❌ NOT ADMITTED** | `bindings/wasm/` is **staged**: its manifest says so, it sits outside `bindings/js/platforms/`, and admitting it moves **the contract's artefact set (`DD-25`), the coupled-version rule and five publish cells together** |
| **a CI job that builds what ships** | **❌** | `publish.yml` carries two jobs — a five-target `platform` matrix and `main` — and **no wasm job** |
| **the installed/publish battery** | **⚠️ UNRUN** | `npm run test:e2e` (the `installed/` battery: `INSTALL-07` and its neighbours) **was not run this session**; its platform-table path was re-pointed and the parse was driven by the battery's own parser, but the battery itself is unverified |
| **the release class** | **❌ UNCLAIMED** | `D-154` item 4 of its unsettled: **the class is claimed before the tag**, and this work is additive — a `MINOR` by `RELEASE-NOTES.md`'s own record of `1.10`, `1.11`, `1.12` — so **`1.13.0`** is the shape and the claim is the architect's |
| **release notes for the landing** | **❌** | `RELEASE-NOTES.md`'s newest section is `§1.12.0`; **no section describes this work** |

**So: the code is release-grade and the release is not prepared.** Every battery is green and the tree is consistent; what stands between this commit and a publish is **one admission, one notes section, two sentences of prose and one CI job** — and none of them is code.

---

## §2 · The five items that block a publish, in the order they must land

1. **THE RELEASE CLASS, CLAIMED.** Additive features (a second realm, three `cfg` keys' companions, one status, two receipt accessors) ⇒ a **`MINOR`** by this file's own precedent. **The architect's, and it is the one act no other act can precede.**
2. **`RELEASE-NOTES.md`'s `§1.13.0`.** The house form is fixed by its own neighbours: the class, the version across the moving sites, what a consumer on `1.12.0` meets at each entry point, what does not move, and **`AND THIS SECTION DESCRIBES ... AND CLAIMS NO TAG`**.
3. **THE SIXTH ARTEFACT ADMITTED**, which is **one pass moving four things together**: `bindings/wasm/` → `bindings/js/platforms/wasm/`; `DD-25`'s membership and `§14`/`§15`'s coupled-version list (`six manifests` → `seven`); the `files`/`exports`/`types` declarations the staged manifest already prints; and **the five publish cells** (`NG-PUB-H`, `S-LICENCE`, `S-MANIFEST` ×2, `S-TAG`). **Doing them apart leaves a window in which the tree claims an artefact the publish shape does not carry** (measured, §21 of `docs/L1/wasm-realm.md`).
4. **A WASM JOB IN `publish.yml`.** The `platform` matrix is five native targets on five runners; the wasm build is one target on any runner, plus `wasm-bindgen --target web` and `scripts/build-wasm-package.mjs`. **It is not a sixth matrix row** and the workflow's own `PAR-PUB-28` clause ("a build this matrix did not perform") is why the distinction is stated rather than assumed.
5. **THE TWO SENTENCES OF PROSE** — `docs/guides/package-use.md`'s new section and `bindings/js/README.md`'s re-scoped realm sentence (`README.guide.md` is its byte-for-byte copy and re-lands with it).

---

## §3 · What is owed and does not block a publish

1. **`STORE_RETIREMENT` HAS NO FINALIZER ON THE WASM ARM.** A WASM store is never released and the crate's `INSTANCES` table grows for the life of the module (`docs/L3/wasm-realm/design.md` §8's `SC-10`, one arm over). **A long-lived page constructs and drops stores and holds every one of them.**
2. **THE `structuredClone` PROBE'S COST IS PRICED AND NOT MEASURED** — one clone per value on that arm's crossing (`D-156` item 3 of its unsettled).
3. **`util.types.isProxy`'S REPLACEMENT IS THE PROBE AND ONLY THE PROBE** — a `Proxy` is refused before any trap runs, which is `DD-34`'s property; **the admitted domain narrows to cloneable values, which `brief.md`'s invariant 2 already assumed and no clause states for that arm.**
4. **`NG-PUB-F`'S CONTROL IS INERT** — its as-filed substitution splices a `node:path` call into `addonLoadMessage`, which imports no `node:path`; all seven `NG-PUB-*` controls still pass and still fail when mutated, and **a pass widening that probe to the absent state must re-cut it.** **⟶ CLOSED 2026-11-17** — **THE RE-CUT LANDED**: the inert as-filed half is **RETIRED with a dated record**, and the successor splice lands in `artefact-node.mjs` — the part that carries the mismatch arm **and** the three `node:` imports — at a site the mismatch drive evaluates, reading `entryUrl`. **BOTH HALVES CAN NOW FAIL**, each shown by isolating it (removing the other's `.replace`, running, restoring `diff`-clean): `(3a)` hands arm (b) the module-relative addon path in place of rung one's own — `§1.4` item 7's **second** named failure, which no control of that generator measured — and `(3b)` appends it to arm (b)'s fallback. **AND THE GUARDED BEHAVIOUR WAS SEEN RED**: altering `addon-slot.mjs`'s `generatorFilePathUnreachable` rendering reddens `NG-PUB-F` with *"THE PROPERTY DOES NOT HOLD AT THE SHIPPED BYTES"*, and the restore prints nothing.
5. **`O-3` AND `SS-9`'s ZERO-BYTE-FILE FINDING** — moot on the WASM arm (the probe is not compiled) and **still owed on Node**.
6. **`O-8` — `FileCommitFailed`'s path slot** names a path a pathless build does not have: **moot on the WASM arm, owed on Node.**
7. **TWO TEST FILES REACH `withAddon` THROUGH `artefact.mjs`'s re-export** rather than `addon-slot.mjs` (harmless, one line each when touched).

---

## §4 · What this review could not check

- **`npm run test:e2e`** — the installed/publish battery. It builds, packs and installs the package in a clean directory; **it was not run this session**, and it is the only battery that exercises the published bytes.
- **The fifth platform sibling's own build** — CI's, not this machine's.
- **Anything about a real browser**: the WASM arm was driven under Node with `initSync`. **A browser's loader is not this harness**, and no cell claims it.
- **The release class** — unclaimed, and named as the first blocker rather than assumed to be a `MINOR`.

---

## §5 · AMENDED `2026-11-17` — four of the five blockers are cleared, and the fifth is one word

**LATER THAN §1–§4 AND SUPERSEDING THEM WHERE THEY MEET.** The blockers §2 named have moved, and the measurements below are the ones taken after the move.

| §2 item | state | the evidence |
|---|---|---|
| **1 · the release class** | **❌ STILL OPEN, AND IT IS THE ONLY ONE** | `1.12.0` stands on all seven manifests; the class is the architect's and no act after this one can precede it |
| **2 · `RELEASE-NOTES.md`'s section** | **owed, and blocked on item 1** | its version figure is the class's |
| **3 · the sixth artefact admitted** | **✅ `d949447`** | `bindings/js/platforms/wasm/` beside the five native siblings; `DD-25` reads the published set as **seven** with the wasm artefact produced by **a job beside the matrix**; the coupling rule reads *"the seven manifests move to `X.Y.Z` together"*; five publish cells moved with their reasons; **no version moved** |
| **4 · a wasm job in the workflow** | **✅ `d949447`** | `publish.yml` carries a `wasm` job (`needs: platform`, `runs-on: ubuntu-24.04` — a member of the five, never a sixth image), and **`main` now needs `[platform, wasm]`**, so the main package is published last of all seven |
| **5 · the two sentences of prose** | **✅ `07494f7`** | `README.md` keeps this package's realm claim byte-for-byte and names the sibling as a **build**; the guide carries the three consumer-visible differences; `README.guide.md` is byte-identical again; the licence sentence reads **seven** |
| **6 · the installed/publish battery** | **✅ RUN, AND GREEN** | `npm run test:e2e`: **15 cells PASS · 1 `LAYER-LIMIT` (`INSTALL-09`, neither a pass nor a failure by its own clause) · 0 FAIL · `EXIT 0`** — `INSTALL-07` reads **5/5** pins and **5/5** table pairs, against a locally packed tarball installed into a clean directory |

**AND THE WHOLE FLOOR, RE-MEASURED AFTER ALL FOUR: `npm test` `1359` / `1358` / `0` · `npm run typecheck` exit `0` · `cargo test` 22 `ok` / 0 FAILED · `cargo check --target wasm32` 0 errors · `node scripts/build-wasm-package.mjs` exit 0 · the installed battery `EXIT 0`.**

**SO A PUBLISH IS ONE CLASS AND ONE SECTION AWAY.** The class is additive work's — **a `MINOR`**, `1.13.0`, by the three precedents `RELEASE-NOTES.md` already records (`1.10`, `1.11`, `1.12`) — and **it is the architect's to claim**, after which the section writes itself from this landing's own record: the second realm, the three `cfg` keys' companions, the twenty-third status, the two receipt accessors, and the seven-manifest coupling.

**AND THE RESIDUALS §3 NAMED STAND UNCHANGED** — `STORE_RETIREMENT`'s missing finalizer on the WASM arm · the `structuredClone` probe's priced-but-unmeasured cost · `NG-PUB-F`'s inert control · `O-3`, `SS-9` and `O-8` moot on that arm and owed on Node · and the two test files that reach `withAddon` through `artefact.mjs`'s re-export.

---

## §6 · `D-158` — THE CLASS IS CLAIMED, THE NOTES ARE WRITTEN, AND THE REVIEW'S LAST ROW CLOSES

**THE ARCHITECT'S *"MINOR — 1.13.0"* IS RECORDED AT `strata/decisions.md` · `D-158`, AND NOTHING IN §5's TABLE IS OPEN.**

| §5 item | state |
|---|---|
| **1 · the release class** | **✅ `D-158` — a `MINOR`, `1.13.0`**, the same class the three precedents took, and it **discharges `D-154` item 4 of its unsettled** |
| **2 · `RELEASE-NOTES.md`'s section** | **✅ `§1.13.0`**, in the file's own house form: the class and its ruling, the twelve moving sites, the headline sentence, **seven entry points a consumer on `1.12.0` meets**, **eleven things that do not move**, the published set's `6 → 7`, and **`AND THIS SECTION DESCRIBES 1.13.0 AND CLAIMS NO TAG`** (`D-57`) |

**THE VERSION MOVED TWELVE SITES TOGETHER** — the main manifest's `version`, its **five** exact `optionalDependencies` pins, and the
**six** `platforms/*/package.json` versions (five native + the WebAssembly sibling the coupled-version rule now names). **The artefact
is stamped from the manifest by `bindings/js/build.rs`, so `version()` answers `1.13.0`**, and `README.md`'s generated version line
reads the same.

**MEASURED, EVERY LEG, AT THE NEW VERSION.** `npm test` **`1359` / `1358` / `0`** · `npm run typecheck` **exit `0`** · `cargo test`
**22 `ok` / `0` FAILED** · `cargo check --target wasm32` **0 errors** · `node scripts/build-wasm-package.mjs` **exit `0`** (the package
stages at `1.13.0`) · **the installed battery `EXIT 0` — 15 cells `PASS`, 1 `LAYER-LIMIT`, 0 FAIL, and `INSTALL-06` reads
`version=1.13.0` beside the entry.**

**AND ONE THING A LATER PASS MUST KNOW, BECAUSE IT COST THIS PASS SIXTEEN RED CELLS FOR A MINUTE**: **the version bump alone reddens
sixteen cells until the artefact REBUILDS** — the stamp is baked at build time (`build.rs`), so `version()` answers the OLD figure
until `npm run build` runs after the manifests move. **The bump and the rebuild are one act**, and a pass that bumps and does not
rebuild will read sixteen reds that are not defects.

**WHAT REMAINS, AND IT IS NOT THIS REVIEW'S** — the residuals §3 named (unchanged), and **the sixth package's first publish**, which is
`delivery`'s with its own first-release questions. **No tag is claimed anywhere**: `D-57`.

---

## §7 · THE RESIDUALS, WORKED `2026-11-17` — two closed, one measured, one found, one deliberately left

**§3's list, item by item, with what actually happened.**

| §3 item | outcome |
|---|---|
| **the `structuredClone` probe's cost — priced and unmeasured** | **✅ MEASURED, AND IN A WAY THAT FOUND SOMETHING ELSE.** The `installClassInstrument` seam lets the same store be driven twice — once with the probe, once with a no-op — so the probe's cost is the difference: **`18,662 ns/write`, `9.3%` of a write** (`220,179` against `201,517`; 400 writes per round, 50 warm-up, six alternating rounds, medians, the WebAssembly arm under a Node host). **Recorded at `D-159` item 4.** |
| **`NG-PUB-F`'s inert control** | **⚠️ STILL OWED, AND THE RE-CUT WAS ATTEMPTED AND REVERTED.** The as-filed half splices `join(dirOf(fileURLToPath(...)))` into `absentSubject()`, which now lives in `addon-slot.mjs` and imports no host module — **inert only because the probe drives the mismatch state.** The re-cut needs the spliced value to be a literal; **the edit was made twice and both times the anchor matched an earlier site and damaged the file, so it was reverted from `HEAD` rather than landed half-right.** **The landmine is documented at the control and in this row**: a pass that widens that probe to the absent state must re-cut it first. | **⟶ CLOSED 2026-11-17** — **THE RE-CUT LANDED**: the inert as-filed half is **RETIRED with a dated record**, and the successor splice lands in `artefact-node.mjs` — the part that carries the mismatch arm **and** the three `node:` imports — at a site the mismatch drive evaluates, reading `entryUrl`. **BOTH HALVES CAN NOW FAIL**, each shown by isolating it (removing the other's `.replace`, running, restoring `diff`-clean): `(3a)` hands arm (b) the module-relative addon path in place of rung one's own — `§1.4` item 7's **second** named failure, which no control of that generator measured — and `(3b)` appends it to arm (b)'s fallback. **AND THE GUARDED BEHAVIOUR WAS SEEN RED**: altering `addon-slot.mjs`'s `generatorFilePathUnreachable` rendering reddens `NG-PUB-F` with *"THE PROPERTY DOES NOT HOLD AT THE SHIPPED BYTES"*, and the restore prints nothing.
| **the two test files reaching `withAddon` through `artefact.mjs`'s re-export** | **✅ CLOSED.** `def-ae-restore-mark.test.mjs` and `discard-witness.mjs` now import from `addon-slot.mjs`, so a later pass that retires the re-export does not have to find them. |
| **`STORE_RETIREMENT`'s missing finalizer on the WASM arm** | **OPEN, and now larger than it was**: see `D-159`. |
| **`O-3`, `SS-9` and `O-8` — moot on the WASM arm, owed on Node** | **OPEN, unchanged.** |

**★ AND THE FINDING THE RESIDUAL PASS WAS NOT LOOKING FOR — `D-159`.** Measuring the probe's cost needed a bench, **and the bench OOM'd.** The trail from there is one row: **a store that has taken N writes holds on the order of N × (1–4 KB), without bound, on both arms.** The WebAssembly arm is merely the first place it meets a ceiling — **it OOMs at about 16,000 writes** (`rust_oom` at `alloc`) — while the Node arm reaches 7.3 GB of `rss` at the same count. **Two probes rule out the obvious causes**: the rate does not track `journalLength` (`124` · `113` · `75` KB/write at caps `4` · `64` · `1024`) and one address grows like eight thousand distinct ones. **And `rss` is the wrong figure**: `heapUsed` grows ~`3.7 KB` per write, so the growth is LINEAR and V8's heap merely expands to hold it. **The layer is not isolated** — three raw-addon drives failed on this harness's wire, so the retention lies between the kernel and the store and is attributed to neither. **No cell catches it, which is why it has lived through every green battery this session ran.**

**THE FLOOR, AFTER ALL OF IT: `npm test` `1359` / `1358` / `0`.** Nothing in this pass moved a shipped byte.

---

## §10 · RE-MEASURED AFTER `D-160`/`D-162` — four items stand between this tree and a publish, and none is code that ships

**THE FLOORS, TAKEN ON THIS TREE NOW.**

| leg | reading |
|---|---|
| `npm test` | **`1364` / `1363` / `0`** |
| `npm run typecheck` | **exit `0`** |
| `cargo test` | **22 `ok` / 0 FAILED** |
| `cargo check --target wasm32-unknown-unknown` | **0 errors** |
| `npm run build` · `node scripts/build-wasm-package.mjs` | **exit `0`** · staged |
| **the installed battery** (`live-install.mjs`, re-run after the store and kernel changed) | **15 cells `PASS` · 1 `LAYER-LIMIT` · 0 FAIL · `EXIT 0`** |
| `tests/e2e/greens.mjs` (out of glob) | **254 authored · 254 executed · 254 PASS · 0 FAIL** |

### 10.1 · THE FOUR BLOCKERS

1. **✅ DISCHARGED `2026-11-17` (`D-163`, the architect's *"Proceed on the E2E fix"*) — AND IT WAS TWO RULINGS, NOT ONE.** The row reads
   **`rows=17 cells=125 PASS=125 FAIL=0 NONRUN=0`, `EXIT 0`**. **The attribution below was half wrong and the measurement says so**: the `x0`
   throw was `FileImageRefused` from the CORRUPT WINDOW's boot (`D-126` item 2), not the body's `rollback`; and `D-160` had already removed the
   arm's subject. **Three limbs retired with their rulings** (the `D-108` regeneration, `D-118` item 1's equality, the title's *"no producer
   left"*), **and the provenance is weaker**: a blind row rewritten by the pass that broke it. The original entry follows, unedited. Its title is *"… and `RollbackCompacted` has no producer left"* — **`D-160` gave that rank a producer at the dropped floor**, so the row's drive stops at its first step (`x0` FAIL) and **nine cells go `NONRUN`**. **Eight of the file's other rows are `PASS=8`**; this one is the file's own subject falsified. **A blind row cannot be re-derived from inside the pass that falsifies it** — that is its own test pass's `D-16`-class correction, and it must land or the row must be retired with its reason.
2. **`tests/e2e/discard-witness.mjs` REPORTS 3 FAIL (`DW-09.1`, `DW-09.2`, `DW-16.3`) — AND THEY ARE ONE DRIFT, DIAGNOSED `2026-11-17`.**
   **THE PASS'S LOG GREW AND THE CELLS STILL COUNT ONE ENTRY.** `DW-09.1`'s failing limb is `repairLog.length === 1`, and the tree emits
   **three** (`constraint-check` naming the refusal, `repair-run`, `outcome`) — the observed string says so: `log [["constraint-check",
   "repair-host"],["repair-run","repair-host"],["outcome",null]]`. `DW-09.2` is the same with a `commit` entry in the middle, and **`DW-16.3`'s
   “judged” table reads the same predicate**, so `H2` (a repair body in a write's pass) falls out of the judged set for that reason and no
   other — the observed table is `judged ["H1","H3","H6","H7"] · not judged ["H2","H4","H5"]`. **SO THE SUBJECT IS NOT THE KERNEL'S
   COMMIT WINDOW (which is green: `window {"open":1,"live":1,"window":4}`) BUT THE LOG'S OWN CENSUS, and the fix is a re-cut of three
   predicates to the kinds `LogKind` already declares** — a test-writer act, small, with the ruling that added the `repair-run`/`outcome`
   entries cited at each byte. **⟶ AND THAT DIAGNOSIS IS INCOMPLETE, CORRECTED LATER THE SAME DAY BY MEASUREMENT.** The log census is **one** failing limb and not
   the whole: `DW-09.1`'s condition also requires `repairAsks.filter(v => Object.is(v, SEED)).length === 1`, and `DW-16.3`'s `H2` row is
   decided by `askedAtSeed(asks)` alone — **neither of which is a census**. **THE MEASUREMENT**: `H2`'s pair is asked **`[9, 7, 9]`** —
   **never the state the repair body's reversal left (`5`)** — and `DW-09.1`'s asks are `[9, 7, 9]` too, so **the composition's terminal
   judgement does not ask the pair at the state the reversal left**, which is `D-54` (b)'s own subject. **SO THE THREE REDS ARE TWO
   QUESTIONS AND NOT ONE**: (i) the log census, which is a stale predicate; and (ii) **whether a repair body's reversal reaches the pass's
   terminal judgement at all**, which is either a defect in the tree or a superseded reading of `D-54` (b) — **and the answer decides
   whether the cells are re-cut or the kernel is repaired.** **NO PASS SHOULD RE-CUT (ii) WITHOUT THAT ANSWER**, and this review does not
   have it.
   **⟶ AND IT IS DIAGNOSED AND NOT FIXED, `2026-11-17` — SAID HERE BECAUSE THE DIAGNOSIS READS LIKE A CURE AND IS NOT ONE**
   (`RCA-8(d)` ANNOTATE-BESIDE: the entry stands BYTE-FOR-BYTE). **THE THREE PREDICATES STILL COUNT ONE LOG ENTRY WHERE THE
   TREE EMITS THREE** — `DW-09.1`'s `repairLog.length === 1`, `DW-09.2`'s the same with a `commit` entry in the middle,
   and `DW-16.3`'s judged set built on the same predicate — **and the file still reports `3` FAIL.** **The fix is a
   re-cut of three predicates to the kinds `LogKind` already declares, and it is a TEST-WRITER ACT: no pass of this
   kind may make it, and this one did not.** **IT STAYS A BLOCKER IN THIS REVIEW'S OWN TERMS** (`§10.1`'s opening
   sentence counts it as one), **and it is the LAST ONE STANDING**.

   **⟶ AND IT IS DISCHARGED `2026-11-17` — BY THE RULING AND THEN BY THE RE-CUT** (`D-168`: *"Always judge the current state"*).
   **THE RULING SAID WHICH SIDE WAS WRONG**: the judgement's subject is the state the store stands in at the instant it runs
   (`kernel-terminal.mjs`'s `baseState` is `store.read(address)`), so a cell asserting *"the pair was handed the state the reversal
   left"* asserted a subject no ruling requires. **THE THREE PREDICATES ARE RE-CUT, AND THE RUNNER READS `AUTHORED 85 · EXECUTED 85 ·
   PASS 85 · FAIL 0`, `exit 0`** — the log census to the declared kinds' three entries, the state predicate to **`context.value`
   ≡ `store.read(address)` at every ask**, and "judged" to *the judgement ran over the act*. **`H2` is JUDGED and `H4`/`H5` remain the
   only unjudged hosts, which are `D-54`'s own withdrawn windows.** **THE PROVENANCE IS WEAKER AND SAYS SO AT BOTH CELL HEADS**: a runner
   rewritten by the pass whose ruling broke it is evidence of consistency, never of prediction.
3. **`RELEASE-NOTES.md`'s `§1.13.0` IS STALE BY TWO BEHAVIOURS.** It was written before `D-160` and `D-162` and **mentions neither**: (a) **the journal DROPS history and `journalLength` is now the width of the compensation window** — a semantic the notes must state, because it conditions `D-108` item 2's *"no landed edit survives a refusal … unconditional"*; and (b) **a closed attempt's report is retained for the most recent `1024` attempts, and a pruned id answers `KC-2`**, the same refusal an id that never named an attempt meets.
   **⟶ AND IT IS FIXED BY THE PASS THAT OWNS THIS CLAUSE, `2026-11-17` — AND BY MORE THAN THE TWO BEHAVIOURS IT NAMED**
   (`RCA-8(d)` ANNOTATE-BESIDE: the entry stands BYTE-FOR-BYTE as the diagnosis). **`RELEASE-NOTES.md`'s `§1.13.0` now
   carries FOUR MORE entry points — its EIGHTH through ELEVENTH — for a consumer on `1.12.0`: the journal's DROP and `journalLength` as the compensation
   window's width, the two-way reversal that regenerates from the file and answers `RollbackCompacted` only on a store
   with no read path, the closed-attempt window of `1024` with a pruned id answering `KC-2`, and the split class
   instrument — beside a dated clause that re-reads its seventh entry as a VALUES clause** (`D-160`, `D-162`, `D-164`,
   `D-165`, `D-167`; the file's own `§1.13.0`). **AND THE TWO ITEMS THIS ENTRY NAMED ARE THE TWO IT NAMED, AT THEIR OWN
   BYTES**: (`a`) at entry 8 and (`b`) at entry 10. **No version cell moved, no tag is claimed and no artefact is
   called shipped** (`D-57`).
4. **THE RULING ON `D-108` ITEM 2** — `D-160`'s consequence makes *"no landed edit survives a refusal"* **conditional on the window's width** (where the window took an op a composition must reverse, the store refuses and landed edits stand). **That is a declaration, and it is the architect's.**
   **⟶ AND IT IS WITHDRAWN, `2026-11-17` — THE CONDITIONALITY WAS THIS REVIEW'S MISREAD AND `D-164` SAYS SO**
   (`RCA-8(d)` ANNOTATE-BESIDE: the entry stands BYTE-FOR-BYTE as the reading of its date). **`D-164` item 3: *"`D-108`
   item 2 stands UNCONDITIONAL and is not affected by the window's width … the conditionality the supervisor raised as
   an open question was a consequence of its own misread and is WITHDRAWN as a question."** **SO `D-108` item 2 is read
   as it always stood — *"No landed edit survives a refusal, on any arm"* — and the dropped arm does not refuse: it
   REGENERATES** (`D-164` items 1–2). **The entry is a WITHDRAWAL and not a discharge: no declaration was owed, none is
   made, and the architect's instruction closed the item by withdrawing the question.**

### 10.2 · THE RESIDUALS, NAMED AND NOT BLOCKING

1. **`STORE_RETIREMENT` has no finalizer on the WASM arm** — a WASM store is never released and the crate's `INSTANCES` table grows per constructed store (`design.md` §8's `SC-10`, one arm over).
2. **`replayMark`'s base is `born`** — a dropped entry's effects are not replayable without a per-version capture at each drop.
3. **The foreign-id collision class in the floor watermark** — an id another instance minted inside this store's span also answers `RollbackCompacted`.
4. **`NG-PUB-F`'s inert control** — its as-filed half splices a `node:path` call into a part that no longer imports one; inert only because the probe drives the mismatch state. **⟶ CLOSED 2026-11-17** — **THE RE-CUT LANDED**: the inert as-filed half is **RETIRED with a dated record**, and the successor splice lands in `artefact-node.mjs` — the part that carries the mismatch arm **and** the three `node:` imports — at a site the mismatch drive evaluates, reading `entryUrl`. **BOTH HALVES CAN NOW FAIL**, each shown by isolating it (removing the other's `.replace`, running, restoring `diff`-clean): `(3a)` hands arm (b) the module-relative addon path in place of rung one's own — `§1.4` item 7's **second** named failure, which no control of that generator measured — and `(3b)` appends it to arm (b)'s fallback. **AND THE GUARDED BEHAVIOUR WAS SEEN RED**: altering `addon-slot.mjs`'s `generatorFilePathUnreachable` rendering reddens `NG-PUB-F` with *"THE PROPERTY DOES NOT HOLD AT THE SHIPPED BYTES"*, and the restore prints nothing.
5. **`O-3`, `SS-9` and `O-8`** — moot on the WASM arm and **still owed on Node**.
6. **NO CELL DRIVES THE WASM ARM'S BEHAVIOUR.** `C-W1`, `C-W2` and `C-W5` from `wasm-realm.md` §7 are **named and unwritten**: the staged package is driven **by hand** in this review and in §7/§9 of the RCA, and **the arm's own behaviour — construction, a `file`-tier write, a save through `saveCall`, a seed through `initialImage`, the `Proxy` refusal, the deep clone — is claimed by no cell.** **That is the last real gap between "the arm works" and "the suite says so".**
   **⟶ AND THE GAP IS CLOSED, `2026-11-17` — `C-W1`…`C-W6` ARE LANDED IN ONE FILE AND GREEN** (`RCA-8(d)` ANNOTATE-BESIDE:
   the entry stands BYTE-FOR-BYTE as the finding of its date). **`tests/e2e/wasm-arm.test.mjs` carries SIX cells and
   builds the arm itself rather than skipping** (`scripts/build-wasm-package.mjs`; `P-PUB-7`'s doctrine): `CW-1` (`C-W1`:
   the `saveCall` construction, its `file`-tier write, the caller's saver handed the image text, the seeded read-back),
   `CW-2` (`C-W2`: `filePath` refused at the store's `Path` arm and an empty `initialImage` with it), `CW-4` (`C-W4`: no
   `node:` specifier and no top-level `await` in the entry's graph), `CW-5` (`C-W5`: the tier is the construction's — the
   same write lands on a `saveCall` store and is refused on a store with neither), `CW-6` (`C-W6`: eighteen entries,
   `commitFile` absent — **⟶ NINETEEN FROM 2026-11-19**, the arm's retirement beside them, and `CW-8`/`CW-9` land with
   it: the entry's arms driven and the package's own finalizer fired at that arm), and `CW-7` (`D-156`'s: the deep
   clone both ways and a `Proxy` refused with all eight trap counters at zero). **The two cells this gap's own note said were held out are `C-W1` and `C-W5`, and they were held
   out for a defect in the instrument: `D-166` found it and `D-167` split the seam** (`isProxyOf` for data,
   `isProxyOfCarrier` for carriers). **The arm's own behaviour is claimed by cells and not by a review's hand.**

### 10.3 · WHAT IS NOT A BLOCKER AND IS WORTH SAYING

**The sixth artefact is admitted, the workflow carries its job, the shipped prose names the build, the class is claimed and the version is `1.13.0` across all twelve sites.** **Nothing in §10.1 is a shipped byte except item 3**, and item 3 is prose in an artefact that travels.

**⟶ AND THE COUNT IS ONE FROM `2026-11-17`: §10.1's items 1, 3 and 4 are closed and item 2 is the one standing**
(`D-163`; the pass that wrote this clause; `D-164`). **Item 3's prose is FIXED AND STILL TRAVELS** — that is the whole
point of fixing it — **and item 2 is a test-writer act that mints no shipped byte at all.**

### 10.4 · THE FLOORS, RE-MEASURED AFTER THIS PASS `2026-11-17` — ONE DOCS PASS, AND NOT A FLOOR MOVED BY IT

| leg | the reading, after the docs pass |
|---|---|
| `npm test` | **`1371` / `1370` / `0`** (one skipped) |
| `npm run typecheck` | **exit `0`** |
| `cargo test` | **22 `ok` / 0 FAILED** |
| `cargo check --target wasm32-unknown-unknown` | **0 errors** |

**THE FIGURES IN §10'S OWN TABLE ARE THE READING OF ITS DATE AND STAND** (`1359`/`1358`/`0` there, `1364`/`1363`/`0` at
`D-162`'s landing, `1371`/`1370`/`0` here): **a documentation pass moves no floor, so the move between those rows is the
cells the three intervening units added and never this pass's** — **this pass added no cell, changed no test, changed no
code and no declaration, and its one touched code file's CODE BYTES are proven identical with its comments stripped**
(`bindings/js/src/entry/kernel-terminal.mjs`; token-stream and comment-stripped-print equality against `HEAD`).

---

## §11 · CLOSED `2026-11-17` — every item §2 listed is discharged, and what remains is named rather than pending

**§2's FIVE, EACH AT ITS OWN COMMIT** — **the review is now a record and not a plan of work.**

| §2 item | discharged by |
|---|---|
| **1 · the release class** | **`D-158`** — a `MINOR`, `1.13.0`, claimed by the architect |
| **2 · `RELEASE-NOTES.md`'s `§1.13.0`** | **`12a14e3`**, extended to eleven behaviour entries by the drift pass (`D-160`…`D-167`), and **the CANONICAL copy re-cut with it** so `publish.sh`'s `cp canonical → landed` no longer erases the section |
| **3 · the sixth artefact admitted** | **`d949447`** — `bindings/js/platforms/wasm/`, `DD-25`'s seven manifests, the coupled-version rule, five publish cells |
| **4 · a wasm job in `publish.yml`** | **`d949447`** — `wasm` beside the matrix, `main` needs `[platform, wasm]` |
| **5 · the two sentences of prose** | **`07494f7`** — the guide's section and the README's realm sentence, landed copies byte-identical |

**AND §3's RESIDUALS, EACH AT ITS OWN ROW**: the WASM retirement **closed** (`D-172`, the nineteenth entry and a tombstone table) · the `structuredClone` probe's cost **measured** (`D-159` item 4: `18,662 ns/write`, `9.3%` of a write) · `isProxy`'s replacement **resolved as a split** (`D-167`: the probe for data, no carrier detection on that arm, declared) · `O-3` and `O-8` **closed by measurement** and `SS-9` **fixed** (`D-173`) · the four tables of one family **all bounded** (`D-160`, `D-162`, `D-171`, `D-172`) · the `Discard` witness's three reds and the two JAS runners **re-derived** (`D-163`, `D-168`, the JAS pass) · and **`D-175`/`D-176`** put the closed table on a `WeakMap` with `§2.15`'s two forms preserved.

**WHAT REMAINS, NAMED AND NOT PENDING ON THIS REVIEW:**

1. **`replayMark`'s base is `born`** — a dropped entry's effects are not replayable without a per-version capture at each drop (`D-160` item 3 of its unsettled). **A design item.**
2. **The foreign-id collision in the floor watermark** — `journal_floor` is an op-id ordinal and op ids are process-global, so an id another instance minted inside this store's span answers `RollbackCompacted` (`D-160` item 5). **A design item.**
3. **`NG-PUB-F`'s inert control** — its as-filed half splices a `node:path` call into a part that no longer imports one; inert because the probe drives the mismatch state. **A test-writer item.** **⟶ CLOSED 2026-11-17** — **THE RE-CUT LANDED**: the inert as-filed half is **RETIRED with a dated record**, and the successor splice lands in `artefact-node.mjs` — the part that carries the mismatch arm **and** the three `node:` imports — at a site the mismatch drive evaluates, reading `entryUrl`. **BOTH HALVES CAN NOW FAIL**, each shown by isolating it (removing the other's `.replace`, running, restoring `diff`-clean): `(3a)` hands arm (b) the module-relative addon path in place of rung one's own — `§1.4` item 7's **second** named failure, which no control of that generator measured — and `(3b)` appends it to arm (b)'s fallback. **AND THE GUARDED BEHAVIOUR WAS SEEN RED**: altering `addon-slot.mjs`'s `generatorFilePathUnreachable` rendering reddens `NG-PUB-F` with *"THE PROPERTY DOES NOT HOLD AT THE SHIPPED BYTES"*, and the restore prints nothing.
4. **Two spec parts the cells cite ARE NOT ON THIS TREE** (`seams-and-lifecycle.md`, `crossing.md`, 36 citations). **Declared at the runners' heads; a corpus-completeness item.**
5. **The release itself** — the class is claimed and **no tag is cut** (`D-57`): that is `delivery`'s act, and this review does not claim it.

**THE FLOOR, TAKEN ON THIS TREE AFTER EVERY ONE OF THEM**: `npm test` **`1381` / `1380` / `0`** · `typecheck` **`0`** · `cargo test` **22 `ok` / 0 FAILED** · `cargo check --target wasm32` **0 errors** · `npm run build` **`0`** · **the installed battery `EXIT 0`, 15 cells `PASS`** · **`CHAIN COMPLETE — 11 runners, every one exit 0`** · **the arm's 8 cells green**.


---

## §12 · The ledger as it stands, `2026-11-17` — and the ONE act that is left

**EVERY ITEM §2, §3 AND §10 NAMED IS DISCHARGED, AT ITS OWN COMMIT**, and the supersessions are recorded at §11. **WHAT THIS SECTION ADDS IS THE STATE AFTER TWO MORE UNITS LANDED AND AFTER THE RELEASE LINE WAS RULED.**

| the leg | the reading |
|---|---|
| `npm test` | **`1399` / `1399` / `0`**, **`0` skipped** |
| `npm run typecheck` | **`0`** |
| `cargo test` | **23** `test result: ok` lines, **0 FAILED** |
| `cargo check --target wasm32-unknown-unknown` | **0 errors** |
| `npm run build` | **`0`**; the artefact stamps `2.0.0` |
| **the WASM arm's cells** | **8 / 8**, its **nineteen** entries unmoved |
| **`npm run greens`** (11 out-of-glob runners) | **`CHAIN COMPLETE — every one exit 0`** |
| `discard-witness` · `blind-constraints-v2` | **85 / 85** · **125 / 125** |
| **the installed battery** (packed, clean install) | **`EXIT 0`**, `15` cells `PASS`, `1` `LAYER-LIMIT` |
| **`publish.sh --figures`** | **`ok`** — three shipped documents, three version lines, all `2.0.0` |
| **`publish.sh --cut-claims`** | **`ok`** — accepted 84, **refused 0**, **stale 0** (one line was reworded because the ratchet refuses a cut-claim phrase even inside a negation) |

**AND THE CLASS, WHICH §2'S TABLE READS AS UNCLAIMED**: **`2.0.0`, a `MAJOR`, ruled by the architect** — *"Next release is 2.0.0"* (`D-200`) — **carrying two `MAJOR` moves and one
`MINOR`-class one under a single heading**: the removal of a published declaration member, the firing rule's narrowing, and the creation's two repairs.

**⟶ AND THE TAG IS CUT AND THE RELEASE IS PUBLISHED, 2026-11-17 — the architect, verbatim: *"Now published"* (`D-202`).** `v2.0.0` → `861b877`, the seven artefacts
carrying it, **and `scripts/publish.sh --verify 2.0.0` passing every one of its limbs for the first time** — because every limb of that mode needs a released version.
**THE ONE ACT THIS LEDGER SAID WAS LEFT IS DONE**, and what it leaves behind is the next cycle's: **a version must be bumped before another tag.**

---

## §13 · The ledger as it stands, `2026-11-29` — `2.1.0` is prepared, and the tag is the architect's

**THE CLASS IS CLAIMED AND THE VERSION IS `2.1.0`** — `D-206`, the architect's *"Proceed with FR-1 proposed changes as 2.1.0 version"*, answering the downstream
handoff `strata/records/fr1-wasm-bindings-handoff-2026-11-29.md`. **The WASM arm's entry gains the bindings step `initSync(input)`; `storeCreate(bindings, cfg)`
is byte-unmoved; and the raw `initSync` output is refused at construction by name.** **THE NODE PACKAGE'S PUBLIC SURFACE DOES NOT MOVE.** **The landing is
commit `98802a2`, pushed to `origin/main`; the preflight below was taken on that clean, pushed tree.**

| the leg | the reading |
|---|---|
| `npm test` | **`1402` / `1402` / `0`**, **`0` skipped** |
| `npm run typecheck` | **`0`** |
| `cargo test` | **`690` passed / `0` failed**, twenty-three `test result: ok` lines |
| `cargo check --target wasm32-unknown-unknown` | **`0 errors`** |
| `npm run build` | **`0`**; the Node artefact re-stamped **`2.1.0`** |
| `node scripts/build-wasm-package.mjs` | **`exit 0`**; `@auspicion/provident-storeroom-js-wasm @ 2.1.0` staged |
| **the WASM arm's cells** | **`10` / `10`**, including `CW-11` and the real build |
| `realm-declaration` | **`3` / `3`**, the third region walked |
| **`npm run greens`** | **`CHAIN COMPLETE — 11 discovered runner(s), every one exit 0`** (live `103` / `103`) |
| **the installed battery** (packed, clean install) | **`EXIT 0`** — `14 PASS` · `1 LAYER-LIMIT` · `0 FAIL`; `provident-storeroom-2.1.0.tgz` |
| **`publish.sh --figures`** | **`ok`** — three shipped documents, three version lines, all `2.1.0` |
| **`publish.sh --cut-claims`** | **`ok`** — accepted 84, **refused 0**, **stale 0** |
| **`publish.sh --check`** | **`EXIT 0`** — every leg green; the only output beyond the pass is the expected *"tag(s) above do not match the manifest version `2.1.0`"* warning, because `v2.1.0` is the architect's tag and is not cut |

**WHAT SHIPS, AT ITS OWN README.** **Seven artefacts** — the main package, its five native platform packages, and the WebAssembly package — **with the `wasm` job
beside the matrix and `main` needing `[platform, wasm]`**, so the main package is published last. **`RELEASE-NOTES.md` §2.1.0** declares the class, the finding, the
six consumer-visible moves and the fifteen version sites; **the guide's §13.1 teaches `import { initSync, storeCreate }`**; and **both landings are byte-identical to
their authored homes**.

**WHAT DOES NOT MOVE**: the store's fifteen members · the arm's nineteen glue entries · every status and message · the closed fail set · the Node package's one
`storeCreate`, one `exports` arm and one declaration · the arm's `storeCreate(bindings, cfg)` · and every consumer already passing the glue namespace.

**THE RESIDUALS §3 NAMED STAND UNCHANGED** — the `STORE_RETIREMENT` finalizer's arm work, the `structuredClone` probe's measured cost, `O-3`/`SS-9`/`O-8` moot on
the WASM arm and owed on Node, and the two test files that reach `withAddon` through `artefact.mjs`'s re-export.

**THE ONE ACT LEFT IS THE ARCHITECT'S TAG.** `scripts/publish.sh --tag 2.1.0 --yes` prints the three tag lines and runs none of them (`release.md §4.1`); **no tag is
cut, no artefact is published, packed, installed or attested by this pass**, and the cut-state is not a document's to state (`D-57`).

---

## §14 · The ledger as it stands, `2026-11-29` — `2.1.1` is prepared, and the bundled-host defect is closed

**THE CLASS IS A PATCH — `2.1.1` — AND ITS SOURCE IS `AN-47`, THE DOWNSTREAM HANDOFF OF 2026-11-29.** **The release landing is commit `b5aaa37`; the
`linux-arm64` leg then measured a test-only race in the `RollbackCompacted` drive, fixed at `7a99a06` by giving the drive `DrivePath::unique` instead of a PID-keyed
scratch path.** **`scripts/publish.sh --check` passed on `b5aaa37`, the tag `v2.1.1` was moved from `9c4cfc3` to `7a99a06`, and the re-run at `7a99a06` passed all
seven jobs.** **`initSync` answered the glue module namespace; a native
namespace's exports are own data properties, but esbuild's `__export` makes them own accessors, and `isBindings` is own-data-only by `D-35`.** **So a bundled host
passed the package's own answer back and `storeCreate` refused it as *"a Proxy"*.** **`D-207` fixes the answer, not the gate**: `initSync` returns
`Object.fromEntries(Object.entries(GLUE))`, the same functions as own data members, so the caller passes it back unchanged. **The raw `InitOutput` is still refused
by name, and `storeCreate` and the declaration do not move.**

| the leg | the reading |
|---|---|
| `npm test` | **`1402` / `1402` / `0`**, **`0` skipped** |
| `npm run typecheck` | **`0`** |
| `cargo test` | **`690` passed / `0` failed** across twenty-three `test result: ok` lines |
| `cargo check --target wasm32-unknown-unknown` | **`0 errors`** |
| `npm run build` | **`0`**; the Node artefact re-stamped **`2.1.1`** |
| `node scripts/build-wasm-package.mjs` | **`exit 0`**; `@auspicion/provident-storeroom-js-wasm @ 2.1.1` staged |
| **the WASM arm's cells** | **`10` / `10`**, `CW-11` now reading own data descriptors |
| **the esbuild reproduction** | **the bundled consumer constructs, writes and reads** — `2.1.0` refused it with the Proxy spelling |
| `realm-declaration` | **`3` / `3`**, the third region walked |
| **`npm run greens`** | **`CHAIN COMPLETE — 11 discovered runner(s), every one exit 0`** (live `103` / `103`) |
| **the installed battery** (packed, clean install) | **`EXIT 0`** — `14 PASS` · `1 LAYER-LIMIT` · `0 FAIL`; `provident-storeroom-2.1.1.tgz` |
| **`publish.sh --figures`** | **`ok`** — three shipped documents, three version lines, all `2.1.1` |
| **`publish.sh --cut-claims`** | **`ok`** — accepted 84, **refused 0**, **stale 0** |
| **`publish.sh --check`** | **`EXIT 0`** on `b5aaa37` — every leg green; the expected tag warning is *"tag(s) above do not match the manifest version `2.1.1`"*, because `v2.1.1` is the architect's tag and was not cut at that instant |
| **the `linux-arm64` leg** | **the first `v2.1.1` run failed only there** — the `RollbackCompacted` drive's PID-keyed scratch path was shared by parallel cells; `7a99a06` gives it `DrivePath::unique`, and **the tag move's re-run passed all seven jobs** |

**WHAT SHIPS.** **Seven artefacts at `2.1.1`**, with the `wasm` job beside the matrix and `main` last. **`RELEASE-NOTES.md` §2.1.1** declares the patch, the defect,
the own-data answer and the fifteen version sites; **the guide's §13.1 says the answer is a plain data object and a bundled host needs no copy**; both landings are
byte-identical to their authored homes.

**WHAT DOES NOT MOVE**: the store's fifteen members · the arm's nineteen glue entries · every status and message · the closed fail set · the Node package's one
`storeCreate`, one `exports` arm and one declaration · `storeCreate(bindings, cfg)` · `isBindings` and its `D-35` no-accessor rule · and every consumer already
passing the bindings object.

**THE RESIDUALS §3 NAMED STAND UNCHANGED** — the `STORE_RETIREMENT` finalizer's arm work, the `structuredClone` probe's measured cost, `O-3`/`SS-9`/`O-8` moot on
the WASM arm and owed on Node, and the two test files that reach `withAddon` through `artefact.mjs`'s re-export.

**THE ONE ACT LEFT IS THE ARCHITECT'S TAG.** **No tag is cut, no artefact is published, packed, installed or attested by this pass**, and the cut-state is not a
document's to state (`D-57`).

---

## §15 · The ledger as it stands, `2026-11-30` — `2.1.2` is prepared, and the synchronous return is carried

**THE CLASS IS A PATCH — `2.1.2` — AND ITS SOURCE IS `AN-1`, THE DOWNSTREAM HANDOFF OF 2026-11-30.** **The landing is commit `5dd73bb`, pushed to
`origin/main`, and `scripts/publish.sh --check` passed on that clean, pushed tree.** **`deliver` collected every body's return, but the
all-synchronous arm installed no value map: `settle` answered `null` and `returnedValues` answered the frozen `{}` even where a body had returned a value.**
**`D-208` splits the two former `null` arms**: no settlement still answers `null`; a delivered set with no thenable answers `syncSettle(invoked)`, installed by
`settledAnswerSync` with **no `Promise` and no `await`**. **`PIN-6` keeps the write’s record answer; `D-149` item 2’s per-body rule now holds on both arms.**

| the leg | the reading |
|---|---|
| `npm test` | **`1403` / `1403` / `0`**, **`0` skipped** |
| `npm run typecheck` | **`0`** |
| `cargo test` | **`690` passed / `0` failed** |
| `npm run build` | **`0`**; the Node artefact re-stamped **`2.1.2`** |
| `node scripts/build-wasm-package.mjs` | **`exit 0`**; the wasm package staged at **`2.1.2`** |
| **the WASM arm’s cells** | **`10` / `10`** |
| `returned-values.test.mjs` | **`8` / `8`** — `RV-8` drives the sync returner, the mixed set and a sync delete; `RV-4`’s empty-arm control still passes |
| `delivery-settle.test.mjs` | **`12` / `12`** |
| **`npm run greens`** | **`CHAIN COMPLETE — 11 discovered runner(s), every one exit 0`** (live `103` / `103`) |
| **the installed battery** | **`EXIT 0`** — `14 PASS` · `1 LAYER-LIMIT` · `0 FAIL`; `provident-storeroom-2.1.2.tgz` |
| **`publish.sh --figures`** | **`ok`** — three shipped documents, three version lines, all `2.1.2` |
| **`publish.sh --cut-claims`** | **`ok`** — accepted 84, **refused 0**, **stale 0** |
| **`publish.sh --check`** | **`EXIT 0`** — every leg green; the expected tag warning is *"tag(s) above do not match the manifest version `2.1.2`"*, because `v2.1.2` is the architect's tag and is not cut |

**WHAT SHIPS.** **Seven artefacts at `2.1.2`**, with the wasm job beside the matrix and the main package last. **`RELEASE-NOTES.md` §2.1.2** declares the patch,
the set-scoped defect, the synchronous installer and the fifteen version sites; **the guide’s `returnedValues` clause says the map is body-scoped**, and both
landings are byte-identical to their authored homes.

**WHAT DOES NOT MOVE**: the store’s fifteen instance members · every status and message · the record’s three enumerable members and its own-name census ·
`bodyFailures`’ shape · the awaited arm · `Listener`’s `void` position (the runtime datum is declared at `returnedValues`) · and every consumer that reads
`returnedValues` uniformly.

**`2.1.1` WAS NEVER PUBLIC.** Its staged artefacts are superseded by this patch and should be rejected rather than approved. **THE ONE ACT LEFT IS THE
ARCHITECT’S TAG.** **No tag is cut, no artefact is published, packed, installed or attested by this pass**, and the cut-state is not a document’s to state
(`D-57`).

---

## §16 · `2.1.2` IS PUBLISHED, `2026-11-30` — the synchronous return is live on both arms

**`v2.1.2` → `8d60769`, and the release is PUBLISHED.** **The workflow run `46509042231` completed with all seven jobs successful; the seven staged
artefacts were approved by the architect (`rarasey`) with npm’s deferred 2FA, and the registry now answers `2.1.2` as `latest` for all seven names.**

| the release | the reading |
|---|---|
| tag | **`v2.1.2` → `8d60769`** |
| workflow | **run `46509042231` — completed / success**, all seven jobs |
| npm `latest` | **`2.1.2`** on the main package, the five native packages and the WebAssembly package |
| provenance | **SLSA v1** on the main package; publisher **GitHub Actions**, approver **`rarasey`** |
| first-stage proof | `@auspicion/provident-storeroom-js-linux-x64-gnu@2.1.2` approved and published; the remaining six approved in order, main last |
| released-bytes drive | a clean `/tmp` install of `provident-storeroom@2.1.2` and `@auspicion/provident-storeroom-js-wasm@2.1.2`: the Node arm’s sync returner answers `returnedValues {h: {sync:true}}` with **no thenable**, and the wasm arm’s `initSync` → `storeCreate` answers `{wh: {wasm:true}}` with **no thenable** and reads the value back |

**WHAT WAS PUBLISHED IS EXACTLY WHAT §15 MEASURED.** The seven artefacts are the staged bytes of the successful tag run; the release notes’ §2.1.2, the guide’s
body-scoped clause and both landings travelled with them. **`2.1.0` AND `2.1.1` WERE NEVER PUBLIC**, so no deprecation is owed for either; **`2.0.1` remains the
prior public version.**

**THE RELEASE ACT IS DONE.** The only named residual is the usual one: a fresh clone cannot run green until the Node artefact is built, because the `.node` is
untracked and gitignored (`§4`). **No further tag, publish, pack, install or attestation is owed by this pass.**

---

## §17 · The ledger as it stands, `2026-11-30` — `2.2.0` is prepared, and the receipt members are typed

**THE CLASS IS A MINOR — `2.2.0` — AND ITS SOURCE IS `AN-49`, THE DOWNSTREAM TYPED-SURFACE HANDOFF OF 2026-11-30.** **The landing is commit `91964fc`, pushed to `origin/main`; `scripts/publish.sh --check` passed on that clean, pushed tree.** **Eleven runtime receipt members were
declared only by prose, or not at all: `WriteRecord`’s `discarded`, `log`, `bodyFailures` and `returnedValues`; `DeleteRecord`’s `log`, `bodyFailures` and
`returnedValues`; and `RollbackRecord`’s `discarded`, `log`, `bodyFailures` and `returnedValues`.** **`D-209` types all eleven with the prose’s shapes; the
runtime is unmoved and every runtime accessor keeps its device.**

| the leg | the reading |
|---|---|
| `npm test` | **`1403` / `1403` / `0`**, **`0` skipped** |
| `npm run typecheck` | **`0`** — the consumer fixture reads all eleven with no cast |
| `cargo test` | **`690` passed / `0` failed** |
| `npm run build` | **`0`**; the Node artefact re-stamped **`2.2.0`** |
| `node scripts/build-wasm-package.mjs` | **`exit 0`**; the wasm package staged at **`2.2.0`** |
| **the WASM arm’s cells** | **`10` / `10`** |
| `blind-entry-module.test.mjs` | **`15` / `15`** — the declared-member rows read seven / nine / seven |
| `surface.test.mjs` | **`36` / `36`** — the runtime own-name rows are the control and take no byte |
| `returned-values` · `delivery-settle` | **`20` / `20`** |
| **`npm run greens`** | **`CHAIN COMPLETE — 11 discovered runner(s), every one exit 0`** (live `103` / `103`) |
| **the installed battery** | **`EXIT 0`** — `14 PASS` · `1 LAYER-LIMIT` · `0 FAIL`; `provident-storeroom-2.2.0.tgz` |
| **`publish.sh --figures`** | **`ok`** — three shipped documents, three version lines, all `2.2.0` |
| **`publish.sh --cut-claims`** | **`ok`** — accepted 84, **refused 0**, **stale 0** |
| **`publish.sh --check`** | **`EXIT 0`** — every leg green; the expected tag warning is *"tag(s) above do not match the manifest version `2.2.0`"*, because `v2.2.0` is the architect’s tag and is not cut |

**WHAT SHIPS.** **Seven artefacts at `2.2.0`**, with the wasm job beside the matrix and the main package last. **`RELEASE-NOTES.md` §2.2.0** declares the minor, the
eleven typed members and the fifteen version sites; the guide names the receipt members as typed, and both landings are byte-identical to their authored homes.

**WHAT DOES NOT MOVE**: every runtime member, shape, device, refusal and record answer · `Object.keys` on all three records · every deep-equality · the module’s
one value-level name · the instance’s fifteen own members · `Listener`’s `void` position and its `D-208` reading · and every consumer already reading these
members through a cast.

**THE ONE ACT LEFT IS THE ARCHITECT’S TAG.** **No tag is cut, no artefact is published, packed, installed or attested by this pass**, and the cut-state is not a
document’s to state (`D-57`).

---

## §18 · The ledger as it stands, `2026-12-03` — `2.2.1` is prepared, and the wasm arm’s adopted listeners are armed

**THE CLASS IS A PATCH — `2.2.1` — AND ITS SOURCE IS `AN-52`, THE DOWNSTREAM WASM-LISTENERS HANDOFF OF 2026-12-03.** **A non-empty `cfg.listeners` was
adopted by the Rust store but never entered the package’s own registry on the WebAssembly arm: the construction’s arming walk was gated by
`isPlainObjectValue`, the data predicate, which on that arm is the `structuredClone` probe. A `cfg` carrying a listener function is not cloneable, so the
gate answered `false` and the walk was skipped whole. A later write named the handle in `triggered` and delivered nothing; the creation’s own delivery was
silent for the same reason.**

**`D-210` moves the gate to `isPlainObjectCarrier(cfg)` — the predicate `encodeConfig`’s own `cfg` gate already takes — and adds `CW-12`, which asserts
the post-construction write’s delivery and a creation-time repair’s delivery. The store, the wasm glue, every status and every declared member are unmoved.**

| the leg | the reading |
|---|---|
| `npm test` | **`1404` / `1404` / `0`**, **`0` skipped** |
| `npm run typecheck` | **`0`** |
| `cargo test` | **`690` passed / `0` failed** |
| `npm run build` | **`0`**; the Node artefact re-stamped **`2.2.1`** |
| `node scripts/build-wasm-package.mjs` | **`exit 0`**; the wasm package staged at **`2.2.1`** |
| **the WASM arm’s cells** | **`11` / `11`** — `CW-12` is the new cell |
| **`npm run greens`** | **`CHAIN COMPLETE — 11 discovered runner(s), every one exit 0`** (live `103` / `103`) |
| **the installed battery** | **`EXIT 0`** — `14 PASS` · `1 LAYER-LIMIT` · `0 FAIL`; `provident-storeroom-2.2.1.tgz` |
| **`publish.sh --figures`** | **`ok`** — three shipped documents, three version lines, all `2.2.1` |
| **`publish.sh --cut-claims`** | **`ok`** — accepted 84, **refused 0**, **stale 0** |
| **`publish.sh --check`** | **NOT RUN TO COMPLETION** — the preflight’s first gate refuses a HEAD that differs from `origin/main`; this tree carries the fix and the prep commits locally. Once they are pushed, the clean-tree preflight is the next act |

**WHAT SHIPS.** **Seven artefacts at `2.2.1`**, with the wasm job beside the matrix and the main package last. **`RELEASE-NOTES.md` §2.2.1** declares the
patch, the carrier-predicate correction, both delivery instants and the fifteen version sites; the guide’s existing `cfg.listeners[]` clauses are now true on
both arms with no guide byte moving, and both landings are byte-identical to their authored homes.

**WHAT DOES NOT MOVE**: the Node arm’s delivery · every runtime member, shape, device, refusal and record answer · the instance’s fifteen own members ·
the module’s one value-level name · the store’s `triggered` pairs · the wasm export set · and the `cfg.listeners` element shape.

**THE ONE ACT LEFT IS THE ARCHITECT’S PUSH, PREFLIGHT AND TAG.** **No tag is cut, no artefact is published, packed, installed or attested by this pass**,
and the cut-state is not a document’s to state (`D-57`).
