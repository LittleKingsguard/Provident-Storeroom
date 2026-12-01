// `provident-storeroom` — **THE AUTHORED TYPE DECLARATION OF THE PUBLISHED NODE ESM BINDING**
// (`docs/specs/storeroom-publish/contract.md §2.4`; `docs/specs/storeroom-publish/distribution.md §5`;
// `PUB-DD-3`; `Q3-4`).
//
// **THIS FILE IS HAND-AUTHORED AND NOT GENERATED** (`§2.4` item 1; `PUB-DD-21`): it carries no generation
// banner, no build-time code generator produces it, and it is the file the package's own `types` field
// reaches and the package's own `files` allowlist ships.
//
// **IT DECLARES THREE THINGS AND NOTHING ELSE** (`distribution.md §5.2`): (1) the claimed entry's OWN
// NAMED EXPORT SET — **ONE NAME, `storeCreate`, AND NOTHING ELSE** (`surface.md §2.9` item 1's `A127`
// clause; `docs/decisions.md` · `A127`/`A128`, 2026-10-16: the module-level count is `11 → 1` ✓, the
// deprecation window of `A128`'s fiat being declared away at that clause); (2) the instance's own member
// set, **FOURTEEN OWN MEMBERS AND NOTHING ELSE — `10 + 1 + 1 + 2 = 14` ✓** (`distribution.md §5.2` item 2 read
// with `surface.md §2.4` item 9 (f)'s `A127` clause): **THE TEN METHODS** `read(address, tier?)` ·
// `readLiteral(address, tier?)` · `write(address, tier, value, commit?)` · `delete(address, tier?)` ·
// `rollback(opId)` · `listen(handle, addresses)` · `unlisten(handle)` · `addConstraint(pair, constraint)` ·
// `constraintOn(pair, constraint)` · `constraintOff(pair, constraint)`, **PLUS `register(handle, listener)
// -> undefined`, `constraints() -> ConstraintPair[]`, `removeListener(handle) -> undefined` AND
// `removeConstraint(pair) -> undefined`** — the first two the singles the 2026-10-18 clause below names, the
// last two the members `contract.md §2.7` item 9 adds — the first being the
// listener registration, the second the registered-pair read; **`settle(record) -> undefined` STOOD HERE
// AS THE ORDERING SEAM AND IS REMOVED WHOLE** (the clause below carries the mark and the ruling); and (3) the
// failure surface, a thrown plain object with exactly
// `{status, message, log, address}` — **THREE MEMBERS FROM 2026-10-16, `2 → 3`, on the architect's ruling *"Bubble
// the message log to the client on failure, override any clauses that forbid this."*** (`surface.md §2.5`'s
// clause of that date, the crossing form's ONE home; **the ONE figure that moves is the arity, and
// `storeCreate` remains the namespace's one name and the product its twelve own members**).
//
// **⟶ AND THE FORM IS FOUR MEMBERS FROM 2026-10-29 — `D-77`, THE ARCHITECT'S RULING, ONE WORD: *"New member"*.**
// `RCA-8(g)` ANNOTATE-BESIDE: **the sentence above stands BYTE-FOR-BYTE as the reading of 2026-10-16 and is read
// THROUGH THIS one; the operative member set is `{status, message, log, address}`, `4` members, and the fourth is
// WHICH ACT WAS REFUSED** — the address the refusal is about, a segment array in the caller's own domain or the
// declared `null` where nothing is nameable — **so a caller can tell its own refused act from a listener's whose
// act was refused with the same `status`, the same `message` and the same entries.** **THE CLOSED STATUS SET IS NOT
// REACHED (twenty stands) AND NO OTHER FIGURE OF THIS HEADER MOVES.** (`storeCreate`'s one name, the product's
// fourteen own members, `LogEntry`'s five and the twelve/ten method figures are unmoved.)
//
// **⟶ AND THE METHOD LIST ABOVE CARRIES ONE STALE SPELLING AND ONE STALE ARITY, SUPERSEDED HERE, 2026-10-19:**
// **`listen` IS `listen(handle, addresses)` AND NOT `listen(address)` — arity `2`, position `1` the
// caller-spelled `handle` (a non-empty `string`) and position `2` `addresses`, a SET of addresses whose
// member is an address and whose EMPTY ARRAY is in the domain** (`docs/specs/storeroom-held-listener-identity/
// contract.md §2.2` item 1; `listen-verb.md §1` item 1 and `§2.2` items 1–2: the arity figure moves `1 → 2`
// at four declared sites, each needing its own dated clause). **THE BYTES LISTING `listen(address)` STAND AS
// THE PRE-2026-10-18 READING AND ARE READ THROUGH THIS CLAUSE** (`DEF-2026-10-02`: no whole-file rewrite).
//
// **⟶ AND THE MEMBER-SET FIGURE ABOVE IS SUPERSEDED AND IS READ THROUGH THIS CLAUSE, 2026-10-18: THE
// OPERATIVE SET IS TWELVE OWN MEMBERS, `10 + 1 + 1 = 12` ✓ — THE TEN METHODS, `register` AND `constraints`** —
// declared at `surface.md §2.4` item 9 (f)'s clause of that date, which moves the set `13 → 12` on the
// architect's rulings of 2026-10-18, VERBATIM: *"Settle is redundant because the kernel is always in the
// loop."* · *"Always route to the kernel, because the JS code does not decide whether constraints trigger."* ·
// *"The kernel is always supposed to be in the middle. Any occasion where the write path is not governed by
// the kernel is a hallucination."* **`settle` IS THE MEMBER THAT LEAVES AND NO OTHER MEMBER MOVES WITH IT**
// (`§2.4` item 9's `REMOVED-WHOLE` pointer of the same date, whose own words are *"NO DRIVE MAY ASSERT A CALL
// OF `settle` FROM THIS DATE, ON ANY INSTANCE, FOR ANY ARGUMENT"*). **THE TWO REMAINING SINGLES ARE `register`
// AND `constraints`, AND THEY ARE NAMED BECAUSE A LONE `+1` WOULD NOT COMPUTE.** **SO A DECLARATION FILE THAT
// STILL DECLARES A `settle(record) -> undefined` MEMBER AT ANY POSITION, OR THAT READS THIRTEEN OWN MEMBERS,
// AFTER THIS DATE IS A FINDING BY THAT CLAUSE'S OWN WORDS** (`surface.md §2.4` item 9 (f)'s clause of
// 2026-10-18, item 4: *"a declaration file that still reads THIRTEEN own members, or that declares a
// `settle(record) -> undefined` member at any position, after this date is a FINDING"*). **THE BYTES ABOVE
// STAND AS THE `A127` PASS'S READING (`DEF-2026-10-02`: no whole-file rewrite) and every "twelve own members"
// figure in this file is read through the 2026-10-17 thirteen-mark and through THIS clause as TWELVE AGAIN,
// with the thirteen being the 2026-10-17 reading and not the operative one.** **THE TWO ROUTES THAT WOULD
// HAVE MOVED THE SET EARLIER ARE STILL REFUSED BY NAME AND NEITHER IS ONE OF THESE** (`§2.5`'s clause of
// 2026-10-16: a `constraintLog(commit)` reader and a second module-namespace name).
//
// **⟶ AND THE MEMBER-SET FIGURE ABOVE IS SUPERSEDED AND IS READ THROUGH THIS CLAUSE, 2026-10-19: THE
// OPERATIVE SET IS FOURTEEN OWN MEMBERS, `10 + 1 + 1 + 2 = 14` ✓ — THE TEN METHODS, `register`, `constraints`
// AND THE TWO REMOVE MEMBERS `removeListener(handle)` AND `removeConstraint(pair)`** — **WHICH SUPERSEDES THE
// METHOD LIST'S OWN *"THE TWO REMAINING SINGLES ARE `register` AND `constraints`"* OF 2026-10-18: the singles
// that remain are still those two, and the fourteen-member set carries them PLUS the two remove members, so
// no reader counts the `+ 2` into the singles** — declared at
// `docs/specs/storeroom-held-listener-identity/contract.md §2.7` item 9, THE MEMBER SET `14`, whose own list
// is `{ read, readLiteral, write, delete, rollback, listen, unlisten, addConstraint, constraintOn,
// constraintOff, register, constraints, removeListener, removeConstraint }`. **THE FIGURE MOVES `12 → 14`
// and the two new members are reached through the factory's product ALONE — the module namespace keeps its
// ONE name (`11 → 1` ✓), because the two new members are NOT module exports** (`contract.md §2.7` item 9's
// `[CENSUS]` and its closing clause). **AND THE `12 → 13` FIGURE IS WITHDRAWN BY NAME: the thirteen-mark of
// 2026-10-17 is a SUPERSEDED READING and was never the operative one** (`P: docs/pending.md · (AA-5)`,
// verbatim: *"the member set is 14 and the `12 → 13` figure is withdrawn by name"*). **SO EVERY "twelve own
// members" FIGURE BELOW — the `A127` pass's reading at its own bytes, the 2026-10-18 clause's operative
// `TWELVE`, and `StoreInstance`'s `"THE TWELVE"` — IS READ THROUGH THIS CLAUSE AS FOURTEEN, and a
// declaration file that declares twelve while the product ships fourteen is the FINDING `contract.md §2.7`
// item 9 exists to prevent.** **THE TWO ROUTES THAT WOULD HAVE MOVED THE SET EARLIER ARE STILL REFUSED BY
// NAME AND NEITHER IS ONE OF THESE** (`§2.5`'s clause of 2026-10-16: a `constraintLog(commit)` reader and a
// second module-namespace name) — the 2026-10-18 paragraph's closing sentence above stands BYTE-FOR-BYTE and
// is read through this clause.
//
// **THE TEN METHODS TAKE THE RECEIVER'S OWN POSITION AWAY: `8 → 1` ✓ AND `4 → 12` ✓** (`surface.md §2.9`
// item 1's and `§2.4` item 9 (f)'s `A127` clauses). The seven verbs that reach the store are METHODS of the
// object `storeCreate` returned, so **NO DECLARED SIGNATURE CARRIES A LEADING `instance` POSITION** — the
// receiver is not a position — and the module namespace's own spelling, not a second name at any layer,
// is what a consumer reaches them through. **`on` AND `off` ARE MERGED AWAY BY `A127` AND ARE NOT
// MEMBERS**: the listener registration route is `listen` + `register` and its withdrawal is `unlisten`.
//
// **AND THE RECORDS THOSE METHODS ANSWER WITH ARE DECLARED BESIDE THEM, WHICH IS STILL PART (1) AND NOT A
// FOURTH THING**: `Address` · `Tier` · `TierSet` · `StoreConfig` · `BaseState` · `JournalOp` ·
// `WriteRecord` · `DeleteRecord` · `RollbackRecord` · `Handle` · `Listener` are the SHAPES OF THE
// ARGUMENTS AND OF THE ANSWERS, in `DD-39`'s own member spellings (the sibling directory's `contract.md
// §0.2`), and a declaration that did not carry them would declare one name and no surface. **None of
// them is a STORE type**: no register, no anchor, no tier tree, no journal and no store verb is declared
// here (`§5.2` item 4).
//
// **AND TWO MORE SHAPES STAND BESIDE THOSE ELEVEN WITHOUT A BYTE OF EITHER BEING MINTED HERE, BECAUSE THE
// WRITE'S COMMIT POSITION IS THE KERNEL'S OWN RECORD AND NOT THIS PACKAGE'S** (`§2.4` item 9
// (f)'s *"each with its argument types"* read with its *"no `pending`-shaped record type this unit does
// not declare"*): **`AttemptRef` (`1` member) and `CommitRecord` (`4` members — `attempt` · `op` ·
// `triggered` · `pending`) are THE KERNEL'S OWN NAMED SHAPES, DECLARED BY THE KERNEL AND NOT BY THIS
// UNIT** (`kernel-surface.md §1` item 4's closed record enumeration; its `§2.1` item 2 for the record's
// four members; `attempt-lifecycle.md §2.4` item 1 for the one-member `AttemptRef`) — so the record position
// carries its own `pending` member and this file MINTS NO RECORD TYPE OF ITS OWN to carry it.
// **⟶ RE-DERIVED BY NAME, 2026-11-01 — THE SENTENCE ABOVE IS SUPERSEDED IN FACT AND STANDS AS THE READING OF ITS
// OWN DATE, READ THROUGH THIS CLAUSE** (`RCA-8(g)` ANNOTATE-BESIDE; `strata/decisions.md` · `D-101`, whose
// `⟶ ANSWERED` clause is the architect's word of that date, verbatim: *"Widen the position to its class test"*).
// **THE COMMIT POSITION'S DECLARED TYPE IS `CommitCarrier` — THE CLASS TEST'S OWN CLASS, ONE member, `pending`,
// spelled exactly as `CommitRecord.pending` spells it — declared and exported at this file's end, and `write`'s
// fourth position names it** (`bindings/js/src/entry/delivery.mjs:27`-`:54`, the predicate at `:39`; the position's
// own docblock already wrote the class test, and the type now agrees with it). **SO THE PASS DOES MINT ONE RECORD
// TYPE, AND THE SENTENCE'S *"this file MINTS NO RECORD TYPE OF ITS OWN to carry it"* IS WITHDRAWN BY NAME —
// withdrawn as a READING, while its bytes stand above byte-for-byte.** **`CommitRecord` KEEPS EVERY BYTE, ITS FOUR
// MEMBERS AND ITS EXPORT**: what it loses is being the position's SOLE declared type — it is ONE CARRIER of the
// class and never the position's only type — **and a `pending`-shaped name now stands in a file that said it
// minted none.**
// **`AttemptRef` and `CommitRecord` are therefore not STORE types either, and not store records**: they
// are kernel-side shapes, cited from their own unit's declaration.
// **⟶ AND THE POSITION THEY ARE CITED FOR MOVED WITH `settle`'s REMOVAL, 2026-10-18**: `settle`'s own
// argument is gone with the member, and these two shapes now stand here for the ONE position that still
// reads a `CommitRecord` — the `commit` argument of `write` (`§2.4` item 9 (g) item 1's class test, the
// record position `A120` (1) admits). **THE SHAPES THEMSELVES ARE UNMOVED AND `CommitRecord` KEEPS ITS
// `FOUR` MEMBERS, `pending` AMONG THEM** (`§2.4` item 9's adoption-machinery clause of that date, item
// `(vi)`: *"THE ADOPTION SYSTEM CONSUMED IT AND DID NOT OWN IT"*).
//
// **AND THE ONE THING THIS DECLARATION MUST NOT CARRY, STATED SO THE FINDING RULE IS CHECKABLE**
// (`distribution.md §5.2` item 4): **it declares NO store type, NO store verb, NO `findAddress`, NO
// release verb and NO constraint or repair seam** — each of those is a declaration the sibling directory
// refuses, and a declaration file carrying one would declare a surface the package does not publish.
//
// **⟶ AND THE LIMITS OF THIS FILE ARE STATED RATHER THAN IMPLIED, ADDED 2026-10-17** (`DEF-2026-10-16-Q`:
// *"`bindings/js/index.d.ts` IS TYPE-CHECKED NOWHERE, AND THE TYPES SHIP TO CONSUMERS"*). **NOTHING IN THIS
// REPOSITORY TYPE-CHECKS THIS FILE — no `tsc`, no `tsd`, no `checkJs` and no type-test file anywhere in the
// tree — so EVERY CHANGE MADE HERE IS TEXTUAL: it is a claim read by a HUMAN and by a consumer's own
// compiler, never a claim this repository's own suite can fail on.** **THE THREE CLAIMS A `TypeScript`
// DECLARATION CANNOT ENFORCE, EACH NAMED SO NO READER READS THEM AS ENFORCED:**
// 1. **`tier?: TierSet` CANNOT EXPRESS SUPPLIED-VERSUS-OMITTED `undefined`** (`PAR-JS-6`: a SUPPLIED
//    `undefined` at the tier position is PRESENT and takes the store's `AddressMalformed`, while the call
//    that supplied NOTHING there folds to the ABSENT row). An optional parameter admits both spellings
//    identically and no type can separate them; the distinction is a RUNTIME one, driven at
//    `a127-surface.test.mjs`.
// 2. **`Address = readonly (string | number)[]` CANNOT EXPRESS NON-NEGATIVE INTEGER** (`PAR-JS-5`). The
//    domain is a string key or a non-negative integer a `u64` can carry exactly; `number` admits `-1`,
//    `1.5`, `NaN` and `Infinity`, each of which the boundary REFUSES with the store's own
//    `AddressMalformed`. The narrowest lawful widening a declaration can make is `number`, and this file
//    makes it.
// 3. **THE INSTANCE'S *"TWELVE OWN MEMBERS AND NOTHING ELSE"* IS NOT STRUCTURALLY ENFORCEABLE HERE**
//    (`§2.4` item 9 (f)'s `A127` clause; `§2.9` item 1's) — **AND THE COUNT IT NAMES IS THE SUPERSEDED ONE:
//    THE OPERATIVE FIGURE IS FOURTEEN, read through the member-set clause of 2026-10-19 above**
//    (`docs/specs/storeroom-held-listener-identity/contract.md §2.7` item 9). An interface declares the
//    members a value HAS
//    and constrains no excess member, so a product carrying a thirteenth own member still satisfies
//    `StoreInstance`. The count is driven at the boundary instead (`a127-surface.test.mjs`'s
//    `Object.getOwnPropertyNames` cell, which exists precisely because this declaration cannot fail on it).

/**
 * A position in the register: the address a verb is called at, as a sequence of path segments.
 *
 * **A SEGMENT IS A `string` (a key) OR A NON-NEGATIVE INTEGER (an index)** — `PAR-JS-5`'s own domain, and the
 * domain the shipped walk admits and the store's own records return. **`readonly string[]` WAS THE SHIPPED
 * DECLARATION AND IS FALSE OF EVERY ADDRESS CARRYING AN INDEX**, so a consumer compiling the lawful
 * `read(instance, ['key', 0])` met a type error on a correct call.
 */
export type Address = readonly (string | number)[];

/**
 * The tier a verb is called at: the store's own persistence tokens.
 *
 * **THE DOMAIN IS THE STORE'S THREE TOKENS — `'mem'` · `'file'` · `'temp'`** (`PAR-JS-6` · `PAR-JS-7` ·
 * `PAR-JS-11`; the store's own tier row). **`'mem' | 'file'` WAS THE SHIPPED DECLARATION AND DROPPED
 * `'temp'`**, mis-typing a lawful third token as a value outside the domain.
 */
export type Tier = 'mem' | 'file' | 'temp';

/**
 * **THE READER'S ARITY, DECLARED BECAUSE IT IS NOT THE WRITER'S** (`PAR-JS-6`; `crossing.md §1.3`'s
 * `TierArg` row 2): on `read` and `readLiteral` a tier is ABSENT, ONE token, or an ARRAY of tokens read as an
 * ANY-MATCH set. **On `write` and `delete` an array is outside the domain — the array spelling is the
 * reader's arity — so those two verbs take the single token `Tier` alone** (`PAR-JS-7` · `PAR-JS-11`).
 */
export type TierSet = Tier | readonly Tier[];

/**
 * **THE TIERED READOUT'S ANSWER — AND THIS ALIAS IS `readTiered`'s RETURN TYPE** (`PIN-3`'s three node
 * forms; the architect's `Q-2` answer, *"the declared `TieredNode` union"*). **IT IS THE RETURN POSITION'S OWN
 * DECLARATION AND NOT A TYPE LINE BESIDE IT**, and a `TieredNode` used anywhere else is forbidden.
 *
 * **THE SHAPE IS A TOTAL FUNCTION OF NODE KIND**: an OBJECT node is `{ _tier, …members }` with its members
 * INLINE; an ARRAY node is `{ _tier, value: [ … ] }`; a LEAF node is `{ _tier, value: <the literal> }`. So
 * every node of the answer is an OBJECT and no node's answer is a primitive or a bare array.
 *
 * **`_tier` IS THAT NODE'S OWN TIER — never a set**: `TierSet` is the ARGUMENT's type, and this answer
 * carries one of `Tier`'s three tokens at each node and nothing else.
 */
export type TieredNode =
  | { readonly _tier: Tier; readonly [member: string]: TieredNode | Tier }
  | { readonly _tier: Tier; readonly value: readonly TieredNode[] }
  | { readonly _tier: Tier; readonly value: number | string | boolean };


/**
 * The configuration a store is constructed from — **the store's FOUR declared keys and no FIFTH**
 * (`filePath` · `journalLength` · `listeners` · `constraints`), each passed through WITHOUT a default, a
 * rename or a key of this package's own.
 *
 * **⟶ RE-SPELLED 2026-10-15 (`surface.md §2.1`'s `cfg` block and its dated clause of 2026-10-15;
 * `contract.md` `DD-36` as amended 2026-10-15; `parameter-semantics.md §2.21` = `PAR-JS-21`): this cell as
 * filed read *"the store's THREE declared keys and no fourth"* and is re-spelled IN PLACE to the four-key,
 * no-FIFTH reading — the fourth declared key is `constraints`, whose own declaration stands below, and the
 * set's declared arity is `4`.** **NO OTHER CELL OF THIS FILE MOVES** (`distribution.md §5.2`), **READ AT
 * THE FIGURES `A127` MOVED** — the entry's `1` named export (`11 → 1` ✓), the addon's `5`, the instance's
 * `12` own members (`4 → 12` ✓), the kernel's `5` and the store's `8` register rows.
 */
export interface StoreConfig {
  /** The journal's declared length: a positive integer (`PAR-JS-3`). */
  readonly journalLength: number;
  /**
   * The listeners a construction adopts (`PAR-JS-4`): an array of `{ address, handle, listener }` records, the
   * EMPTY array included.
   *
   * **AND THE KEY IS REQUIRED, NOT OPTIONAL**: an ABSENT `listeners` is the ONE absence the construction
   * does not admit and answers `AddressMalformed` for, so `listeners?` — the shipped spelling — invited a
   * call that can never construct. **The ELEMENT SHAPE IS THE STORE'S TO REFUSE**: a member that is not an
   * `{ address, handle, listener }` record, or whose `handle` is not a plain non-empty `string`, is admitted
   * here and refused by the store's own construction, because the package mints no second refusal for that
   * position.
   *
   * **⟶ AND THE ELEMENT'S THIRD MEMBER IS REQUIRED FROM 2026-11-06 — `PIN-8`, `PIN-9`, `D-123` item `2`.** The
   * record is `{ address, handle, listener }`, **`listener: Listener`**, and **it NEVER CROSSES**: the encoder
   * drops it at the crossing exactly as a `cfg.constraints` element's `constraint` is dropped (`D-26`'s move one
   * key over), the store's `ListenerEntry` and its `{address, handle}` record stay two-membered, and **the
   * PACKAGE arms the substance** into its own registry at the construction — so **the adopted handle holds a body
   * from the instant the instance exists.** **AN ENTRY THAT CARRIES NO FUNCTION IS REFUSED — IT IS NOT A
   * LISTENER — and the refusal precedes the construction's first filesystem act**, so no file is ever created
   * for it (`PIN-9`; `contract.md §10.4` part 5): the architect's ground is his own, *"Why would a listener that
   * doesn't have a function to fire on the listened address be accepted?"* **AFTER THE CONSTRAINTS PASS AND
   * AFTER THE SAVE, THE ADOPTED LISTENERS WHOSE WATCHED ADDRESS RESOLVES ARE FIRED — ONCE PER DISTINCT HANDLE,
   * WITH THAT ADDRESS AS THEIR ONE ARGUMENT** (`D-123` item `2`; `PIN-6`; `D-125` item `1`), and a body that
   * throws there refuses the act at rank `21` `ListenerBodyThrew`.
   */
  readonly listeners: readonly unknown[];
  /**
   * The file the file tier is backed by, where one is declared (`PAR-JS-2`; ABSENT is in domain).
   *
   * **⟦ THIS MEMBER IS THE DECLARATION'S ONE REALM-CONDITIONAL BYTE** (`D-155` item 2; the marker's home is
   * `docs/L3/wasm-realm/design.md` §6). **THE TWO COMMENT LINES THAT BRACKET THE MEMBER BELOW — both at this
   * member's own two-space depth, and neither carrying a member's name-and-colon or name-and-paren shape —
   * DELIMIT THE ONE REGION `scripts/emit-declarations.mjs` READS.** They are comment lines at that depth on
   * purpose: neither the member read a battery file performs on this interface nor the `StoreStatus` union's
   * census read can see them, so the marker stands in this file without moving a member census, a status
   * count or a rank.
   *
   * **WHAT THE SCRIPT EMITS FROM THAT REGION: TWO DECLARATIONS, AND NO SECOND HAND-AUTHORED SURFACE.** The
   * **NODE** arm's declaration is **this file's own bytes with the region unchanged** — the script asserts
   * that identity byte for byte — and the **WASM** arm's is the same bytes with **exactly the region's body**
   * replaced by `readonly filePath?: never;`. **So the WASM arm's emission replaces the region's body with
   * `filePath?: never`** (`D-155` item 2), **and nothing outside the region differs between the two arms.**
   *
   * **AND THE MEMBER'S PRESENCE AND ITS OPTIONALITY ARE IDENTICAL ON BOTH ARMS.** `never` narrows the
   * **value's** type; it does not remove the member, and it does not make the member required — `filePath` is
   * a DECLARED and OPTIONAL member on either arm, and only a `string` supplied in that position is refused
   * (as a compile error) on the WASM arm. **That is what keeps `StoreConfig`'s census cell byte-identical
   * across the arms**: the six members read in the same order with the same optional markers, so one cell
   * serves both emissions unchanged.
   *
   * **THE WASM ARM'S FILE PATH IS NOT DECLARED HERE**: a second package, a second artefact or a subpath is
   * the publish shape's question (`D-4`; `wasm-realm.md §3(b)`, `SILENT` in this pass), so the script takes
   * its output directory from its own argument and defaults to a build directory it creates.
   */
  // ⟦realm:filePath:begin⟧
  readonly filePath?: string;
  // ⟦realm:filePath:end⟧
  /**
   * **⟶ ADDED 2026-10-15 (`parameter-semantics.md §2.21`; `surface.md §2.1`'s `cfg` block dated
   * 2026-10-15; `contract.md §8.1` #16) — THE FOURTH DECLARED KEY: THE CONSTRUCTION'S CONSTRAINT LIST**,
   * an array of `{ address, id }` pairs (`[{ address: [key], id: 'c1' }]`).
   *
   * **IT IS OPTIONAL AND ITS ABSENCE IS IN DOMAIN** — *"an ABSENT `constraints` is the ordinary
   * no-constraint store, and no default is declared for it"* — **and every element and every shape outside
   * the list is refused at the store's own construction with ITS OWN code and ITS OWN message**, which is
   * why the element type is the caller's own shape and not a narrowed record here.
   *
   * **⟶ AMENDED 2026-10-24 (`D-26`, verbatim: *"The batch in cfg.constraints must supply functions"*): THE
   * ELEMENT IS THREE MEMBERS AND THE FUNCTION IS REQUIRED. The pair is the element's ADDRESSING and the
   * function is its SUBSTANCE — the reading the use-case record has carried since 2026-10-16, now the
   * declaration's own. THE STORE NEVER SEES THE FUNCTION**: a JavaScript function cannot cross into Rust at
   * any depth, so the crossing carries the pair and **the PACKAGE arms the substance** at construction
   * through the same act the add route performs (`D-26` items 3–4). The state this key's earlier prose named
   * — *"a well-formed element that carried no function … is NOT a carried pair"* — therefore **HAS NO
   * PRODUCER ON THIS ROUTE**: a batch element is always carried.
   *
   * **AND THE ELEMENT'S `id` IS THE PAIR'S HANDLE, A HANDLE IS INSTANCE-SCOPED AND UNIQUE, AND TWO RULES
   * FOLLOW THAT ARE DIFFERENT RULES FOR DIFFERENT ACTS — a declaration that conflates them gets both wrong**
   * (`D-23`, verbatim: *"Setting a constraint should expect a handle name to be used for handle and
   * process/error logging purposes"*; `D-24`, verbatim: *"The handle becomes the id - the handle needs to be
   * unique regardless, and setting a duplicate handle is an overwrite"*; `D-27`'s own table):
   *
   * | act | a repeated handle |
   * |---|---|
   * | **this key, `cfg.constraints`** | **REJECTED** — the list is ONE supplied act, so an internal ambiguity is malformed input and not a second write |
   * | **`addConstraint(pair, constraint)`** | **OVERWRITE** — acts are separate in time, so a later one replaces the earlier |
   *
   * **SO, AT CONSTRUCTION, TWO REFUSALS THAT THE STORE CANNOT TAKE AND THE PACKAGE OWNS** (`D-27`): **no two
   * elements of one `cfg.constraints` may name one `id`; and no element's `id` may equal a `handle` this
   * construction's `listeners` adopts** — a cross-KIND collision, rejected regardless of kind (`D-27`:
   * *"Reject duplicate handles in batch - regardless of listener/constraint type"*). **The second is not an
   * overwrite and the first is not a second registration.** Both are refused **before any filesystem act**,
   * in the surface's one thrown form `{status, message, log}`, under the store's existing
   * `ConstraintListInvalid` — **the package mints no code**.
   *
   * **⟶ AND THE CROSS-KIND ARM'S DIMENSION IS THE HANDLE, AND ITS MESSAGE NAMES THREE THINGS — ADDED 2026-11-01
   * (`D-98` item 4; `docs/L1/cross-kind-handle-only.md` §2, §3.4, §3.6).** **THE ARM IS `adoptedHandles[n] ===
   * element.id`: a HANDLE, never an address** — so a batch pair and an adopted listener MAY stand at one address,
   * which is the ruling's clause (i) — and it is compared over the handles `cfg.listeners` adopts, which are the
   * same set a successful construction adopts (`docs/L1/surface-deltas.md` §3.2). **ITS MESSAGE NAMES:**
   *   * **THE POSITION**, because two elements may carry one address and the position is what identifies the
   *     offending element;
   *   * **THE HANDLE** — the shared string, which is the refusal's SUBJECT and the generated half's first word;
   *   * **THE ADOPTED LISTENER'S ONE ADDRESS**, which an adopted `cfg.listeners` element carries exactly one of
   *     (`frame.mjs`), so naming it asserts no order and is exact.
   *
   * **AND THE GENERATED HALF IS THE STORE'S OWN QUALIFIED `ConstraintListInvalid` ARM** — *"'<handle>' is already
   * a handle this instance carries, a batch element's id is its pair's handle and it may not be one this
   * construction adopts as a listener's"* — which **prints no `<CONTAINER>` slot**: the list's name `constraints`
   * is named on the package's clause side and never in the generated half, where it would read as the place the
   * mismatch was found. **The package still mints no code**, the status is still `ConstraintListInvalid`, and the
   * instant is still before any filesystem act. **AND THE SUBJECT MOVES FROM AN ADDRESS TO THE HANDLE, which
   * incidentally repairs a second rendering defect**: the address spelling quotes its string segments and the
   * facade quotes the whole subject again, so the bytes read `''ck''`; **a bare handle renders `'shared-handle'`
   * and the doubling has no subject at this arm.**
   *
   * **AND THE NAME'S OTHER TWO READERS NEED NOTHING** (`D-24` items 2–3, both recorded so no pass adds a
   * member): `constraints()` already returns the bare `id`, so its four exclusions stand exactly as written;
   * and `LogEntry` already carries `id`, so **the name's logging role moves no member-set** and no undeclared
   * seventh member exists.
   */
  readonly constraints?: readonly {
    readonly address: Address;
    readonly id: string;
    readonly constraint: Constraint;
  }[];
  /**
   * **⟶ ADDED 2026-11-17 — `D-144` ITEM 1, VERBATIM: *"Change response to object, success(bool) and message
   * (string[])"*** (`strata/decisions.md` · `D-144`), read with `D-153` item 2 (*"Add third arm"*) for the thenable's own
   * arm. **THE CALLER'S OWN SAVER: the store's JSON image goes OUT here instead of to a file**, the one position is that
   * image text, and the answer is the verdict `SC-2` was closed on — `success` is the verdict and `message` is the reason,
   * **a LIST by declaration, so several messages are ONE answer**.
   *
   * **It is optional and its absence is the ordinary store** — absent, the `file` tier saves through the store's own
   * writer exactly as it always did. **A non-function `saveCall` is broken config and is refused before any filesystem act**
   * with the status a bad `cfg` already answers (`AddressMalformed`; `D-144` item 2), **and `filePath` and `saveCall` are
   * mutually exclusive**: a `cfg` carrying both is refused at that same gate, naming `cfg` (`D-144` item 7). **The function
   * never crosses into Rust at any depth**: the package holds it, invokes it at ONE position, and tells the store the verdict
   * through the addon's own `saveSucceeded`/`saveFailed` entries.
   *
   * **The answer may be a thenable** — `D-144` item 1's *"(async optional)"*, kept in domain by `D-153` item 2: the
   * write's answer is then withheld until the saver settles, the delivered set is started after the save on that arm too, and
   * a failed save answers rank `15` `FileCommitFailed` with these `message` strings carried as log entries. **Every answer
   * that is not `{success: true}` is a failed save**, and `message` is read only where it is an array. **A save that fails
   * rolls the commit back before the caller hears of it**, **and a `saveCall` store never reconstructs state from a file** —
   * its recovery is the client's, fed back through the seed key `U-STOREROOM-05` lands.
   *
   * **The duty `D-145` item 5 declares is documentary, not a refusal**: two stores must not be doubled on one `saveCall`
   * function, and a store that boots empty and then saves will persist an empty image over whatever the backend held.
   */
  readonly saveCall?: (image: string) =>
    | { readonly success: boolean; readonly message: readonly string[] }
    | Promise<{ readonly success: boolean; readonly message: readonly string[] }>;
  /**
   * **⟶ ADDED 2026-11-17 — `D-137` ITEM 4, VERBATIM: *"THE SEED IS IMAGE TEXT ONLY, AND ITS KEY IS `initialImage`"***
   * (`strata/decisions.md` · `D-137`), read with `D-147` items 1–4. **THE CONSTRUCTION BEGINS WITH CONTENT: this is
   * THIS STORE'S OWN IMAGE TEXT**, exactly as `saveCall` is handed it and as `exportImage` answers it — the saver speaks
   * JSON, so the image is the currency of both halves — and **the store decodes it with its own decoder tail at
   * construction and installs every admitted member at `file` tier**, so a `saveCall`-backed or a `filePath`-backed store
   * starts life holding the caller's data.
   *
   * **It is in domain on every arm** (`D-147` item 1): a `filePath` store may be seeded, a plain `mem` store may be
   * seeded, and a `saveCall` store is seeded as its BOOTSTRAP — its recovery, because such a store never reconstructs
   * state from a file (`D-144` item 4). **Guidance, not a refusal, carries the danger**: a seeded `filePath` store's bytes
   * are in danger of being overwritten by the next `file`-tier write, so seeding is discouraged where the overwrite is not
   * intended.
   *
   * **No save is performed at a seeded construction** (`D-147` item 2: *"a seed is not an act"*): the store and the
   * caller's backend agree at instant zero because the caller just supplied the state, and **the construction stays
   * synchronous**.
   *
   * **Provenance is declared and left** (`D-147` item 3): the loader's filter is the store's own admission test and nothing
   * else, so **the image carries no identity** — a stale, foreign or hand-assembled image of admissible values installs
   * silently — and **the client is responsible for passing its own store's image**. The format is the store's private
   * composition: opaque, transported verbatim, never hand-edited.
   *
   * **An empty string is broken config and is refused at `cfg`'s class gate** under `AddressMalformed`, the seat
   * `filePath: ''` already takes (`D-147` item 4) — **absence alone means *no seed* and the creation state stands** — and
   * a value that is not a string is the same gate. **An image the store cannot read is refused at rank `22`
   * `FileImageRefused` with no instance returned** (`D-135` item 3).
   */
  readonly initialImage?: string;
}

/**
 * **THE STORE'S OWN CLOSED SET OF FAILURE CODES, AS THE TYPE DECLARES IT — A UNION OVER A
 * DECLARED-BUT-OPEN SET** (`contract.md §2.4` item 2; `distribution.md §5.3`; `PUB-DD-3`).
 *
 * **THE SIXTEEN MEMBERS BELOW ARE THE STORE'S OWN, and their membership is the STORE'S to close and
 * never this package's**: this package MINTS NO MEMBER, WIDENS NO SET AND RENAMES NONE
 * (`distribution.md §5.3` item 3).
 *
 * **AND AN UNKNOWN STATUS IS STILL TYPED — THE ESCAPE IS LOAD-BEARING, NOT A LOOSENESS.** The store's set
 * has already moved twice: from fourteen members to fifteen, and 2026-10-15 to SIXTEEN, the sixteenth being
 * `ConstraintListInvalid` (`contract.md §8.1` #16, amended 2026-10-15; `parameter-semantics.md §2.20` and
 * `§2.21`). So an immutably-enumerated union would mis-type a LAWFUL refusal the moment the store's set
 * moves (`PUB-DD-3`'s refused alternative). The `(string & {})` arm is what keeps a member the store has
 * added typeable in an installed `0.1.0`, and its absence would be a finding rather than a strictness.
 *
 * **AND THE SIXTEENTH MEMBER IS DISCOVERABLE HERE AND NOT MERELY TYPEABLE**: `ConstraintListInvalid` is
 * written among the literals at its rank's own place — LAST of the sixteen and BEFORE the escape — because
 * `distribution.md §5.3` item 1 requires the store's members to be *"DISCOVERABLE in the type"*, and a
 * member the declaration does not name is not discoverable from the type at all. **NO RANK OF `1`…`15`
 * MOVES AND NO EXISTING TRIGGER MOVES: THE MEMBER IS APPENDED AS THE SIXTEENTH** (`contract.md §8.1`'s
 * amended heading, whose algebra reads `11 + 2 + 1 + 1 + 1 = 16` ✓; the row that drives it is
 * `docs/specs/storeroom-native/implementation-plan.md §10.9` row 8). **ITS TRIGGER IS THE VALIDATION OF
 * THE SUPPLIED CONSTRAINT LIST** — at
 * construction/startup, or of the LOADED state against that list at load — **and the store writes no byte of
 * that list into the file and holds no register key for it** (`contract.md §7.1` step 4 and `§7.2` item 6 as
 * amended 2026-10-15; `seams-and-lifecycle.md §8.1`).
 *
 * **⟶ AMENDED 2026-10-24 (`docs/specs/storeroom-native/contract.md §8.1`'s 2026-10-23 amendment (`A148` Q3,
 * folded into `U-STOREROOM-JSON-CROSSING`); `strata/decisions.md`'s `FINDING` of this date; `R-3`'s `Q4`;
 * `REVIEW-2026-10-24.md`'s `Q4`) — THE SET IS SEVENTEEN AND THE DECLARATION WAS ONE BEHIND THE STORE.** The
 * amendment widens the closed set `16 → 17` with **`ValueRefusedAtBoundary` at rank `17`**, and *"the
 * operative set is `17` members ranked `1`…`17`"* with the spelling moved to `[&'static str; 17]`; the store
 * implements seventeen (`src/error.rs`'s `CODES`). **So `ValueRefusedAtBoundary` is written among the
 * literals at rank `17`, LAST of the seventeen and BEFORE the escape — the position `ConstraintListInvalid`
 * held, because the amendment APPENDS and moves no rank of `1`…`16`.** **THE ALGEBRA NOW READS
 * `11 + 2 + 1 + 1 + 1 + 1 = 17` ✓, and the four figures this paragraph carries are read through this clause:
 * *"THE SIXTEEN MEMBERS BELOW"* reads SEVENTEEN; *"its set has already moved twice … and 2026-10-15 to
 * SIXTEEN"* reads THREE times, the third being this amendment, **which is the escape arm's own evidence and
 * therefore reinforces §the arm rather than weakening it**; *"THE SIXTEENTH MEMBER … LAST of the sixteen"*
 * reads `ValueRefusedAtBoundary` as the SEVENTEENTH and last of the seventeen, with `ConstraintListInvalid`
 * at rank `16`; and `constraints()`' *"the store's closed `16`-member set is not reached"* keeps its
 * statement about THAT READ while its FIGURE moves to `17`. **`ValueNotAdmitted` STAYS AT RANK `14` AND IS
 * NOT REMOVED** — it remains the store's own answer on the native route — **so a pass that reads rank `17`
 * as a RENAME of rank `14` has destroyed a member** (`DEF-2026-10-02`: no whole-file rewrite).
 *
 * **⟶ AND AMENDED AGAIN 2026-10-26, BY THE ARCHITECT'S RULING ON THE DOWNSTREAM CLAIMS `DEF-S` AND `DEF-N`,
 * VERBATIM: *"Expand the returned error set for both S/N"*.** **THE SET IS NINETEEN, RANKED `1`…`19`, AND THE
 * TWO APPENDED TERMS ARE `ConstraintBodyThrew` AT RANK `18` AND `ConstraintRefusedAtRegistration` AT RANK
 * `19`** — the same two members, in the same rank order, that `src/error.rs`'s `CODES` now carries last;
 * **NO RANK OF `1`…`17` MOVES, the algebra reads `11 + 2 + 1 + 1 + 1 + 1 + 1 + 1 = 19` ✓, and the escape arm
 * `(string & {})` still stands EXACTLY ONCE, after the members.** **THE FIGURES ABOVE ARE READ THROUGH THIS
 * CLAUSE**: every *"seventeen"* and every *"`17`"* in them is the figure of its own date. **`ConstraintListInvalid`
 * KEEPS rank `16` AND ITS OWN TRIGGER** — the malformed entry — because `DEF-N`'s arm is a WELL-FORMED pair
 * refused by its own body's verdict, which that member's generated sentence names as a shape failure and
 * which is therefore the wrong code for it.
 *
 * **⟶ AND AMENDED AGAIN 2026-10-26, BY THE ARCHITECT'S RULING ON THE DOWNSTREAM CLAIMS `DEF-H` AND `DEF-W`,
 * VERBATIM: *"Expand the returned fail-state list to include the refusal"* and *"Assert the constraints on
 * rollback"*** (`strata/decisions.md` · `D-38`). **THE SET IS TWENTY, RANKED `1`…`20`, AND THE APPENDED TERM
 * IS `ConstraintPassRefused` AT RANK `20`** — **the ONE member a CONSTRAINT REFUSAL answers with**, *"ONE
 * status for the refusal, not one per `KC` token"*, whose token continues to ride the attempt's own
 * `outcome` entry's `state` inside the failure's `log`. **NO RANK OF `1`…`19` MOVES, the algebra reads
 * `11 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 = 20` ✓, and the escape arm `(string & {})` still stands EXACTLY
 * ONCE, after the members.** **`FileCommitFailed` KEEPS RANK `15` AND IS NOW THE SAVE'S CODE ALONE** — *"a
 * constraint-refused write is a commit that did not stand"* was the ground for reusing it and `D-38`
 * falsifies it — **so `write`'s and `rollback`'s refusal paths may no longer answer it and the `file` tier's
 * own failing save still does.** **IT IS THE MEMBER THIS DECLARATION PUBLISHES FOR THE REFUSAL, WHICH IS WHAT
 * MAKES THE UNION HONEST ABOUT WHICH LAYER FAILED RATHER THAN A WIDENING FOR ITS OWN SAKE.**
 *
 * **⟶ AND AMENDED AGAIN 2026-11-06, BY THE ARCHITECT'S RULING `D-124` ITEM `2` (`strata/decisions.md:6459`),
 * VERBATIM: *"A CREATION-FIRED BODY THAT THROWS REFUSES AT A MINTED RANK `21` `ListenerBodyThrew`"*, *"The closed
 * fail set moves `20 → 21`"* and *"The subject is the LISTENER BODY and not the constraint body"*.** **THE SET IS
 * TWENTY-ONE, RANKED `1`…`21`, AND THE APPENDED TERM IS `ListenerBodyThrew` AT RANK `21`** — **the member a
 * LISTENER BODY's throw crosses as at the four REGISTRATION INSTANTS** (`D-125` item `1`: `storeCreate`, a boot
 * over an existing `filePath`, `addConstraint` and a re-arm), and at those four only: *"a fired body's throw at
 * those instants is `D-124` item `2`'s rank `21` `ListenerBodyThrew` by the same reading."* **NO RANK OF `1`…`20`
 * MOVES, the algebra reads `11 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 = 21` ✓, and the escape arm `(string & {})`
 * still stands EXACTLY ONCE, after the members.** **`ConstraintBodyThrew` KEEPS RANK `18` AND IS NOT WIDENED**
 * (`D-124` item `2`: its subject is the CONSTRAINT body). **AND EVERY FIGURE ABOVE IS READ THROUGH THIS CLAUSE:**
 * the *"twenty"*s and the *"`20`"*s in them are the figures of their own dates. **AT EVERY OTHER INSTANT THE
 * IDENTITY PROMISE STANDS BYTE-UNMOVED** — a listener body's throw at a caller's `write`, at a `delete` and
 * inside a `rollback`'s judgement still crosses AS ITSELF, `caught === thrown` (`surface.md §2.7` item 4;
 * `contract.md:4299`), which is the carve's own scope and `CSW-25`'s control.
 *
 * **⟶ AND AMENDED AGAIN 2026-11-06, BY THE ARCHITECT'S RULING `D-126` ITEM `2` (`strata/decisions.md:6612`),
 * VERBATIM: *"Mint/revive a code: a corrupt image refuses the construction"*, whose member L1 pins at
 * `docs/L1/creation-sweep.md` `§3` `PIN-11`.** **THE SET IS TWENTY-TWO, RANKED `1`…`22`, AND THE APPENDED TERM IS
 * `FileImageRefused` AT RANK `22`** — **the member a CORRUPT IMAGE crosses as at the CONSTRUCTION and at no other
 * instant**, MINTED BY THE STORE ITSELF at `src/store.rs`'s step `7` through the one read of the path and
 * therefore **before the package's first ask**: no image is installed, no pair is carried and no instance
 * exists. **ITS SUBJECT IS THE STORE'S OWN IMAGE AND NOT THE CONSTRAINT LIST** — `cfg.constraints` may be absent
 * and innocent when the corrupt bytes are read, so rank `16` `ConstraintListInvalid` has the wrong subject at
 * this instant — **and THE CORRUPT FILE STANDS, un-written-to and un-repaired**: nothing was written to it and
 * the refusal precedes every save, so no rollback composes and no removal arm is declared. **NO RANK OF `1`…`21`
 * MOVES, the algebra reads `11 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 = 22` ✓, and the escape arm
 * `(string & {})` still stands EXACTLY ONCE, after the members.** **A ZERO-LENGTH FILE AND AN ABSENT FILE ARE
 * STILL NO IMAGE** and still load nothing and cross NO code (`§10.4` part 3; `DD-38`) — the corrupt arm is not
 * widened into the empty one. **AND EVERY FIGURE ABOVE IS READ THROUGH THIS CLAUSE:** the *"twenty-one"*s and
 * the *"`21`"*s in them are the figures of their own dates.
 */
export type StoreStatus =
  | 'AddressMalformed'
  | 'AddressNotFound'
  | 'LeafHasNoDownstream'
  | 'TierNotFound'
  | 'OutOfDomainTier'
  | 'ParentAnchorMonotonicityViolation'
  | 'ContainerKindConflict'
  | 'ReadTargetIsBranch'
  | 'WriteParentNotLink'
  | 'JournalOpUnknown'
  | 'RollbackCompacted'
  | 'ConstructionArgumentMissing'
  | 'FilePathUnreachable'
  | 'ValueNotAdmitted'
  | 'FileCommitFailed'
  | 'ConstraintListInvalid'
  | 'ValueRefusedAtBoundary'
  | 'ConstraintBodyThrew'
  | 'ConstraintRefusedAtRegistration'
  | 'ConstraintPassRefused'
  | 'ListenerBodyThrew'
  | 'FileImageRefused'
  | 'ListenerBodyRejected'
  | (string & {});

/**
 * **THE KERNEL'S OWN LOG ENTRY** — *"exactly FIVE members — `kind` · `id` · `message` · `opId` · `state`"*
 * (`docs/specs/storeroom-constraints/kernel-surface.md §2.5` item 1's shape, read through `D-65` of 2026-10-28;
 * its member set is CLOSED: *"a seventh member of `LogEntry` … is not a variation, it is a different shape"*).
 * **DECLARED HERE ONLY
 * AS THE ELEMENT SHAPE OF THE FAILURE'S `log` MEMBER, AND MINTED BY NO CLAUSE OF THIS UNIT**: an attempt's
 * message log entries are the KERNEL'S records, carried VERBATIM, and no flattening is declared — a client
 * that reads one reads the kernel's own entry.
 *
 * `kind` is the kernel's closed FIVE-member `LogKind` set — **⟶ the fifth is `'save'`, minted `2026-11-17` by `D-153`
 * item 1 (`strata/decisions.md`: *"1. take first option"*) so the caller's `saveCall` `message[]` has a lawful seat as one
 * entry per string (`D-145` item 2)** — and `state` is the kernel's own `KC` token on the one `outcome` entry and `null`
 * on the four non-`outcome` kinds.
 *
 * **⟶ AND THE LIST IT STANDS IN IS THE COMMIT'S, NOT THE ATTEMPT'S — 2026-10-28 (`D-53`).** **THE ARCHITECT,
 * VERBATIM: *"If it's part of the same commit, then it uses the same message log. If it opens a new commit, it
 * uses the new commit's message log. Constraints/Repairs should always use the same commit. Listeners should open
 * a new commit, because the triggering commit already passed constraints"*** (`strata/decisions.md` · `D-53`).
 * **SO ONE COMMIT'S WORK IS ONE LIST**: a write, the constraint passes that judged it, a repair's own write and
 * the re-run after it all append to the same array, **each entry standing at its own INDEX** and the list running
 * `0..n-1` CONTINUOUSLY across those attempts, and **the `log` a refusal crosses with IS that array** — which is what
 * `DEF-AK`'s *"one inner refusal, two hosts"* measures and what `D-52`'s merge question dissolved into. **A
 * LISTENER'S WRITE IS THE ONE THAT STARTS A FRESH LIST**, because the commit that triggered it has already passed
 * its constraints and what the listener does is a new question.
 *
 * **⟶ AND THE MEMBER THAT USED TO CARRY THAT POSITION IS GONE, 2026-10-28 — `D-65`: THE ARRAY INDEX IS THE
 * POSITION.** `RCA-8(g)` ANNOTATE-BESIDE: **the clause below stands BYTE-FOR-BYTE as the reading of its own date
 * and is read THROUGH this one; what it said of `seq` is RETIRED, not rewritten.** **THE RULING, THE ARCHITECT,
 * ONE WORD: *"Drop it"*** (`strata/decisions.md` · `D-65`) — and `DEF-AI`'s own demand had offered the route:
 * *"mint `seq` from the attempt's counter, **or omit the member**."* **THIS DECLARATION OMITS IT.** A log entry
 * no longer carries `seq`: **the member is gone, the position is the array index, and there is no second copy of
 * it to disagree with the journal's ordinal.** **`JournalOp.seq` IS UNMOVED AND IS STILL A DIFFERENT SUBJECT** —
 * the store's own append ordinal, ordered in the store's record — **and the two are now impossible to confuse,
 * because the one that named the commit's list is no longer there to be read.**
 *
 * **AND `state`'S DOMAIN IS `KC-1`…`KC-9`, NOT `KC-1`…`KC-8`.** **`D-53`'s THIRD RULING — *"Open the token
 * set"* — gives the SAVE ARM a token of its own (`KC-9`)**, so that a `file`-tier save that fails at the terminal
 * arm and a constraint that refuses a pass cross with DIFFERENT `status` values (`FileCommitFailed` and
 * `ConstraintPassRefused`) **each derivable from the log's terminal state** — the contradiction `D-52` measured
 * when `KC-8` crossed as both. **NO MEMBER OF THIS DECLARATION'S `StoreStatus` MOVES**: `KC-9` rides `state` and
 * never `status`, exactly as every `KC` token does, so the closed status set keeps its `20` members and its ranks.
 */
export interface LogEntry {
  readonly kind: 'constraint-check' | 'repair-run' | 'commit' | 'outcome' | 'save';
  readonly id: string | null;
  readonly message: string;
  readonly opId: string | null;
  readonly state: string | null;
}

/**
 * **THE SINGLE FAILURE SURFACE** (`contract.md §1.4`; `distribution.md §5.2` item 3) — **AND ITS MEMBER SET
 * MOVED `2 → 3` FROM 2026-10-16 ON THE ARCHITECT'S RULING *"Bubble the message log to the client on failure,
 * override any clauses that forbid this."*** (`surface.md §2.5`'s clause of that date, whose items 1–10 are
 * the crossing form's ONE home). A THROWN plain object carrying exactly `{status, message, log, address}` —
 * never an `Error` subclass, never a returned tagged union and never a `Promise` rejection. **The status is
 * carried VERBATIM from the store's own closed set and the message is the store's own generated string**; this
 * package mints neither. **⟶ AND THE SET MOVED `3 → 4` FROM 2026-10-29 — `D-77`: the fourth member is
 * `address`, the act the refusal is about** (its clause below).
 *
 * **`log` IS AN ORDINARY OWN ENUMERABLE DATA MEMBER OF THAT SAME PLAIN OBJECT** (item 9): *"written with an
 * object literal, not `Object.defineProperty`, not a getter, not on a prototype and not behind a `Symbol`"* —
 * so `Object.keys(caught)` reads exactly `["status","message","log","address"]` and its length is `4` on EVERY
 * arm. **IT IS NEVER ABSENT, NEVER `null` AND NEVER A NON-ARRAY** (item 9), **and `[]` is its declared value
 * where the failure's cause has no attempt at all** (item 4: the empty array, never an absent member and never
 * a placeholder entry) — **while every failure whose attempt exists carries that attempt's own entries, taken
 * BEFORE the attempt is disposed of** (item 10 (iii)).
 *
 * **⟶ AND THE FORM IS FOUR MEMBERS FROM 2026-10-29 — `D-77`, THE ARCHITECT'S RULING, ONE WORD: *"New
 * member"*.** **THE MEASUREMENT IT ANSWERS**: a caller's OWN act refused and a caller's act that PASSED while
 * a LISTENER threw cross with the **same `status`, the same `message`, the same keys and the same two log
 * entries** — only the `opId` differs, and a refused act answers no `op` to key against — **so a consumer read
 * `ConstraintPassRefused` and concluded its own write did not happen, while the store says it did.** **SO THE
 * FORM GAINS THE ONE THING THE CALLER NEEDS: `address`, WHICH ACT WAS REFUSED.** The caller wrote an address
 * and knows it; **`equal` means the caller's own act, `different` means a listener's** — a retry is then a
 * decision rather than a guess. **IT IS PRESENT ON EVERY REFUSAL AND IS `null` WHERE THERE IS NOTHING TO
 * NAME**: a refusal about a `cfg`, a constraint LIST, a handle, an attempt identity or an artefact path names
 * no act at an address and says so with the declared `null`, never by omitting the member.
 *
 * **IT IS NOT A FIFTH STATUS AND NOT A HEURISTIC**: the closed set is `StoreStatus`'s and stays **twenty-one**,
 * and the member is authored by the package at the refusal's own crossing, so no consumer reproduces a rule to
 * read it. **⟶ CORRECTED IN PLACE 2026-11-11 — GATE 4's FINDING: THE FIGURE READ *"twenty"* AND IS FALSE AT
 * TWENTY-ONE.** `D-124` item `2` moved the closed fail set `20 → 21` by appending `ListenerBodyThrew` at rank
 * `21` (`strata/decisions.md:6459`; the operative statement is `StoreStatus`'s own block above, whose algebra
 * reads `11 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 = 21` ✓ and whose membership below carries the member), and
 * **this sentence's subject — that `address` is a member of the REFUSAL and not a member of the STATUS SET —
 * is untouched by the move**: what was wrong was the figure, not the rule. **NO MEMBER IS ADDED, NO RANK MOVES
 * AND NO OTHER FIGURE OF THIS DECLARATION IS READ THROUGH THIS CLAUSE.**
 * **ITS NAME IS THE DECLARATION'S OWN CONVENTION**: its siblings are one bare noun each naming exactly the
 * datum carried, and this one is the datum the whole declaration already calls `address` — the segment array
 * `read`/`write`/`delete` take, `AttemptContext.address`, `JournalOp.address`, `pair.address`.
 *
 * **⟶ AND FROM 2026-10-28 THOSE ENTRIES ARE THE COMMIT'S (`D-53`).** *"That attempt's own entries"* is read
 * through **the one list the whole commit appends to**: an attempt holds a REFERENCE to its commit's log, so a
 * failure crossing from ANY arm of that commit — a pass's refusal, a repair's, a `file`-tier save's at the
 * terminal arm — carries the same array, and **a save failure's `log` is no longer `[]`**: `D-52`'s measured
 * sentence (*"a save failure crosses as `FileCommitFailed` with `log: []`, and its verdict stands only in the
 * attempt's log, which the crossed value does not carry"*) is the defect `D-53` closes, and the save arm's own
 * `outcome` entry — carrying `KC-9` — is the entry that ends that list.
 */
export interface StoreRefusal {
  readonly status: StoreStatus;
  readonly message: string;
  readonly log: LogEntry[];
  /**
   * **WHICH ACT WAS REFUSED — `D-77`'s fourth member, and the reason the form is four.** The address the
   * refusal is ABOUT, in the caller's own domain: **compare it with the address you wrote — equal means your
   * own act was refused, different means a LISTENER's act was** (a listener's refused write crosses to you, and
   * your own write stands). **`null` where the refusal names no act at an address** — a `cfg`-side refusal, a
   * constraint list's validation, a handle's registration, an attempt identity, an absent artefact. **The
   * member is always present**: a member absent on some arm is the `DEF-AH` defect wearing a new name
   * (`strata/decisions.md` · `D-77`).
   */
  readonly address: Address | null;
}

/**
 * **⟶ `U-STOREROOM-HELD-LISTENER-IDENTITY` (`D-GP-SHLI`): `Handle` MOVES `object → string`**
 * (`contract.md §2.1` item 1; `P: docs/pending.md · P-6`, the type ruling, verbatim: *"Refuse handles that
 * aren't strings."*). **THE CALLER SPELLS IT, HOLDS IT AND PASSES IT BACK; NOTHING MINTS IT.** The value the
 * store reports in a trigger pair and the value the caller holds ARE ONE VALUE, and its domain is
 * `{ s : s ∈ String ∧ s ≠ "" }` (`identity-and-domain.md §2` item 1).
 *
 * **THIS IS A CONSUMER-VISIBLE BREAK** (§7 item 2 of the contract): every signature below that names a
 * handle is re-typed with it, and the release class is the release gate's (`P: docs/pending.md · (AA-4)`).
 */
export type Handle = string;

/**
 * The caller's listener: any JS function, invoked with the triggering address as its ONE argument.
 *
 * **THE RETURN IS OUTSIDE THIS FUNCTION TYPE'S DECLARED CONTRACT AND IS CARRIED ANYWAY** (`D-208` / `AN-1`): a body
 * that returns a non-`undefined` value contributes it to the act's `returnedValues` map — on the all-synchronous arm
 * as well as the awaited one — and a body that returns `undefined` contributes nothing. **`void` is kept because a
 * value-returning function is assignable to it and the package, not the caller, reads the answer**; the runtime datum
 * is declared at `returnedValues` and not by widening this position.
 */
export type Listener = (address: Address) => void;

/**
 * **A BASE STATE — THE PRE- AND POST-STATE A JOURNAL OP CARRIES** (`DD-39`: *"`BaseState` → `{ present,
 * value }`"*). **`present` is whether a version stood at the address, and `value` is that version's value
 * where one did — `undefined` where none did**, because the record is the store's own and the package adds
 * no member to it.
 */
export interface BaseState {
  readonly present: boolean;
  readonly value: unknown;
}

/**
 * **THE STORE'S OWN JOURNAL OP, CROSSED MEMBER FOR MEMBER AND IN THE STORE'S OWN SPELLINGS** — `DD-39`'s
 * **SEVEN** declared names (`distribution.md §5.2` item 1; `P-PUB-7`): `{ opId, kind, address, tier, before,
 * after, seq }`.
 *
 * **`opId` IS A `string`** — the store's own op-id domain is a non-empty string (`PAR-JS-9`), and the id a
 * `write` returns is the id a `rollback` takes. **`kind` is the store's own token** (`'write'` and
 * `'delete'` today) **and its membership is the STORE'S to close, so it is typed as `string` and this
 * package mints no union over it.** **`tier` is one of the store's own three tokens, or `null` where the op
 * carries none**; **`seq` is the journal's own sequence number**, carried verbatim.
 *
 * **★ AND THE EIGHTH MEMBER — `readonly compacted: boolean` — IS REMOVED, 2026-11-17. IT IS GONE: NOT
 * RENAMED, NOT DEPRECATED, NOT TYPED `false`.** The architect, VERBATIM (`strata/decisions.md` · `D-189`
 * item 2): *"If .compacted is always false drop it"*. **The directive was a conditional and the tree answered
 * it**: the store set the flag `false` at both of its producers, **so a member that can hold one value
 * carried nothing**, and the distinction it once shared — *an op this store compacted* against *an op this
 * store never held* — **is carried by the store's `journal_floor` watermark instead** (`D-160` item 3), which
 * answers `RollbackCompacted` and `JournalOpUnknown` as two different refusals without a per-op bit. **WHAT
 * THIS COSTS A CONSUMER: `record.op.compacted` no longer type-checks and no longer exists at run time** — the
 * read returns `undefined` because the key is absent, and it is absent from the write's record, the delete's
 * record and every op the kernel's repair leg copies. **THE CLASS IS `MAJOR` (`2.0.0`, `D-190`) for exactly
 * this reason**: a PUBLISHED declaration member left the surface, which no `MINOR` absorbs — **`D-158`'s
 * `MINOR` at `1.13.0` is SUPERSEDED and this declaration describes `2.0.0`.** **⟶ AND THE LINE THAT NAMES THE VERSION IS RE-CUT, 2026-11-20 — the
 * sentence above is `2.0.0`'s own reading and stands; **what a reader needs is that this declaration now describes `2.0.1`**, whose class is a `PATCH` because
 * `D-203`'s fix changes the ARM's emitted declaration and no runtime byte** (`D-203` item 5: *"a patch on the arm at most … could not construct at all"*).
 * **The `MAJOR` reading above is not withdrawn: it is `2.0.0`'s, and this file has carried two classes since.**
 * **⟶ AND THE VERSION LINE MOVES ONCE MORE, 2026-11-29 — `D-206` / FR-1 / 2.1.0.** **The two readings above stand as
 * their dates' own; what a reader needs now is that this declaration describes `2.1.0`, whose class is a `MINOR` because
 * the arm's entry gains the `initSync` value-level name and no published member is removed or narrowed.** **The Node
 * arm's own declared surface is unmoved**: its one `storeCreate(cfg)` and its fifteen-member instance are the bytes they
 * were, and the bindings step is the WASM arm's emission alone (the `bindings` region above).
 */
export interface JournalOp {
  readonly opId: string;
  readonly kind: string;
  readonly address: Address;
  readonly tier: Tier | null;
  readonly before: BaseState;
  readonly after: BaseState;
  readonly seq: number;
}

/**
 * The record a `write` answers: fresh data on every call, never a view of the store's own state.
 *
 * **`op` IS THE STORE'S OWN JOURNAL RECORD AND NOT A NUMBER** (`DD-39`; `P-PUB-7`'s `S-TYPES`): **the shipped
 * declaration read `op: number`, which is false of EVERY value the line returns**, and a consumer compiling
 * `write(i, a, 'mem', v).op.opId` met a type error on a correct call.
 */
export interface WriteRecord {
  readonly op: JournalOp;
  /**
   * **THE WATCHED ADDRESSES — THE ADDRESS PROJECTION OF `triggered`, AND FROM `P-3` IT NARROWS WITH IT.**
   * `strata/decisions.md` · `D-195` item 1 (*"Take the default on the blocker and proceed"*) settles what
   * `D-193` left open: the store's own projection law says the two lists are produced by ONE predicate, so
   * **a write that changes nothing at its address answers `[]` here TOO** — see `triggered`'s clause below,
   * which is the one that carries the rule.
   */
  readonly watched: readonly Address[];
  /**
   * **THE TRIGGER'S PAIRS** (`contract.md §2.4` item 1; `PAR-HL-38`): the pair REPLACES a bare handle list.
   *
   * **★ AND FROM `P-3` A `write` FIRES ONLY REGISTRATIONS THE ACT'S OWN VALUE REACHES — `strata/decisions.md` ·
   * `D-193` item 1, the architect, VERBATIM: *"P-3 checks literal equivalence, not reference equality"*.** **A
   * `write` whose literal is the literal the address already answers answers `triggered: []`** — the prefix
   * arm gains the act's value condition, **while the TOUCHED arm does not**: a registration at a node the act
   * created or purged below it is still told (`D-66`; `Q-6`'s default, which no later pass may narrow).
   * **THE COMPARISON IS ON ONE LITERAL AND NOT ON THE PER-TIER LIST** (`D-193` item 1: at an address standing
   * at two tiers the compared literal is the one an unqualified read answers), **the relation is the store's own
   * value equality** (class-strict and key-order-blind), **and two prices are DECLARED rather than repaired**:
   * `file 'V'` then `mem 'V'` **fires nothing** although `readTiered` moves, and `0` over a standing `-0`
   * **fires nothing** although a constraint's `sameStanding` would call the pair moved (`D-193` items 3 and 4:
   * *"a later pass must not 'fix' this as a defect"*). **The suppression reaches a CONSTRAINT PAIR at that
   * address too** (`D-193` item 5's `Q-5`): the pass evaluates this list, so an empty list asks no pair.
   *
   * **⟶ AND THE `D-78` SENTENCE THIS MEMBER OWES, WHICH IS NOT `D-78`'s SHAPE — WHAT YOU MAY CONCLUDE FROM
   * `[]`.** `docs/specs/storeroom-js/surface.md:235`'s device (`D-78`) draws its axis between an ABSENT member
   * and an EMPTY list — *"this act cannot discard a raise"* versus *"it can, and this time nothing was
   * discarded"* — and its remedy is to make the member present so it can say so. **HERE THE MEMBER IS PRESENT IN
   * BOTH READINGS AND THE AMBIGUITY IS INSIDE ONE ARRAY**, so the declared reading is the one the architect's
   * default leaves (`D-195` item 2's `O-4`): **`[]` carries TWO claims and CANNOT TELL THEM APART** — **(A)**
   * *"no registration stood at a prefix of this act's address, and the act touched no registered address"*, and
   * **(B)** *"registrations stood, and the literal the act landed is the literal the address already
   * answered."* **BOTH ARE TRUE OF IT, AND `[]` ALONE DOES NOT SAY WHICH.** **What you may rely on therefore:** a
   * listener you registered at a prefix of a `write`'s address was **not** invoked, and **nothing in the record
   * says why** — **`op` is present on both arms** (a no-change write still mints its op and its `opId` still
   * resolves through `rollback`), and **a `file`-tier no-change write still saves**, so `[]` never means *"the
   * act did not happen"*. **`op.before` beside `op.after` is a SECOND reading and a PARTIAL one**: where an
   * address stood at two tiers `op.before.value` is the per-tier LIST, so the two disagree with the rule at
   * exactly the address the rule's price lives at (`D-193` item 3). **A typed `changed` flag is NOT on this
   * surface and was not minted** (`O-4`'s default (i), declared rather than added).
   */
  readonly triggered: readonly TriggerPair[];
  /**
   * **THE DISCARD'S WITNESS — PRESENT ON THIS RECORD AT RUNTIME, AND DECLARED HERE RATHER THAN AS A TYPED
   * MEMBER.** `strata/decisions.md` · `D-75` (2026-10-29) is the architect's demand, verbatim: *"report every
   * discarded raise at any count, on every path."* **The path this declares is the TRIGGERING WRITE's**: a
   * `rollback` that a CONSTRAINT BODY issues while its pair is being asked raises a restart request inside this
   * write's own commit, and until `D-75` the write's answer carried **nothing** about it — measured, `discarded`
   * was absent on the write's answer and on the raise's own answer, at one raise and at two.
   *
   * **`record.discarded` IS AN ARRAY, `readonly { opId: string | null; addresses: readonly Address[] }[]`**, whose
   * entries are the same `DeleteRecord.discarded` entries below: one per raise stamped with THIS write's commit
   * window that no pass's drain consumed. **`[]` means the pass's drain consumed and JUDGED every raise of this
   * window — nothing was discarded — and the member is present to say so.** It is a **NON-ENUMERABLE own accessor**
   * (`enumerable: false`, `configurable: true`), so `Object.keys(write(...))` is still the three declared members
   * above and every deep-equality over a write's answer reads exactly what it read before, exactly as
   * `DeleteRecord.discarded` and `DeleteRecord.commit` are carried.
   *
   * **WHY IT IS NOT A TYPED MEMBER HERE, SAID PLAINLY AND NOT HIDDEN.** This record's DECLARED member set is
   * asserted at three by the declaration census (`tests/e2e/blind-entry-module.test.mjs`'s `WriteRecord` cell and
   * `tests/e2e/surface.test.mjs`), and that census is outside this pass's write scope — **so a typed member would
   * redden a green leg without moving the runtime at all.** The member is therefore declared by NAME, SHAPE and
   * SEMANTICS here and carried at runtime; a consumer reading this file knows it exists, and a TypeScript consumer
   * reads it through `Object.getOwnPropertyDescriptor(record, 'discarded')`. **A future pass that owns the census
   * owes it the typed line.**
   */
  /**
   * **⟶ ADDED 2026-11-02 — THE RESOLUTION LOG: A PASSING WRITE ANSWERS WITH THE COMMIT'S OWN LIST**
   * (`strata/decisions.md` · `D-119`, the architect, verbatim: *"Cache the log and pass to the surface on
   * resolution, same as on failure. This is needed so that manual data changes can check what additional data
   * changed downstream of their request"*).
   *
   * **`record.log` IS A `readonly LogEntry[]` AT RUNTIME — THE ENTRIES THIS COMMIT APPENDED, IN APPEND ORDER**:
   * the `constraint-check` entry for each pair the pass asked, the `repair-run` entry for every repair that
   * landed an edit (each naming the op it landed at `opId`, so the address a repair moved to is readable rather
   * than inferable), and the `commit` entry that closes the arm — **the same list, the same objects and the same
   * positions a refusal about this commit carries**, because it IS that array and not a copy of it (`D-53`; `D-119`
   * item 4). **A passing write over a store carrying NO pair answers ONE entry, `kind === 'commit'`** — that entry
   * is appended unconditionally — so `[]` is never that arm's answer.
   *
   * **IT IS A NON-ENUMERABLE OWN ACCESSOR AT THE NAME THE FAILURE FORM USES** (`StoreRefusal.log`),
   * `enumerable: false`, `configurable: true`, exactly as `discarded` above is carried — so `Object.keys(record)`
   * is still the THREE declared members and every deep-equality over a write's answer reads exactly what it read
   * before. **A spread or `Object.assign` copy loses it, as it loses `discarded`.** `Object.getOwnPropertyNames`
   * is the one census that gains the name, which is declared rather than discovered.
   *
   * **THE READ ANSWERS ONE CACHED REFERENCE**: the array the commit's handoff froze, stable after it (`D-119`
   * item 4: *"the list is cached at the crossing and stable after it"*) — a write to it throws under strict mode.
   * **It is NOT a live view, and that is where it differs from `discarded` above**, whose accessor must read at
   * the read: a log is complete only once every act that can append to it has finished, which the crossing is.
   *
   * **`[]` ARISES IN ONE SHAPE HERE AND IT IS HONEST**: a call that JOINED an enclosing commit — a constraint
   * body's or a repair body's nested `write` — answers `[]`, because that commit's list has not crossed and this
   * call owns none of it; **the act that owns that commit reports the entries, the nested call's own included.**
   * A frozen prefix copy is refused: it would hold fewer entries than the enclosing answer and the two would
   * disagree, which is the one thing `D-119` item 4 forbids.
   *
   * **AND WHY IT IS A DOCBLOCK AND NOT A TYPED LINE — the same sentence `discarded` above carries, for the same
   * reason:** the census that fixes this record at three is outside this pass's write scope, so a typed member
   * would redden a green leg without moving the runtime at all. **A future pass that owns the census owes it the
   * typed line.**
   */
  /**
   * **⟶ ADDED 2026-11-17 — THE DELIVERED SET'S FAILURES: PRESENT ON THIS RECORD AT RUNTIME, AND DECLARED HERE RATHER
   * THAN AS A TYPED MEMBER** (`U-STOREROOM-06 DELIVERY-SETTLE`; `strata/decisions.md` · `D-138` items 1 and 2; `D-150`
   * items 1 and 2). `D-138` item 2 is the ruling, verbatim: *"the write resolves, and the status rides on the receipt … its
   * CARRIER is the write's answer — a datum the caller reads"* — because by the instant a body can reject, the act has
   * ALREADY COMMITTED (`D-138` item 1), so a rejection of the awaited answer would report a DURABLE SUCCESS as a FAILURE.
   *
   * **`record.bodyFailures` IS AN OBJECT AT RUNTIME — ONE ENTRY PER REJECTING LISTENER BODY, KEYED BY THE HANDLE THAT BODY
   * WAS DELIVERED UNDER** (`D-138`'s plurality: *"`N` rejections become `N` entries"*), each entry `{status, message,
   * address}`. **`status` IS `'ListenerBodyRejected'`** — rank `23`, `D-137` item 5's own mint: the promise pair's other
   * half, whose sibling at rank `21` is `ListenerBodyThrew` and **rank `21` is NOT widened by it**. **`message` is the
   * GENERATED sentence and never the body's own words**, `D-137` item 5's form over that item's declared subject:
   * *"<address> was refused by a listener body that rejected, a fired listener body's rejection refuses the act that fired
   * it"* — **its subject is the WATCHED ADDRESS'S SPELLING**, so **the body's own reason is never read, stored or
   * rendered** (`D-137` item 5; `PIN-5`; `D-58`) — and `address` is the binding's own address.
   *
   * **IT IS A NON-ENUMERABLE, `configurable` OWN GETTER OVER A SYMBOL-KEYED DATUM** — `constraints.mjs`'s
   * `defineBodyFailures` defines it at this name, over the datum `state.mjs` spells `BODY_FAILURES` and `delivery.mjs`'s
   * `settledAnswer` installs after the one `Promise.allSettled`. **A getter by necessity and not by taste**: the record is
   * built BEFORE the set settles, so a datum captured at the build would answer `{}` about a body that then rejects — the
   * same reason `discarded` above is a read. **So `Object.keys(write(...))` is still the three declared members above and
   * every deep-equality over a write's answer is unmoved**, and `Object.getOwnPropertyNames` reads **SEVEN** with this name
   * among them (`D-150` item 1). **A spread or an `Object.assign` copy loses it, as it loses `discarded`.**
   *
   * **IT IS PRESENT ON EVERY ARM AND ANSWERS ONE SHARED FROZEN `{}` WHERE NOTHING STANDS** — `state.mjs`'s
   * `BODY_FAILURES_EMPTY`, the same constant on the plain synchronous arm and on a settled arm that found no rejection, so
   * no reader can tell *"no settle ran"* from *"the settle found no rejection"*. **Never absent, never `undefined`, never a
   * fresh `{}` per call** (`D-77`'s rule), on `D-138`'s unsettled item 3.
   *
   * **IT IS NOT THE CALLER'S OWN COMMIT'S FAILURE.** A listener runs in its own commit and its refusal does not fail the
   * write that fired it (`D-71`) — **the write RESOLVES**, and this member reports beside the record and never in place of
   * it. **A body that THROWS synchronously is the other arm and stays an error in the caller's own frame** (`D-73`;
   * `D-138` item 4's declared asymmetry), and `D-153` item 2 keeps the distinction this member lives on: a failure here is
   * a datum the settle RESOLVES INTO and never a rejection of the promise (`PIN-5`).
   *
   * **AND WHY IT IS A DOCBLOCK AND NOT A TYPED LINE — the same sentence `discarded` and `log` above carry, for the same
   * reason:** the census that asserts this record's declared member set at three (`tests/e2e/blind-entry-module.test.mjs`'s
   * `WriteRecord` cell and `tests/e2e/surface.test.mjs`) is outside this pass's write scope, **so a typed member would
   * redden a green leg without moving the runtime at all.** **A future pass that owns the census owes it the typed line.**
   */
  /**
   * **⟶ ADDED 2026-11-17 — THE DELIVERED SET'S SETTLED RETURN VALUES: PRESENT ON THIS RECORD AT RUNTIME, AND DECLARED
   * HERE RATHER THAN AS A TYPED MEMBER** (`U-STOREROOM-08 RETURN-VALUES`; `strata/decisions.md` · `D-149` item 2; `D-150`
   * items 1–3). `D-149` item 2 is the ruling, verbatim: *"answer gains a datum keyed by handle, one entry per listener
   * that RETURNED A VALUE"* — and `D-150` item 1 is its name and its device.
   *
   * **`record.returnedValues` IS AN OBJECT AT RUNTIME — ONE ENTRY PER HANDLE WHOSE BODY RETURNED A VALUE, KEYED BY THAT
   * HANDLE, AND THE ENTRY IS THE VALUE.** **An `undefined`-RETURNER CONTRIBUTES NO ENTRY and its silence is the caller's to
   * read** (`D-148` item 1(c), the architect, verbatim: *"A listener that returns nothing should be assumed to only perform
   * backend code that does not need the channel pass"*), so a handle absent from the map either returned nothing or was not
   * in the delivered set. **A body that REJECTED contributes no entry here** — its failure is `bodyFailures`' above, and
   * its reason is never read, stored or rendered. **THE VALUE IS THE SETTLED VALUE AND NEVER THE PROMISE** (`D-149`
   * item 3: the answer is withheld until the delivered set settles, so a promise a body returned is already settled into a
   * value or into `bodyFailures`).
   *
   * **IT IS A NON-ENUMERABLE, `configurable` OWN GETTER OVER A SYMBOL-KEYED DATUM — `bodyFailures`' own device, member for
   * member** (`constraints.mjs`'s `defineReturnedValues`), over the datum `state.mjs` spells `RETURNED_VALUES` and
   * `settledAnswer` installs from `returnedValues(settled, invoked)` after the one `Promise.allSettled` — so the read
   * answers at the read, for the reason the record is built before the set settles. **So `Object.keys(write(...))` is still
   * the three declared members above and every deep-equality over a write's answer is unmoved**, and
   * `Object.getOwnPropertyNames` reads **SEVEN** with this name among them (`D-150` item 1). **A spread or an
   * `Object.assign` copy loses it, as it loses `discarded` and `bodyFailures`.**
   *
   * **IT IS PRESENT ON EVERY ARM AND ANSWERS ONE SHARED FROZEN `{}` WHERE NOTHING STANDS** — `state.mjs`'s
   * `RETURNED_VALUES_EMPTY`, one frozen constant meaning *"no body returned a value"*, which is the same fact whether no
   * settle ran at all or a settle found none. **Never absent, never `undefined`, never a fresh `{}` per call** (`D-150`
   * item 2, verbatim: *"present always, never absent, never `undefined`"*), on `D-77`'s rule.
   *
   * **⟶ AND THE ALL-SYNCHRONOUS ARM CARRIES ITS VALUES FROM 2026-11-30 — `D-208` / `AN-1`.** **`settledAnswerSync`
   * installs the same map from `deliver`'s `syncSettle(invoked)` where the delivered set has no thenable**, so a
   * synchronous body that returned a value contributes its entry even though no settle was built. **The sentence
   * above that read *"the same fact whether no settle ran at all or a settle found none"* is read through this
   * clause**: the empty constant means no body returned a value, and no longer means no body suspended.
   *
   * **IT IS NOT A SECOND `triggered`, AND IT CARRIES NO HANDLE→ADDRESS RELATION.** The map's keys are HANDLES and nothing
   * here names an address: the `{handle, address}` pairs stay `triggered`'s above. **Nor is it the channel it replaced** —
   * `D-149` item 1 dissolved the external `channel`, and item 4 makes the receipt the answer on every arm, so this datum is
   * read off the record the caller already holds.
   *
   * **AND WHY IT IS A DOCBLOCK AND NOT A TYPED LINE — the same sentence `discarded`, `log` and `bodyFailures` above carry,
   * for the same reason:** the census that asserts this record's declared member set at three
   * (`tests/e2e/blind-entry-module.test.mjs`'s `WriteRecord` cell and `tests/e2e/surface.test.mjs`) is outside this pass's
   * write scope, so a typed member would redden a green leg without moving the runtime at all. **The member is declared by
   * NAME, SHAPE and SEMANTICS here and carried at runtime.** **A future pass that owns the census owes it the typed line.**
   *
   * **⟶ AND THE FOUR TYPED LINES ARE ADDED FROM `2.2.0` — `D-209` / `AN-49`.** **The prose clauses above stand BYTE-FOR-BYTE and are read THROUGH this
   * clause** (`RCA-8(g)` annotate-beside): the deferral they name is discharged here, and the census they said was outside the pass's scope moves with
   * these lines in the same landing. **The runtime is UNMOVED**: all four are still non-enumerable own accessors, `Object.keys(write(...))` is still the
   * three enumerable members `op` / `watched` / `triggered`, and `Object.getOwnPropertyNames` still reads seven.
   */
  readonly discarded: readonly {
    readonly opId: string | null;
    readonly addresses: readonly Address[];
  }[];
  readonly log: readonly LogEntry[];
  readonly bodyFailures: Readonly<Record<Handle, {
    readonly status: 'ListenerBodyRejected';
    readonly message: string;
    readonly address: Address;
  }>>;
  readonly returnedValues: Readonly<Record<Handle, unknown>>;
}

/**
 * **⟶ `U-STOREROOM-HELD-LISTENER-IDENTITY`: THE TRIGGER'S PAIR, `{handle, address}`** (`contract.md §2.4`
 * item 1; `trigger-and-pair.md §1`; `PAR-HL-19`, `PAR-HL-20`, `PAR-HL-21`).
 *
 * **`handle` IS THE CALLER'S OWN STRING** and **`address` IS THE BINDING'S OWN ADDRESS** — the address the
 * listener was bound at, never the address the write targeted. **THE TWO ARE TOLD APART**: the write's own
 * address crosses as the record's `triggeringAddress`, and the invocation's ONE argument is that write
 * address (`contract.md §2.4` item 7).
 *
 * **NO PARALLEL `triggeredAddresses` ARRAY EXISTS AND NONE MAY BE ADDED** — the aligned form is an i-th
 * correspondence, which reverses `DD-37` (`contract.md §2.4` item 1; `trigger-and-pair.md §2` item 4).
 */
export interface TriggerPair {
  readonly handle: Handle;
  readonly address: Address;
}

/** The record a `delete` answers. */
export interface DeleteRecord {
  readonly address: Address;
  readonly tiers: readonly Tier[];
  /** **THE TRIGGER'S PAIRS** (`contract.md §2.4` item 1; `PAR-HL-38`; `A43` — a delete fires its own set). */
  readonly triggered: readonly TriggerPair[];
  /**
   * **THE OP THE `delete` LANDED — THE STORE'S OWN JOURNAL RECORD, `null` WHERE THE ACT REMOVED NOTHING**
   * (`strata/decisions.md` · `D-43` item 3, the architect, verbatim: *"Delete should be journaled and
   * reversible"*).
   *
   * **IT IS THE MEMBER `WriteRecord` CARRIES, AT THE SAME NAME AND THE SAME TYPE** (`WriteRecord.op` above,
   * the store's own seven-member `JournalOp` — **⟶ SEVEN AND NOT EIGHT FROM 2026-11-17, `D-189` item 2:
   * `compacted` is removed from the record and the declaration** (`JournalOp` above states it at its own
   * docblock)), so a caller has **one spelling for "the op this act landed"**
   * and one route to reversing it: `store.rollback(record.op.opId)` restores every version the delete
   * removed, **at its own tier**, exactly as a write's reversal restores what the write replaced.
   *
   * **THE MEASURED FACT THIS MEMBER EXISTS FOR.** The delete was already journaled — the store appended one
   * entry carrying the address, the per-tier before-state and an op id, and `rollback` already accepted that
   * id — but the record carried no identity, so **the act could not be NAMED, and an act that cannot be
   * named cannot be reversed**: that is why the kernel's unwinding could not reach a delete's effect at all.
   *
   * **AND `null` IS THE `D-3` ARM, SAID PLAINLY.** A delete that removes no version is a **success** with
   * `tiers: []` (`§4.4` arm `D-3`; `native contract.md §6.5` item 11 adds `triggered: []`) and appends no
   * journal entry, so there is no op to carry: **nothing is named because nothing was destroyed.**
   */
  readonly op: JournalOp | null;
  /**
   * **⟶ ADDED 2026-10-29 — THE COMMIT RECORD THIS ACT MINTED, THE IDENTITY THE WHOLE COMMIT'S MACHINERY IS
   * KEYED BY** (`D-55` item `3`; `kernel-surface.md §2.1` item `2`; `A112`).
   *
   * **IT IS THE SAME FOUR-MEMBER `CommitRecord` A WRITE'S `K-2` RETURNS** — `attempt` · `op` · `triggered` ·
   * `pending` — minted by the delete's own commit act, held by the entry for adoption, and handed here on the
   * receipt. **THE FOUR READINGS THAT FOLLOW FROM IT, EACH A MEASUREMENT THIS RELEASE PRINTED:**
   *   * **`pending` IS THE DELETE'S RESIDUE** — the store's returned set, WHOLE at the landing, minus the
   *     handles this delete's own pass checked off as it passed. **IT IS THE SET THE DELIVERY FIRES**: this
   *     act delivers `pending`, not the whole `triggered` list, exactly as a write does;
   *   * **A `file`-TIER DELETE SAVES ITS OWN OP — AND A WHOLE-TARGET DELETE SAVES ITS OWN OP TOO, FROM 2026-11-02** —
   *     the terminal arm names `op.opId` to the store's `commit_file` on the act's PASSING arm, so the bytes
   *     describe the state the delete left (`§2.11` clause 2, the same act a `file`-tier write gets). **THE SAVE
   *     IS KEYED TO WHAT THE ACT MOVED AND NOT TO THE OP'S OWN TIER WORD**: a whole-target delete's `op.tier`
   *     is `null`, and the store still saves it where the act removed at least one version standing at the `file`
   *     tier — **and a `mem`- or `temp`-tier WRITE that PURGED such a version is saved the same way, while a
   *     scalar at the same address SHADOWS it and serializes nothing** — and it serializes nothing where the
   *     act moved none (`strata/decisions.md` · `D-106`). **THE STORE'S `delete` VERB STILL COMMITS NOTHING**
   *     (`DD-28`; `native contract.md §7.2` item 5): the save is the ARM's, at the record's own op;
   *   * **THE LOG AND THE REPORT ARE ANSWERABLE BY REF** — `K.log(store, record.attempt)` and
   *     `K.report(store, record.attempt)` answer the delete's own attempt after it passed, not only from a
   *     refusal's `log` (`attempt-lifecycle.md §2.4` item 1: those items take an `AttemptRef` or its `id`);
   *   * **AND IT CAN BE HANDED BACK** — a nested `write(address, tier, value, record)` names this commit at its
   *     fourth position and JOINS it (`D-46`), the same object `write`'s own position accepts.
   *
   * **`null` IS THE `D-3` ARM** — an act that removed nothing opens no attempt, so there is no record: the member
   * is PRESENT and says so rather than being absent (`D-21`).
   *
   * **AND IT IS A NON-ENUMERABLE OWN `data` PROPERTY**, the device `discarded` below declares for the same
   * reason: `Object.keys(receipt)` and every deep-equality over the receipt read the four enumerable members
   * they read before, while a caller reads the record **by its name** (`receipt.commit`). A spread or
   * `Object.assign` copy does not carry it — read the member off the receipt itself.
   */
  readonly commit: CommitRecord | null;
  /**
   * **THE DISCARD'S WITNESS — THE REVERSALS THIS ACT'S OWN DELIVERY RAISED AND THE PACKAGE THREW AWAY**
   * (`strata/decisions.md` · `D-49`, the architect, verbatim: *"Make discard observable"*; `DEF-AH`).
   *
   * **WHY THIS MEMBER EXISTS.** A `delete`'s listener delivery stands **after the pass's own drain** (`D-55`
   * item `3` put the delivery after the judgement), so a `rollback` a listener body issues inside it raises a
   * **restart request with no consumer left in this act**, and the fail-state is honest only if the caller learns
   * it happened (`D-43` item 2's fail-state and both exits stand; `D-49` owes the witness and nothing else).
   * **⟶ AND THE GROUND MOVED BY ONE FACT ON 2026-10-29, SAID PLAINLY:** this member's clause read *"a `delete`'s
   * listener delivery runs no constraint pass — there is no attempt for one to run over"*, and from `D-55` item
   * `3` the delete DOES run a pass. **WHAT IS UNMOVED IS THE READER'S FACT**: the delivery is outside that pass,
   * its drain has already run, and a request raised here is still discarded — so the witness still has its
   * subject and still reports it. **A listener at `window.tabs` fires for a
   * delete at `window.tabs.landingPage`** — the triggered set's membership rule is the address prefix — **and the
   * check it runs there is exactly the act the window discards**; this member is where that caller reads it.
   *
   * **⟶ ITS SHAPE, AND THE LIST IS NOW EVERY RAISE AT ANY COUNT — `D-75`, 2026-10-29, AND THIS PARAGRAPH REPLACES
   * THE ONE-SLOT ONE THAT STOOD HERE.** The bytes it replaces read *"the restart machinery holds **one** pending
   * request per instance (a second in-flight action overwrites the first), so the array is **`0` or `1` long**"*,
   * and the measurement that killed them is the row's: **two raises in one delivery answered `[]`**, and a reader
   * of `[]` could not tell *"nothing was discarded"* from *"I wasn't told"*. **THE DEMAND, VERBATIM: *"report every
   * discarded raise at any count, on every path."*** **SO THE ARRAY IS ONE ENTRY PER RAISE THE ACT'S DELIVERY
   * DISCARDED, IN RAISE ORDER, AT ANY COUNT** — and **`[]` now means what the sentence below says it means**:
   *   * `opId` — **the store's own echo of the id THAT raise's reversal named**, or `null` where the reversal's
   *     call answered no id;
   *   * `addresses` — **the addresses THAT raise's reversal moved** (measured at that raise's own instant, each a
   *     fresh segment list, one address once — `DEF-AM`), **and `[]` where it moved nothing the registry watches**:
   *     a raise that was discarded for nothing is still COUNTED, and no address is invented for it. **`[]` here is a
   *     LIST of no addresses and is never the ADDRESS `[]`**: a reversal that moves the ROOT reports `[[]]` — one
   *     element, the empty segment list — and the two readings stay distinguishable by the lengths `0` and `1`.
   *
   * **A WITNESS IS NOT A REFUSAL.** The `delete` still answers what it answered — this record's other members
   * are unmoved, the act **throws nothing**, **no member of the closed status set is minted**, and the reversed
   * effect **still stands** (the request is reported, not re-run). **AND THIS MEMBER IS A NON-ENUMERABLE OWN
   * PROPERTY**: `Object.keys(record)` and every deep-equality over the record read the same four members they
   * read before, while a caller reads the witness **by its name**. A spread or `Object.assign` copy of the record
   * does not carry it — read the member off the record itself.
   *
   * **WHAT IT CANNOT CARRY, SAID HERE RATHER THAN LEFT TO BE DISCOVERED.** The other passless window — a
   * registration's own evaluation (`addConstraint`) — answers an **opaque identity** and carries **no witness**:
   * an identity is not a record and no member of it is declared, so the action raised there remains unobservable
   * without a new surface (`D-49`'s own instruction: say so rather than invent a member).
   */
  readonly discarded: readonly {
    readonly opId: string | null;
    readonly addresses: readonly Address[];
  }[];
  /**
   * **⟶ ADDED 2026-11-02 — THE RESOLUTION LOG ON A DELETE'S RECEIPT: THE COMMIT'S OWN LIST, AT THE NAME THE
   * FAILURE FORM USES** (`strata/decisions.md` · `D-119`).
   *
   * **`receipt.log` IS A `readonly LogEntry[]` AT RUNTIME** — the entries this delete's commit appended, in
   * append order: the `constraint-check` entry for each pair the delete's own pass asked, the `repair-run` entry
   * for every repair that landed an edit, and the `commit` entry that closes the arm. **IT IS THE SAME ARRAY AS
   * THE RECORD THIS RECEIPT'S `commit` MEMBER NAMES** — one list, two names on it, and `log` is the one the
   * refusal uses and the one to read — **so a pass and a later refusal about that commit can never disagree**
   * (`D-53`; `D-119` item 4).
   *
   * **`[]` IS THE `D-3` ARM'S ANSWER AND IT MEANS WHAT IT SAYS**: a delete that removed nothing opened no
   * attempt, no pass ran and no entry was appended. **THE MEMBER IS PRESENT ON EVERY PASSING RECEIPT, `[]`
   * included** — it is never absent and never `undefined` (`D-78`'s rule, read for a third member beside
   * `discarded` above and `commit`).
   *
   * **IT IS A NON-ENUMERABLE OWN ACCESSOR** (`enumerable: false`, `configurable: true`), the device `discarded`
   * above declares: `Object.keys(receipt)` is still the four enumerable members, every deep-equality over a
   * receipt is unmoved, and a spread or `Object.assign` copy loses it. `Object.getOwnPropertyNames(receipt)` is
   * the one census that gains the name, declared rather than discovered. **THE READ ANSWERS ONE CACHED
   * REFERENCE** — the array the commit's handoff froze — and derives nothing.
   *
   * **A DOCBLOCK AND NOT A TYPED LINE, for the reason `discarded` above states**: the census that fixes this
   * record's member set is outside this pass's write scope. **A future pass that owns the census owes it the
   * typed line.**
   *
   * **⟶ AND THE THREE TYPED LINES ARE ADDED FROM `2.2.0` — `D-209` / `AN-49`.** **The prose above stands BYTE-FOR-BYTE and is read THROUGH this
   * clause**; the runtime is unmoved. **`bodyFailures` and `returnedValues` are the WriteRecord members of the same names**, carried on this
   * receipt because the delete's own delivered set installs them at the same build.
   */
  readonly log: readonly LogEntry[];
  readonly bodyFailures: Readonly<Record<Handle, {
    readonly status: 'ListenerBodyRejected';
    readonly message: string;
    readonly address: Address;
  }>>;
  readonly returnedValues: Readonly<Record<Handle, unknown>>;
}

/**
 * The record a `rollback` answers (`DD-39`: *"`RollbackResult` → `{ opId, undoneOps, restoredTo }`"*).
 *
 * **ALL THREE MEMBERS WERE MISTYPED BY THE SHIPPED DECLARATION** (`opId: number`, `undoneOps: number`,
 * `restoredTo: number`): **`opId` echoes the id the caller passed, and that id is a `string`** (`PAR-JS-9`'s
 * own unit: *"the `JournalOp.opId` string"*); **`undoneOps` is the LIST of the ids the reversal undid — an
 * ARRAY of those ids, not a count**; and **`restoredTo` is the base state the addressed subtree now stands
 * at**, `{ present, value }`.
 */
export interface RollbackRecord {
  readonly opId: string;
  readonly undoneOps: readonly string[];
  readonly restoredTo: BaseState;
  /**
   * **THE DISCARD'S WITNESS ON THE RAISE'S OWN ANSWER — PRESENT AT RUNTIME, DECLARED HERE RATHER THAN AS A TYPED
   * MEMBER** (`strata/decisions.md` · `D-75`, 2026-10-29: *"report every discarded raise at any count, on every
   * path"*).
   *
   * **WHAT IT ANSWERS, IN THE THREE ARMS ITS OWN SENTENCE HAS.** `record.discarded` is
   * `readonly { opId: string | null; addresses: readonly Address[] }[]`:
   *   * **one entry** where this act's commit window has DISCARDED the raise this call made — the same entry the
   *     act that owns the window reports (`DeleteRecord.discarded` above);
   *   * **`[]`** where the raise was CONSUMED and judged by a pass's own drain (`D-42`: a raise a pass carries to
   *     its terminal judgement was judged, not discarded), where no request was raised at all (an at-rest
   *     judgement is judged at its own instant), **or where the raise still stands and its window has not ended —
   *     at that instant nothing has been discarded YET**;
   *   * and it is a **LIVE VIEW AND NOT A SNAPSHOT**: the pass that judges a constraint body's raise runs after
   *     the body returned, so a datum captured at the call would answer `[]` about a window that then discards it.
   *     **Read it once the act whose window the raise stands in has returned and it is the settled answer.**
   *
   * **THE OTHER PASS-RUNNING PATH IS ALREADY CARRIED AND IS NOT RE-DECLARED**: a raise raised where a window has no
   * consumer at all — a registration's (`addConstraint`) own evaluation — settles when the store's next at-rest act
   * proves the window has ended, and it is THIS member, on THIS record, that names it then; the registration's own
   * answer is an opaque identity and carries nothing (`D-49`).
   *
   * **IT IS A NON-ENUMERABLE own accessor** (`enumerable: false`, `configurable: true`): `Object.keys` of this
   * record is the three declared members above, and every deep-equality over it is unmoved. **AND WHY THE
   * DECLARED MEMBER SET IS NOT WIDENED HERE: the same census that fixes `WriteRecord` at three fixes this record
   * at three, and it is outside this pass's write scope** — the member is declared by name, shape and semantics,
   * and a future pass that owns the census owes it the typed line.
   */
  /**
   * **⟶ ADDED 2026-11-02 — THE RESOLUTION LOG ON A REVERSAL'S RECORD: THE JUDGEMENT'S OWN LIST**
   * (`strata/decisions.md` · `D-119`, with `D-113` item 3 and `D-117` item 1).
   *
   * **`record.log` IS A `readonly LogEntry[]` AT RUNTIME — the list the reversal's JUDGEMENT appended to.** **THIS
   * IS THE ARM THE RULING'S GROUND APPLIES TO MOST SHARPLY**: a judgement runs your pairs' repairs and delivers
   * the listeners those repairs' writes fire, so **a `rollback` can land an edit you did not ask for, and that
   * edit's `repair-run` entry is what this member carries** — the downstream change, readable rather than
   * inferred. **The list is the judgement's own array, frozen in place at that frame's end** and not a copy:
   * the `repair-run` entries and the entries the repairs' own writes minted, in append order. **A reversal mints
   * no attempt, so no `commit` entry exists here and none is invented.**
   *
   * **`[]` MEANS *THIS ACT APPENDED NOTHING IT CAN REPORT*, NEVER *"nothing happened"*, and its shapes are
   * four**: a `rollback` raised inside an open window (the judgement is that window's own drain), an at-rest
   * judgement over an empty watch, a judgement that ran and appended nothing, and the kernel's own compensating
   * reversal of a failing attempt. **THE MEMBER IS PRESENT ON EVERY PASSING RECORD, `[]` included.**
   *
   * **AND ITS REFUSAL DOES NOT AGREE WITH IT BY CONTENT**: a refusing reversal crosses its OWN one-entry
   * `constraint-check` list (`D-41`), so a pass and a refusal on this verb are different lists — that is
   * `D-41`'s form, unmoved by `D-119`, and it is why the identity rule (*"a pass and a later refusal on one
   * commit can never disagree"*) is stated for `write` and `delete` alone.
   *
   * **IT IS A NON-ENUMERABLE OWN ACCESSOR** (`enumerable: false`, `configurable: true`), the device `discarded`
   * above declares: `Object.keys(record)` is still the three declared members. **The read answers one cached
   * reference** where `discarded` above must read live — the same shape, a different reason. **A DOCBLOCK AND
   * NOT A TYPED LINE** for the reason `discarded` states; a future pass that owns the census owes it the typed
   * line.
   *
   * **⟶ AND THE FOUR TYPED LINES ARE ADDED FROM `2.2.0` — `D-209` / `AN-49`.** **The two prose clauses above stand BYTE-FOR-BYTE and are read
   * THROUGH this clause**; the runtime and both accessors are unmoved. **`bodyFailures` and `returnedValues` are the WriteRecord members of
   * the same names**, carried on this record because the reversal's own delivered set installs them at the same build.
   */
  readonly discarded: readonly {
    readonly opId: string | null;
    readonly addresses: readonly Address[];
  }[];
  readonly log: readonly LogEntry[];
  readonly bodyFailures: Readonly<Record<Handle, {
    readonly status: 'ListenerBodyRejected';
    readonly message: string;
    readonly address: Address;
  }>>;
  readonly returnedValues: Readonly<Record<Handle, unknown>>;
}

/**
 * **THE ATTEMPT'S IDENTITY — THE KERNEL'S OWN ONE-MEMBER RECORD AND NOT THIS PACKAGE'S**
 * (`attempt-lifecycle.md §2.4` item 1: *"`AttemptRef { id: string }` — the attempt's identity: a non-empty,
 * kernel-unique token"*; read with `kernel-surface.md §1` item 4's closed record enumeration, which counts
 * it as a named kernel-side shape).
 *
 * **IT IS DECLARED HERE FOR ONE POSITION AND NO OTHER**: the `attempt` member of the `CommitRecord` the
 * `write` member's `commit` position takes (`§2.4` item 9 (f)'s *"each with its argument types"* read
 * with item 9 (g) item 1's record-position class test). **⟶ THE POSITION IT IS CITED FOR MOVED WITH
 * `settle`'s REMOVAL, 2026-10-18**: that member's argument is gone with the member, and the ONE position
 * that still reads a `CommitRecord` is the `commit` argument above. **No verb of this entry answers with it
 * and this package mints it nowhere.**
 */
export interface AttemptRef {
  /** The attempt's identity: a non-empty, kernel-unique token. */
  readonly id: string;
}

/**
 * **THE WRITE'S COMMIT POSITION IS THIS RECORD — THE KERNEL'S OWN `{ attempt, op, triggered, pending }`, AND
 * NOT THE STORE'S `WriteRecord`** (**⟶ RE-SPELLED 2026-10-18: this block read *"THE ORDERING SEAM'S ONE
 * ARGUMENT"*, and the seam `settle` is REMOVED WHOLE from the product — the BYTES stand and are read through
 * this clause; THE SHAPE IS UNMOVED and takes the ONE position that still reads it, the `write` member's
 * `commit` argument) (`kernel-surface.md §2.1` item 2's return-shape block: *"`CommitRecord`,
 * a record with exactly FOUR members, the FOURTH added at the `A108` landing pass of 2026-10-13"*; its
 * `§1` item 4 counts it among the kernel's own named shapes).
 *
 * **⟶ RE-DERIVED BY NAME, 2026-11-01 — THE HEAD ABOVE IS THE READING OF ITS OWN DATE AND IS READ THROUGH THIS
 * CLAUSE** (`RCA-8(g)` ANNOTATE-BESIDE; `strata/decisions.md` · `D-101`, verbatim: *"Widen the position to its
 * class test"*). **THE POSITION IS NOW THE CLASS TEST'S OWN CLASS, `CommitCarrier`** — a non-null, non-Proxy,
 * non-array object carrying an OWN `pending` member present and not `undefined`
 * (`bindings/js/src/entry/delivery.mjs:27`-`:54`, the predicate at `:39`) — one member, spelled exactly as this
 * record's own `pending` is spelled below, declared and exported at this file's end. **SO THIS RECORD IS ONE
 * CARRIER OF THE POSITION'S CLASS AND NOT THE POSITION'S ONLY TYPE**: it keeps every byte, its four members, its
 * export and its own clauses below, and what it no longer is, is the position's sole declared type.
 *
 * **THE RECORD THE KERNEL PASSES IS THIS ONE AND THE STORE'S IS NOT.** **The kernel passes the `CommitRecord`
 * `commit` built and the pass's terminal arm reads again — one identity, at both instants** (`surface.md`
 * `§2.4` item 9 (a)–(b)'s table: *"the record identity (the `CommitRecord` `commit` is building)"* then
 * *"the SAME record identity"*; `PAR-JS-19`'s `supplier` cell: THE KERNEL, *"at instant (a) from `commit`
 * … and at instant (b) from the pass's terminal arm"*). **AND IT IS `NOT` THE STORE'S OWN RECORD**:
 * `kernel-surface.md §2.1` item 2's *"WHAT IT IS NOT"* clause reads *"the `CommitRecord` is the KERNEL'S
 * OWN record and is NOT the store's `WriteResult`"* — the store's write answers `{op, watched, triggered}`
 * and `WriteRecord` above is that three-member record, carrying NO `attempt` and NO `pending`.
 *
 * **SO THE `pending` MEMBER BELOW IS THE KERNEL'S, CARRIED VERBATIM FROM THE KERNEL'S OWN DECLARATION AND
 * MINTED NOWHERE HERE** (`surface.md` `§2.4` item 9 (f)'s *"no `pending`-shaped record type this unit does
 * not declare"*; `A116` (D4) — *"the carrier `CommitRecord.pending` and its two removal rules unchanged"*):
 * it carries THE WHOLE RETURNED SET OF TRIGGERED CONSTRAINTS this call's write returned, each entry leaving
 * it only by being checked off as it passes (`kernel-surface.md §2.1` item 2).
 *
 * **`triggered` and `pending` are the store's own returned handle set and the kernel's own member
 * respectively, each read as a SET** (`§2.1` item 2; `Handle` above is this file's opaque-handle spelling);
 * **`op` is the op the store's write returned, VERBATIM** (`JournalOp` above, the store's own seven-member
 * record — **⟶ SEVEN AND NOT EIGHT FROM 2026-11-17, `D-189` item 2** — `§2.1` item 2: *"the op the store's
 * write returned, VERBATIM"*).
 */
export interface CommitRecord {
  /** The attempt this commit opened — its identity (`attempt-lifecycle.md §2.4` item 1). */
  readonly attempt: AttemptRef;
  /** The op the store's write returned, VERBATIM (`JournalOp` above; `§2.1` item 2). */
  readonly op: JournalOp;
  /** The store's own `triggered` member, VERBATIM, read as a SET (`§2.1` item 2) — now a PAIR LIST. */
  readonly triggered: readonly TriggerPair[];
  /**
   * **THE WHOLE RETURNED SET OF TRIGGERED CONSTRAINTS, each entry leaving it only by being checked off as it
   * passes — and now a PAIR list, because `pending` is SEEDED AS A CLONE OF `triggered` and therefore
   * INHERITS ITS SHAPE** (`P: docs/pending.md · P-7`'s `pending` ruling, verbatim: *"Push the pair into
   * pending. Pending is seeded as a clone of triggered."*; `(AA-7)`: *"Pop from set to check off"*;
   * `contract.md §2.4` items 3–4; `PAR-HL-22`, `PAR-HL-39`).
   *
   * **ITS ELEMENT TYPE IS TOTAL — NO BARE HANDLE STANDS IN IT** (`contract.md §2.5` item 2): the bare-handle
   * union the check-off and the discard once carried has no subject under POP, because the checked-off entry
   * is REMOVED rather than carried beside.
   *
   * **⟶ RE-DERIVED 2026-11-01 — `D-104`: THE SEED ABOVE IS NOT THE MEMBER'S WHOLE POPULATION ON A REPAIRED
   * WRITE, AND NO TYPE, MEMBER OR ARITY MOVES WITH THIS CLAUSE** (`docs/L1/repair-listener-delivery.md` §4, §8;
   * `strata/decisions.md` · `D-104` item `2`, whose item `4` fixes *"no status, no member, no arity, no type may
   * move"*). The clause above stands BYTE-FOR-BYTE and is read THROUGH this one: `pending` is still seeded as a
   * clone of `triggered` and still holds *"the whole returned set of triggered constraints"* **as its seed**, and
   * from this date **A REPAIR'S WRITE'S TRIGGERED LISTENERS ARE MERGED INTO IT** — in the commit's one delivery,
   * after the pass, one invocation per distinct handle — so **an entry may also be a listener a REPAIR's edit
   * fired and the commit's own write never returned**. **`triggered` is unmoved**: it stays the store's own
   * returned set for the commit's write, VERBATIM, so `pending` is no longer a subset of it on a repaired write.
   * **THE ELEMENT SHAPE IS THE ONE ABOVE, UNCHANGED** (`{ handle, address }` — `contract.md §2.5` item 2's
   * totality stands), and **a pair is never merged**: a carried pair's handle stays out of the member exactly as
   * it is never delivered (`D-69`).
   */
  readonly pending: readonly TriggerPair[];
}

/**
 * **THE INSTANCE `storeCreate` RETURNS — THE FOURTEEN OWN MEMBERS READ THROUGH `contract.md §2.7` ITEM 9,
 * `10 + 1 + 1 + 2 = 14` ✓: THE TEN METHODS, `register`, `constraints` AND THE TWO REMOVE MEMBERS
 * `removeListener(handle)` AND `removeConstraint(pair)`.** Each is reached through the
 * factory's own product alone (`package.md §1.3` item 3) — **NO member below is a named export**, because
 * the module namespace carries ONE name, `storeCreate` (`§2.9` item 1's `A127` clause; `11 → 1` ✓).
 *
 * **⟶ AND THE OPENING FIGURE ABOVE WAS *"THE TWELVE OWN MEMBERS OF `surface.md §2.4` item 9 (f)'s clause of
 * 2026-10-18"*, SUPERSEDED HERE 2026-10-19: the operative set is the FOURTEEN of
 * `docs/specs/storeroom-held-listener-identity/contract.md §2.7` item 9, the withdrawn `12 → 13` figure not
 * among the readings** (`P: docs/pending.md · (AA-5)`: *"the member set is 14 and the `12 → 13` figure is
 * withdrawn by name"*). **THE BYTES STAND AS THAT PASS'S READING AND ARE READ THROUGH THIS CLAUSE**
 * (`DEF-2026-10-02`: no whole-file rewrite).
 *
 * **THE TEN METHODS ARE THE DECLARED POSITIONS OF `§2.2`, `§2.4`, `§2.10` AND `§2.12` WITH THE LEADING
 * `instance` POSITION DROPPED** (`A127`): `a.read(address, tier?)` is the declared `read`, `a.write(address,
 * tier, value, commit?)` the declared `write`, and so on — **the receiver IS the instance, so the position
 * is not a position and the arity every one of them is judged by is the arity of the method's OWN call.**
 * **`on` and `off` are merged away and are NOT members**: registration is `listen` + `register`, and
 * withdrawal is `unlisten`.
 *
 * **THE STATE IS PRIVATE AND NONE OF THE TWELVE IS A RELEASE VERB** (`surface.md §2.1` (e) item 1; `A74`):
 * the instance's own state is released with the instance and by nothing else — no `dispose()`, no `close()`
 * and no finalizer is declared here. **⟶ AND `"THE TWELVE"` IS THE OPERATIVE FIGURE FROM 2026-10-18: the
 * set read THIRTEEN from 2026-10-17 to that date, and `settle`'s removal brings it BACK TO TWELVE — the ten
 * methods, `register` and `constraints`** (this interface's own clause for the last one below; the file's
 * header carries the member-set mark, the architect's rulings and the two still-refused routes).
 * **⟶ AND `"THE TWELVE"` IS SUPERSEDED IN TURN, 2026-10-19: THE OPERATIVE FIGURE IS `"THE FOURTEEN"` —
 * `10 + 1 + 1 + 2 = 14` ✓, the ten methods, `register`, `constraints` AND the two remove members
 * `removeListener(handle)` and `removeConstraint(pair)`** (`docs/specs/storeroom-held-listener-identity/
 * contract.md §2.7` item 9; the file header's clause of this date names the two members and the arithmetic).
 * **THIS SENTENCE'S ONWARD CLAIM IS UNMOVED AND IS THE POINT OF THE PASS: none of the fourteen is a RELEASE
 * VERB** (`surface.md §2.1` (e) item 1; `A74`) — **the two remove members remove a LISTENER and a
 * CONSTRAINT PAIR, never the instance's own state, and no `dispose()`, `close()` or finalizer stands beside
 * them.**
 */
export interface StoreInstance {
  /**
   * Read a leaf's literal, a branch's assembled value, or the empty address's whole register.
   *
   * **`tier` IS THE READER'S ARITY** (`PAR-JS-6`): absent, ONE token, or an ARRAY of tokens read as an
   * ANY-MATCH set — **so the earlier `tier?: Tier` spelling refused, as a type error, a lawful call
   * spelling a set**.
   *
   * **AND `undefined` AT THIS POSITION IS NOT THE SAME CALL AS NO POSITION AT ALL** (`parameter-semantics.md
   * §2.6`, read with `acceptance.md §4.1` item 7): **a SUPPLIED `undefined` is PRESENT and the store answers
   * `AddressMalformed` for it**, while ONLY the call that spells NO tier folds to absent. **THE DECLARATION
   * CANNOT TELL THE TWO APART** — `tier?: TierSet` admits both spellings, which is why `TierSet` carries no
   * `undefined` member — and the distinction is a RUNTIME one at this member (`a127`'s
   * `read_the_absent_tier_position_is_in_domain`).
   */
  read(address: Address, tier?: TierSet): unknown;
  /** The same read, narrowed to a leaf — a branch answers `ReadTargetIsBranch`; `tier` is `TierSet`, with the same SUPPLIED-`undefined` reading as `read`. */
  readLiteral(address: Address, tier?: TierSet): unknown;
  /**
   * **Read a node's durability tier beside its value** — the third read verb, with `read`'s own arity
   * (`address`, then the optional `tier`), `read`'s own declared walk and `read`'s own refusal set, and with
   * the ANSWER COMPILED.
   *
   * **THE SHAPE IS A TOTAL FUNCTION OF NODE KIND** (`TieredNode`): an OBJECT node answers `{ _tier, …members }`
   * with its members INLINE, and it carries no `value` wrapper; an ARRAY node answers `{ _tier, value: [ … ] }`
   * with `value` dense and in index order; a LEAF node answers `{ _tier, value: <the literal> }`, `value` being
   * the literal itself, exactly as written. **Every node of the answer is therefore an OBJECT, and no node's
   * answer is a primitive or a bare array.**
   *
   * **EACH `_tier` IS THAT NODE'S OWN TIER**: an object's and an array's is its own anchor tier, a leaf's is
   * the tier of the version the read selected — so the answer's fields are the persistence ladder the read
   * walked, never one tier repeated and never a child inheriting its parent's. **It is ONE of `Tier`'s three
   * tokens and NEVER an array, a map or a count**: `TierSet` is the ARGUMENT's type, and the answer never
   * carries a set.
   *
   * **THE ONE COLLISION, DECLARED RATHER THAN LEFT TO BE DISCOVERED: a member you stored at the name `_tier`
   * is NOT DELIVERED by this verb** — the minted field wins on the node that carries it — **while the default
   * `read` at the same address and tier still answers your stored value**, so nothing is destroyed and the
   * truth is reachable. **That is the one lossy field, in this one verb**; every other stored name, `value`
   * among them, is delivered untouched.
   *
   * **AND A `readTiered` ANSWER HANDED BACK TO `write` IS STORED AS ORDINARY DATA**: the `_tier` members and
   * the `value` wrappers become your own stored members, exactly as the write stores any other object you
   * hand it. **This is a DECLARED CONSEQUENCE AND NOT A RULE — no clause forbids that write-back and no
   * clause blesses it, nothing is refused for it and nothing is stripped out of it.** **Nor is this answer a
   * stored value: it is the read's answer compiled, and it does not round-trip.**
   *
   * **AND IT IS NOT A VERSION-SET READOUT**: it reports WHICH version won and never which versions stand, so
   * a key holding a `file` version and a `mem` version answers the same shape as a key holding only the
   * winner. **The surface's one tier-SET answer remains `delete`'s `receipt.tiers`.**
   *
   * **AND `undefined` AT THE `tier` POSITION IS NOT THE SAME CALL AS NO POSITION AT ALL** (`PAR-JS-6`,
   * exactly as at `read`): a SUPPLIED `undefined` is PRESENT and the store answers `AddressMalformed` for it,
   * while only the call that spells no tier reads the whole set.
   */
  readTiered(address: Address, tier?: TierSet): TieredNode;
  /**
   * Write `value` at `address` on `tier` — EXACTLY ONE token, never an array (`PAR-JS-7`).
   *
   * **THE DECLARED ORDER IS `write(address, tier, value, commit?)`** (`surface.md §2.2`'s dated clause of
   * 2026-10-15; `parameter-semantics.md §2.20`), read with `§2.4` item 9 (f)'s `A127` clause: **THREE
   * REQUIRED ARGUMENTS AND THE OPTIONAL ONE LAST — the commit, at the FOURTH position of the METHOD**,
   * which is the position the `instance`-leading spelling made FIVE (`A124`).
   *
   * **AN ABSENT `commit` IS IN DOMAIN** (§2.2 clause 3: *"the write opens or joins a commit all the
   * same"*) and **NO DEFAULT RECORD IS FABRICATED FOR IT**; **the admitted form is the kernel's own
   * `CommitRecord`** (`surface.md §2.4` item 9 (g) item 1: an object carrying a `pending` member present
   * and not `undefined`), and **every other form at this position — absent, `undefined`, `null`, a
   * primitive, a function, a `Proxy`, an object whose `pending` member is absent or `undefined` — throws
   * THE CLASS TEST'S OWN `TypeError`, whose `status` member is ABSENT and whose STRING `message` member is
   * REQUIRED** (`surface.md` §2.4 item 9 (g) item 1's discriminator, landed 2026-10-15 on `A116` (D1); the
   * operative predicate is `file-tier-save.test.mjs`'s `positionRefusal`, which asserts exactly those two
   * halves). **A REFUSED POSITION STOPS THE WRITE**: no verb is reached and no byte moves.
   *
   * **⟶ CORRECTED 2026-10-17 — THIS CELL ATTRIBUTED THAT `TypeError` TO *"the registration site's own"*
   * FORM, AND THE ATTRIBUTION WAS FALSE** (`DEF-2026-10-16-Q`; `surface.md` §2.5 item 5 (g), THE OPERATIVE
   * READING). **THE REGISTRATION SITE THROWS NO `TypeError` AT ALL**: its refusal *"IS a rejection under
   * `A76` and travels in THIS section's single form, with its `status` drawn from the store's closed set —
   * the store's own `AddressMalformed`"*, `message` generated as clause (d) declares, so `register`'s
   * outside argument answers a plain `{status, message}` (driven at `register.test.mjs`'s
   * `isRegistrationRefusal`, which counts a `TypeError` as a FAILURE). **A `TypeError` thrown by any
   * STORE-REACHING VERB is itself a FINDING** (`a127-surface.test.mjs`'s
   * `a127_no_store_reaching_verb_throws_the_class_test_form`). The two forms are DIFFERENT forms of
   * DIFFERENT sites, and this position's is the class test's own, declared at `§2.4` item 9 (g) —
   * beside, and not drawn from, the registration site's `§2.4` item 5.
   *
   * **AND A SUPPLIED `undefined` AT THE `tier` POSITION IS PRESENT HERE TOO** (`parameter-semantics.md
   * §2.6`; `PAR-JS-6`): it is not the absent tier and the store answers `AddressMalformed` for it.
   */
  write(address: Address, tier: Tier, value: unknown, commit?: CommitCarrier): WriteRecord;
  /**
   * Remove the versions the address names, and answer the operation's record.
   *
   * **THE NAME IS `delete` AND IT IS A METHOD NAME, WHICH IS WHY THIS DECLARATION PARSES**: `delete` is a
   * RESERVED WORD, so under the superseded module-level spelling the function had to be declared as
   * `deleteOp` and re-exported (`export { deleteOp as delete }`). **A METHOD NAME IS NOT AN IDENTIFIER
   * BINDING, so the member is declared under the one name the surface publishes** (`A127`).
   *
   * **⟶ AND THE WORKAROUND THAT SENTENCE DESCRIBES IS HISTORICAL AND NO LONGER EXISTS, 2026-10-19: `deleteOp`
   * HAS BEEN DELETED FROM THE CODEBASE ENTIRELY** — the `P-8` merge removed the module-level spelling, so
   * `grep -n "deleteOp" bindings/js/index.mjs` now returns THAT NAME ONLY INSIDE MOVED-POINTER COMMENTS
   * (the `delete` member's own doc block, whose body was `deleteOp`'s) **and no live binding by that name
   * stands at any site** (`P: docs/pending.md · P-8`; `archive/p8-merge/2026-10-18/blocks/deleteOp.md`).
   * **SO `export { deleteOp as delete }` IS NOT A SHAPE THIS PACKAGE ANY LONGER HAS AND MUST NOT BE READ AS
   * ONE — the module namespace is ONE name, `storeCreate` (`11 → 1` ✓), and `delete` is reached as the
   * instance's own method alone** (`§2.9` item 1's `A127` clause). **THE DECLARATION BELOW IS UNCHANGED AND
   * WAS ALWAYS CORRECT: `delete(address, tier?): DeleteRecord`.**
   */
  delete(address: Address, tier?: Tier): DeleteRecord;
  /**
   * Roll the journal back to `opId`, and answer what the rollback restored.
   *
   * **`opId` IS A NON-EMPTY `string` AND NOT A NUMBER** (`PAR-JS-9`'s own unit: *"the `JournalOp.opId`
   * string"*): a number is an OUTSIDE value the store answers `AddressMalformed` for, and the ordinary
   * call `a.rollback(w.op.opId)`, whose id is the string `write` returned, is a correct call.
   */
  rollback(opId: string): RollbackRecord;

  /**
   * **⟶ AND IT THROWS: `1.1.0`'S DECLARATION, ADDED BESIDE THE SIGNATURE RATHER THAN IN IT.** **`rollback` was
   * TOTAL at `1.0.1` — it answered a `RollbackRecord` and could not fail. It is PARTIAL now**: **a reversal the
   * registered constraints do not admit REFUSES**, throwing the one plain form `{status, message, log}` with
   * `status: 'ConstraintPassRefused'`, **and the store is restored to the state it stood at before the reversal**
   * (`D-38`, `D-40`, `D-41`). **A TypeScript signature has no `throws` clause, so this is the honest place to say
   * it**: *the return type describes what a call returns when it returns, and the throw is part of the contract.*
   * **A lawful reversal is unchanged** — same record, same members, no `log`. **Callers on `1.0.1` must handle it.**
   *
   * **⟶ AND A LAWFUL REVERSAL'S INVOCATION OF YOUR REGISTERED LISTENERS IS NOT A MEMBER AND NOT A THROW — THE
   * BODIES RUN BEFORE THE RECORD IS RETURNED** (`strata/decisions.md` · `D-117` item 1, which rules a repair's
   * write's `triggered` listeners delivered at this instant exactly as at a write's commit). **A pair that
   * refuses the state the reversal leaves may carry a REPAIR, that repair lands in the judgement's own commit,
   * and the listeners the repair's write fires are invoked ONCE PER DISTINCT HANDLE with the TRIGGERING ADDRESS
   * as their single argument, AFTER the reversal's save and BEFORE this member returns** (`surface.md §2.4`
   * rule 3; `PAR-JS-12`). **THE RECORD IS UNMOVED** — `{opId, undoneOps, restoredTo}`, no member added and no
   * status minted — **and a judgement that refuses, a pair body that throws, and a reversal that fired nothing
   * all invoke NOTHING.**
   */
  /**
   * Begin watching the addresses the caller names under the caller's own handle.
   *
   * **⟶ THIS BLOCK'S FEATURE SENTENCE READ *"Begin watching an address, and answer the fresh opaque handle
   * it is keyed by"*, AND BOTH HALVES OF IT ARE SUPERSEDED, 2026-10-19** (`DEF-2026-10-02`: no whole-file
   * rewrite — the bytes stand above and are read through this clause; `docs/specs/storeroom-held-listener-
   * identity/contract.md §2.2` items 1, 2 and 10; `listen-verb.md §1` item 1). **THE CALLER SPELLS THE
   * HANDLE AND `listen` ANSWERS `undefined`** — a DECLARED change of the return shape `Handle → undefined`,
   * forced because returning the supplied handle would be a second spelling of the caller's own datum
   * (`contract.md §2.2` item 10) — and **THE ADDRESS POSITION IS A SET**: position `2` is `addresses`, an
   * ARRAY of addresses with the EMPTY ARRAY in the domain. **(The declaration below already carries both:
   * `listen(handle: Handle, addresses: readonly Address[]): void` — `listen-verb.md §2.2` item 1's arity
   * `2`, with no third position.)**
   *
   * **AND IT IS AN ADDRESS SITE THAT DECLARES ITS ARGUMENT POSITION** (`parameter-semantics.md §2.17`'s
   * dated clause; `surface.md §2.5` item 5 (b)'s position half): the address is `1` of `1`, so a CLASS
   * refusal here — a `Proxy` over an array included — carries `a Proxy` AND `first argument` inside the one
   * failure form's message, and NO trap is run (`NG-JS-I`). **⟶ READ WITH THE CLAUSE ABOVE, the class test
   * this sentence describes is the SET POSITION'S: the six outside classes are `listen-verb.md §2.2` item 2's
   * and the declared answer for every one of them is the surface's one thrown form with the store's
   * `AddressMalformed` (`§2.2` item 3; the position figure `1` of `1` above is the PRE-2026-10-18 reading —
   * position `1` is `1` OF TWO, `listen-verb.md §1` item 1's arity `2`).**
   *
   * **A REPEATED CALL AT A HELD ADDRESS MINTS NOTHING AND ANSWERS THE ADDRESS'S EXISTING ENTRY'S HANDLE**
   * (`write-and-read.md §6.5` item 12 (c); `§0.4` clause 2), so the two calls answer ONE opaque value.
   * **⟶ SUPERSEDED, 2026-10-19: `listen(h, S2)` AFTER `listen(h, S1)` IS SET-ASSIGNMENT AND NOT UNION —
   * `S1` IS PURGED WHOLESALE AND `S2` INSTALLED, with no intermediate state observable — AND THE CALL
   * ANSWERS NOTHING** (`contract.md §2.2` items 3 and 10; `listen-verb.md §3` item 1). **THE SURVIVING HALF
   * IS THE MINTING HALF: the handle is the CALLER'S, so nothing mints one.** (`P: docs/pending.md · (R1)`,
   * verbatim: *"`listen(h, S2)` AFTER `listen(h, S1)` IS SET-ASSIGNMENT, NOT UNION"*.)**
   *
   * **⟶ AMENDED 2026-10-24 (`strata/decisions.md` `D-22`, verbatim: *"Listen should return the handle on
   * success, or error message on fail. Discard the noop prefix"*): `listen` ANSWERS THE HANDLE IT WATCHES
   * UNDER ON SUCCESS — the caller's own spelling, returned as THE IDENTITY THE STORE HOLDS FOR THAT ENTRY —
   * and EVERY FAILURE REMAINS THE SURFACE'S ONE THROWN FORM (`{status, message, log}`), because this ruling
   * mints no second failure channel. THE RETURN IS A SUCCESS SIGNAL THAT CARRIES THE IDENTITY AND NOT AN ECHO
   * TO BE SUPPRESSED**: the ground this block states above — *"returning the supplied handle would be a
   * second spelling of the caller's own datum"* — is OVERRULED BY NAME, and the sentence stands as text read
   * THROUGH this clause (`RCA-8(d)` ANNOTATE-BESIDE; `DEF-2026-10-02`: no whole-file rewrite). **What it is
   * FOR, declared because the return has one consumer:** `K-1` ADOPTS the value, which is what
   * `kernel-surface.md` declared all along (*"adopted, never minted by the kernel"*) and what the discarded
   * `constraint@<JSON address>` prefix had replaced. **A caller that ignores the return is unaffected by
   * widening `void → Handle`.**
   */
  listen(handle: Handle, addresses: readonly Address[]): Handle;
  /**
   * Withdraw a watching, and answer `undefined` — a no-op success for every value outside the domain.
   *
   * **AND THE WITHDRAWAL CARRIES THE PACKAGE'S OWN HALF TOO** (`surface.md §2.4` item 7 (b)'s
   * VALIDATE · UNLISTEN · DEREGISTER step list, MERGED INTO THIS ONE MEMBER by `A127`'s receiver ruling;
   * `contract.md §5.5`'s fourth added entry): **the store-side home entry named by this call is withdrawn,
   * and the registry's entry for the identity is REMOVED where the identity no longer stands anywhere** — so
   * the registered function is unreachable afterwards and a re-`listen` at the withdrawn address answers a
   * DIFFERENT handle. **AT `DD-39`'s CONSTRUCTION DUPLICATE — ONE caller-spelled token naming MORE THAN ONE
   * entry at ONE address — ONE entry is withdrawn per call while the address still holds the identity, and
   * the registry's entry STANDS: a later trigger there STILL returns that identity and the function fires
   * for it ONCE, never once per entry** (`contract.md §5.5`'s third added entry; `§2.4` rule 4's *"never the
   * function"*).
   */
  unlisten(handle: Handle): void;
  /**
   * **THE POST-CREATION ADD ROUTE — `addConstraint(pair, constraint) -> constraint identity`**
   * (`surface.md §2.12` item 2 (a) and item 3's ADD row; `parameter-semantics.md §2.25` = `PAR-JS-25`):
   * **the pair's element IS the supplied `constraint` from this call on, whether the pair was HELD or
   * NOT**, and at a pair already held the supplied constraint OVERWRITES the held one under **THE SAME
   * IDENTITY** the pair was already added under, so the call throws nothing for the mere fact that the
   * pair was held.
   *
   * **Every outside form of either position throws ONE `TypeError`, whose `status` member is ABSENT, and
   * nothing is added, enabled, disabled or otherwise changed.**
   *
   * **⟶ AMENDED 2026-10-24 (`D-25`, verbatim: *"Attempting to overwrite a listener with a constraint or vice
   * versa is rejected"*; `D-29`, verbatim: *"Handle becomes the internal ID"*): THE OVERWRITE IS
   * SAME-KIND ONLY.** The sentence above — *"throws nothing for the mere fact that the pair was held"* — is
   * TRUE AND UNAFFECTED and is now read **SCOPED BY KIND**: a repeated handle of the SAME kind at this act is
   * an overwrite (`D-24`), while **a pair whose `id` equals a LIVE LISTENER'S HANDLE is REJECTED** — it does
   * not overwrite the listener and it does not throw nothing. **The rejection is the surface's one thrown
   * form `{status, message, log}` with the store's `AddressMalformed`**, its `message` naming BOTH SIDES, and
   * it is taken **after the two positions' class tests and before the held-pair purge and before any store
   * call**, so **no state moves**. `register`'s own direction of the same rule stands at that member (§its own
   * clause).
   *
   * **⟶ AND THE RULE SENTENCE RE-DERIVES BY ONE WORD, 2026-11-01 (`D-98`; `docs/L1/cross-kind-handle-only.md`
   * §3.4): *"a listener and a constraint do not share one"* READS *"a listener and a constraint do not share one
   * HANDLE"*.** **THE CONDITION, THE STATUS AND THE INSTANT ARE UNMOVED** — a live listener is
   * `off === false` **and** a function **and** `kind !== 'constraint'`, so a reserved `listen` with no
   * `register` is NOT one and a pair may take its handle; and the member is still `AddressMalformed` after the
   * two class tests and before the held-pair branch. **What moves is the sentence, because the OLD SPELLING READ
   * THE ADDRESS and `D-98` declares the address LAWFUL.** The missing word is added from the project's own
   * anchor (`bindings/js/README.md`: *"a listener and a constraint do not share one handle"*), and the
   * refusal's `address` member is `null`: the subject is the identity, and naming one of a listener's N mirror
   * addresses would assert a membership no clause supports.
   *
   * **⟶ AND THIS ACT DELIVERS THE LISTENERS ITS REPAIR'S WRITE FIRES — `D-125` item `1`, `PIN-6` (ii), `PIN-2`,
   * 2026-11-06.** **WHEREVER A REPAIR RUNS, THE LISTENERS ITS WRITE FIRES ARE DELIVERED — `storeCreate`, a boot
   * over an existing `filePath`, `addConstraint`, and a re-arm — after the constraints pass, after the save, in
   * `D-117`'s order, instant for instant, with no delivery on a refusing arm.** **THE SET AT THIS INSTANT IS THE
   * STORE'S OWN `triggered`** — *"the very record `write` answers"* — **delivered ONCE PER DISTINCT HANDLE, with
   * the repair's own op address as the one argument**, and **BEFORE this call answers.** **THE ANSWER'S DECLARED
   * TYPE IS UNMOVED: the identity is still the answer** (`D-125` item 2). **A fired body's throw pre-empts that
   * answer and crosses as rank `21` `ListenerBodyThrew`, the pair stands registered and its save stands**
   * (`PIN-10`; `Q-13`), so the caller's view of a registration gains a third observable — *"the listeners its
   * repairs fired"* (`D-125` item 2 (i)) — and an EMPTY SET is a count of `0` and not silence (`PIN-6` (v)).
   */
  addConstraint(pair: ConstraintPair, constraint: Constraint): ConstraintIdentity;
  /** **THE ENABLE HALF** (`§2.12` item 2 (a) and item 3's `constraintOn` row): `undefined`. **The
   *  `constraint` position is REQUIRED and is a NO-OP on every success** — the caller supplies as a function
   *  the identity it holds at that pair, the entry never substitutes one, and it is the element the entry
   *  carried at that pair that is evaluated at the next write. **Idempotent success where the pair already
   *  stands ENABLED.**
   *
   *  **⟶ AND THE RE-ARM DELIVERS TOO — `D-125` item `1`, 2026-11-06.** The re-registration's `K-1` reaches the
   *  same registration route, so **the listeners its repair's write fires are delivered ONCE PER DISTINCT
   *  HANDLE, after the save and before this call answers its `undefined`**, with the repair's op address as the
   *  one argument (`PIN-6` (ii), (iv); `PIN-2`). **NO DELIVERY ON A REFUSING ARM** — a re-arm whose repair the
   *  `D-107` composition rolled back delivers nothing (`PIN-6` (v)) — and **an empty set is a count of `0`**.
   *  **A fired body's throw pre-empts the answer and crosses as rank `21` `ListenerBodyThrew` while the instance
   *  and every other pair stand** (`PIN-10`; `Q-13`; `Q-15`). */
  constraintOn(pair: ConstraintPair, constraint: Constraint): void;
  /** **THE DISABLE HALF** (`§2.12` item 2 (a) and item 3's `constraintOff` row): `undefined`; the pair's
   *  element is NOT evaluated on a subsequent write, and **a write the disabled constraint would have
   *  refused is ACCEPTED**. The `constraint` position's rule is `constraintOn`'s, clause for clause.
   *  **Idempotent success where the pair already stands DISABLED.** */
  constraintOff(pair: ConstraintPair, constraint: Constraint): void;
  /** Register `listener` under the opaque `handle`, and answer `undefined` (`surface.md §2.4` item 5 (b)).
   *
   *  **⟶ AND IT REFUSES WHERE THE HANDLE EQUALS A CARRIED CONSTRAINT PAIR'S `id`** (`D-25`'s *"vice versa"*;
   *  `D-29`; **⟶ RE-DERIVED 2026-11-01 BY `D-98`'s HANDLE RULE, WHICH IS THE WHOLE OF IT**: *"A constraint and a
   *  listener can share an address, as can multiple constraints/listeners. The restriction is that a listener
   *  and a constraint cannot have the same **handle**."*). **THE CLAUSE THAT STOOD HERE READ *"it refuses where a
   *  constraint's `id` STANDS AT THE ADDRESS"* AND THAT CONDITION IS WITHDRAWN**: an ADDRESS is not a collision
   *  at all — a pair and a listener MAY stand at one address — so what the member tests is the **HANDLE, and
   *  nothing else**: a carried pair whose `id` is that string, **disabled pair included** (`D-98` (iii)'s rule is
   *  unconditional in both directions, and the loss a skipped disabled pair would permit lands at the next
   *  `constraintOn` with no observable at the instant of the loss).
   *
   *  **THE REFUSAL IS THE SURFACE'S OWN THROWN FORM** `{status, message, log}` with the store's
   *  `AddressMalformed` — **not** the `TypeError` this member's conflict arm carried while a reserved
   *  `constraint@` prefix existed to be exempted — taken after the handle's domain and registry tests and
   *  **before the registry write and before the re-install `listen`**, so **no state moves**: no store act, no
   *  mirror row, no registry entry.
   *
   *  **ITS MESSAGE IS TWO PARTS AND BOTH ARE NAMED HERE** (`D-98` item 4; `docs/L1/cross-kind-handle-only.md`
   *  §3.6's `B-5` text): **the generated half is the STORE'S OWN** — the qualified `AddressMalformed` arm, *"'<id>'
   *  is already a handle this instance carries, a listener's handle and a constraint's id are one string and one
   *  string only"*, which **names no address, no segment and no placeholder container** — and **the clause half is
   *  the package's**, naming the pair that keeps the handle and carrying the shared rule sentence *"a listener and
   *  a constraint do not share one handle"*. **The refusal's `address` member is `null`**, and that is now correct
   *  rather than incidental: the subject is a string in the handle namespace and the address is lawful.
   *
   *  **The exemption for kernel-prefixed handles is DELETED, not moved**: under `D-22` the kernel's handle is no
   *  longer a reserved spelling. **⟶ AND THE SENTENCE THAT FOLLOWED IT — *"under `D-25` the kernel registers
   *  nothing, so nothing needs to get past the test"* — IS RE-DERIVED BY `D-99`'s ANSWERED CLAUSE AND NOT ABSORBED:**
   *  the kernel **does** register, and it reaches the store through its **own internal route** rather than through
   *  this member, so **this test is a CALLER's test and the kernel's act never meets it** — which is why there is
   *  still nothing to get past it. */
  register(handle: Handle, listener: Listener): void;
  /** **`removeListener(handle) -> undefined`** — the entry removed WHOLE and its store entries withdrawn; every arm that is not a real removal THROWS (`contract.md §2.7` item 2; `PAR-HL-14`, `PAR-HL-15`). */
  removeListener(handle: Handle): void;
  /** **`removeConstraint(pair) -> undefined`** — the pair, its N address rows, the kernel's registration and the store's home entry all gone; it is the ONE act that deletes an identity (`contract.md §2.7` item 3; `PAR-HL-16`, `PAR-HL-17`). */
  removeConstraint(pair: ConstraintPair): void;
  /**
   * **THE REGISTERED-PAIR READ — `constraints() -> ConstraintPair[]`** (`surface.md §2.4` item 9 (f)'s
   * `constraints` clause of 2026-10-17, items 2–9; `§2.12` item 2-bis; `parameter-semantics.md §2.27` =
   * `PAR-JS-27`**) — **one of the FOURTEEN own members, `10 + 1 + 1 + 2 = 14` ✓, the SECOND of the two
   * remaining singles** (`docs/specs/storeroom-held-listener-identity/contract.md §2.7` item 9 — the
   * member-set clause of 2026-10-19, which moves the figure `12 → 14`). **⟶ AND THE FIGURE THAT STOOD HERE WAS
   * *"THE TWELVE own members, `10 + 1 + 1 = 12`"*, read from `surface.md §2.4` item 9 (f)'s clause of
   * 2026-10-18, `13 → 12`: THAT READING IS SUPERSEDED — the two remove members `removeListener(handle)` and
   * `removeConstraint(pair)` are the `+ 2`** (`P: docs/pending.md · (AA-5)`, verbatim: *"the member set is 14
   * and the `12 → 13` figure is withdrawn by name"*; `DEF-2026-10-02`: no whole-file rewrite). **AND THIS
   * MEMBER'S OWN SIBLING AMONG THE NON-STORE-REACHING MEMBERS IS `register` ALONE FROM THAT DATE
   * (2026-10-18)**: the sentence that read *"beside `register` and `settle`"* is re-spelled at its own bytes,
   * and this is the operative reading — **and it is NOT read as a count of the fourteen-member set's
   * classes, because no clause of this file asserts which members make up that class** (`contract.md §2.7`
   * items 2–5 for the two new members' own clauses; `§2.7` item 9).
   *
   * **THE RECEIVER IS THE STORE, THE CALL TAKES NO ARGUMENT (arity `0`) AND IT THROWS NOTHING**: there is no
   * outside argument for the class test to refuse, and the call makes NO STORE CALL, MINTS NO CODE, APPENDS
   * NO JOURNAL ENTRY AND CHANGES NO NODE — so this member is one of the product's NON-STORE-REACHING members
   * and `§2.4` item 9 (f)'s rule (ii) has no subject at it.
   *
   * **WHAT IS RETURNED, EXACTLY — THE PAIRS AND NOT THE FUNCTIONS:** a **FRESH JS ARRAY on every call**,
   * whose **every element is a FRESH plain object carrying EXACTLY TWO MEMBERS** — `address` (a fresh array of
   * the store's own segments) and `id` (the constraint's own BARE `id`, a `string`) — the same two data the
   * kernel's own registry is keyed by. **The empty array `[]` is the declared value where the instance carries
   * no pair at all** (`PAR-JS-27`'s `domain` cell).
   *
   * **THE FOUR DECLARED EXCLUSIONS, EACH STATED SO A DECLARATION THAT VIOLATED ONE WOULD BE VISIBLE AT ITS OWN
   * BYTES:**
   * 1. **NO CONSTRAINT FUNCTION IS RETURNED** (item 3, four named grounds — the operative one being the
   *    anti-pattern rulings' *do not hand out a value whose later use the contract cannot bound*). The
   *    `Constraint` type below is that function and **NO MEMBER OF THIS RETURN CARRIES ONE**; a disabled pair
   *    makes the hazard sharp, since `constraintOff` parks a stub in the kernel while the caller's function is
   *    kept in the entry.
   * 2. **NO OPAQUE IDENTITY IS EXPOSED** (item 4): `ConstraintIdentity` is NOT reachable through this return —
   *    `PAR-JS-25`'s opacity would break the moment a consumer read one out of the array. **The pair is the
   *    caller's own datum; the identity is this unit's opaque handle for it, and the two are NOT the same
   *    datum.**
   * 3. **NO ORDER IS PROMISED** (item 6): the returned array's order is **UNDECLARED** and a consumer compares
   *    the pairs **as a SET and never as a sequence** (`DD-22`; `§2.7` item 3). **Nothing in this declaration
   *    may be read as a registration order, an address order or a `seq`-like ordinal.**
   *    **⟶ AND THIS EXCLUSION IS RETIRED, 2026-10-26 (`strata/decisions.md` `D-39`, whose ruling is VERBATIM
   *    *"add deterministic ordering"*; its own record reads: *"`constraints()` must emit in a DECLARED,
   *    deterministic order — registration sequence … The declaration currently says "no order" among its four
   *    exclusions; that exclusion is superseded"*):** **`constraints()` EMITS IN REGISTRATION SEQUENCE — THE
   *    ORDER THE PAIRS WERE REGISTERED — DETERMINISTICALLY AND STABLY ACROSS EVERY CALL AND EVERY INTERVENING
   *    ACT; THE ORDER IS PART OF WHAT THE METHOD PROMISES.** **The bytes above stand as the reading this
   *    exclusion was filed at and are read THROUGH this clause (`RCA-8(g)` ANNOTATE-BESIDE; `DEF-2026-10-02`:
   *    no whole-file rewrite): a consumer MAY now compare the returned array element by element, and the
   *    registration order it reads is the order its own `addConstraint` calls and its `cfg.constraints`
   *    elements stood in.** **NO OTHER EXCLUSION MOVES — items 1, 2 and 4 stand WHOLE — and the member still
   *    answers a FRESH array of FRESH two-member objects on every call.**
   * 4. **A DISABLED PAIR DOES APPEAR** (item 5): `constraintOff` is a TOGGLE and NOT A REMOVAL, so a pair it
   *    disabled is STILL REGISTERED and still enumerated — **and therefore there is NO `enabled` member on an
   *    element and NO way to read a pair's state off this return**; the state is read at the toggles' own
   *    clauses. **No removal route exists**, so an absence here means nothing was ever registered.
   *
   * **THE COVERAGE, BOTH POPULATION ROUTES ON ONE FOOTING** (item 7): a pair the batch registered at
   * `storeCreate` (`cfg.constraints`) and a pair `addConstraint` registered appear alike, because *"the entry
   * carries a pair if and only if a function stands registered at that pair in the kernel's own pair-keyed
   * registry"*. **The two declared exclusions are therefore structural**: a well-formed `cfg.constraints`
   * element that carried no function is **not** a carried pair and does not appear, and a REFUSED
   * registration — at the batch loop or at `addConstraint` — leaves the entry exactly as it stood and does not
   * appear. **An overwrite changes no membership**: a second `addConstraint` at a held pair replaces the
   * function at the SAME pair and returns the SAME identity, so the pair is carried ONCE before and after.
   * **⟶ AMENDED 2026-10-24 (`D-26` item 4; `D-27` item 1): THE BATCH HALF OF THAT EXCLUSION HAS NO PRODUCER
   * AND IS READ THROUGH THIS CLAUSE.** A `cfg.constraints` element **must** carry its function, and the batch
   * **arms** it (`D-27`: *"Functions are armed"*), so *"a well-formed `cfg.constraints` element that carried no
   * function"* is an element the construction now REFUSES under `ConstraintListInvalid` **before any
   * filesystem act** — and the exclusion above stands for **the add route's refused registration alone**, and
   * for a pair whose function was never supplied by any route.
   *
   * **IT ADDS NO POPULATION ROUTE** (`§2.12` item 2-bis): the two routes stand at TWO, and a read closes none
   * and opens none. **It is NOT a `pending()` reader, NOT an `attempts()` enumerator and NOT a live view of a
   * running commit**; it announces no identity, no function and no order.
   *
   * **AND IT MOVES NO OTHER FIGURE**: the module namespace keeps its ONE name `storeCreate` (`§2.9` item 1's
   * `A127` clause, `11 → 1` ✓), the kernel's extent stays FIVE with no `K-6` proposed (`§2.4` item 9 (f),
   * item 8 — the pairs are read from the entry's OWN registry, which is keyed exactly as the kernel's is), the
   * store's closed `17`-member set is not reached, the kernel's `KC` set stands closed at `8` (**⟶ MOVED `8 → 9`
   * on 2026-10-28 by `D-53`'s third ruling — *"Open the token set"* — the appended member being the SAVE ARM's
   * `KC-9`; see `LogEntry`'s clause above), and the register keeps its `8` rows.
   *
   * **It is NOT a named export of this entry** (`package.md §1.3` item 3): it is reached through
   * `storeCreate`'s own product alone.
   */
  constraints(): ConstraintPair[];
}

/**
 * Construct a store at `cfg` and answer its instance.
 *
 * **AN ADDON THAT IS ABSENT, THAT FAILS TO LOAD, OR WHOSE OWN `version` DOES NOT MATCH THIS PACKAGE'S
 * VERSION IS A DECLARED REFUSAL AND NEVER A SILENT FALLBACK** (`docs/specs/storeroom-publish/
 * resolution.md §2`, `§5`): **no instance is returned, no JavaScript store is substituted, and the
 * thrown value is the one `StoreRefusal`.** The load path resolves the scoped platform package for this
 * runtime first, this checkout's own module-relative addon second, and answers the declared absent form
 * when neither yields a loadable artefact.
 */
/**
 * **⟦ THE FACTORY'S POSITION IS THE DECLARATION'S SECOND REALM-CONDITIONAL BYTE, ADDED 2026-11-20 — `D-203`, WHOSE
 * OWN THREE ROWS THIS REGION EXISTS FOR.** *"the arm's runtime takes TWO positions"*
 * (`bindings/js/platforms/wasm/index.mjs`'s own docblock: *"`storeCreate(bindings, cfg)` takes the initialised module
 * at its FIRST position"*) · *"the guide teaches TWO"* (`docs/guides/package-use.md` §13.1: *"THE FACTORY TAKES TWO
 * POSITIONS — `storeCreate(bindings, cfg)` — and the first is the module"*) · *"the arm's SHIPPED declaration takes
 * ONE"* — which is what this region removes: the arm's emission was the Node arm's signature byte for byte, so **a
 * TypeScript consumer of `@auspicion/provident-storeroom-js-wasm` could not spell the construction its runtime and its
 * guide require** (`D-203` item 3: *"`storeCreate(bindings, cfg)` fails the declared signature; `storeCreate(cfg)`
 * compiles and cannot carry the injected module"*).
 *
 * **THE TWO COMMENT LINES THAT BRACKET THE DECLARATION BELOW — both at this file's marker depth of two spaces, and
 * neither carrying a member's name-and-colon or name-and-paren shape — DELIMIT THE SECOND REGION
 * `scripts/emit-declarations.mjs` READS**, exactly as the `filePath` markers above delimit the first (`D-155` item 2;
 * `docs/L3/wasm-realm/design.md` §6). **The form is the reason the region can stand here at all**: no member read a
 * battery file performs on an interface block matches a line whose first two characters after the indentation are
 * `//`, and the one read this file's module level is subject to — the count of lines beginning `export function` —
 * is a count of lines that begin at column zero, which a marker at two spaces is not. **So this region moves no member
 * census, no status count, no export count and no rank.**
 *
 * **WHAT THE WASM ARM'S EMISSION PUTS INSIDE IT IS ONE LINE, AND ITS FIRST TYPE IS `unknown` BECAUSE THAT IS THE
 * HONEST TYPE OF A HOST-SUPPLIED MODULE**: `export function storeCreate(bindings: unknown, cfg: StoreConfig):
 * StoreInstance;`. **A NAMED TYPE IN THAT POSITION WOULD BE THIS PACKAGE CLAIMING THE HOST'S SHAPE** — the module is
 * the host's, the package instantiates nothing (`D-155` item 3), and the runtime validates what arrives
 * (`bindings/js/src/entry/addon-slot.mjs`'s `installAddon`, which refuses `null`, `undefined`, a primitive, a function
 * and an object carrying no callable `storeCreate`) — **so the declaration admits every value and the runtime is what
 * says which values are a module.**
 *
 * **AND THE NODE ARM'S SIGNATURE DOES NOT MOVE**, byte for byte: the region's Node body is the line below, the
 * emission of the Node arm is this file's own bytes with the region unchanged, and the script asserts that identity
 * before it writes either file. **A reader who opened this declaration to find the ONE name and the ONE position the
 * Node arm has still finds them, one marker pair down.**
 */
  // ⟦realm:factory:begin⟧
export function storeCreate(cfg: StoreConfig): StoreInstance;
  // ⟦realm:factory:end⟧

/**
 * **THE BINDINGS STEP IS THE DECLARATION'S THIRD REALM-CONDITIONAL BYTE — ADDED 2026-11-29, `D-206` / FR-1 / 2.1.0.**
 * **The WebAssembly arm's entry exposes `initSync(input)` so a host reaches the bindings through the package name and
 * not through `node_modules/.../storeroom_js_binding.js`** (`FR-1`; the downstream handoff of 2026-11-29). The Node arm
 * has no such export: its construction resolves the addon itself, so there is no host-supplied module to initialize and
 * no bindings value for a caller to hold. **THE TWO COMMENT LINES THAT BRACKET THE BODY BELOW ARE THE REGION MARKERS
 * `scripts/emit-declarations.mjs` READS** — at this file's two-space marker depth, like the `filePath` and `factory`
 * regions — and **the WASM arm's emission replaces the Node comment with `export function initSync(input: unknown):
 * unknown;` while the Node arm keeps the comment and every other byte.** **The return is `unknown` on purpose**: the
 * package knows it answers **a plain data object of the glue namespace's exports** (`D-207` / AN-47 / 2.1.1 — the
 * own-data copy a bundled host can pass back unchanged), but the shape of that object is the glue's and not this
 * declaration's, and the runtime is what validates the first position `storeCreate` then reads (`D-203` item 2's own
 * reading of a host-supplied module).
 */
  // ⟦realm:bindings:begin⟧
// THE NODE ARM HAS NO BINDINGS STEP: the WebAssembly arm's declaration replaces this line with `initSync`.
  // ⟦realm:bindings:end⟧

/**
 * **THE POST-CREATION CONSTRAINT PAIR — `parameter-semantics.md §2.24` (`PAR-JS-24`)**: the key the three
 * constraint methods name — **an `address` inside `§1.5`'s segment array, and an `id` that is a NON-EMPTY
 * `string`** — **and NOT the whole of a batch element**, which is this pair PLUS its constraint function.
 * **Every outside form of the pair throws the three methods' one `TypeError`**, and **a well-formed pair
 * the entry does not carry is outside the two toggles' domain**: it is NOT a third population route.
 *
 * **⟶ AND THIS SHAPE IS ALSO THE ELEMENT OF THE FOURTH MEMBER'S RETURN, ADDED 2026-10-17**
 * (`surface.md §2.4` item 9 (f)'s `constraints` clause; `parameter-semantics.md §2.27` = `PAR-JS-27`,
 * `return-field`): `a.constraints()`'s every element carries **exactly these TWO members and no third** —
 * the `address` a pair was registered under and its bare `id` — **and NEITHER the constraint function nor the
 * opaque identity** (`PAR-JS-25`'s opacity, unmoved). **THE TWO ROLES ARE ONE SHAPE AND NOT TWO**: this is the
 * caller's own datum entering at `addConstraint` (and at `cfg.constraints`' elements, which are this pair
 * PLUS a `constraint`) and coming back out at the read. **`Row 27`'s `alt` cell refuses an `enabled` member on
 * the element**, so no third member is declared here and this interface is left exactly as it stood.
 */
export interface ConstraintPair {
  /**
   * **THE ADDRESS MEMBER'S TYPE MOVES.** At the CREATION act it is a single address (`constraint-identity.md
   * §6`'s pair table: *"and, at the REGISTRATION act, a single address"*); on the READ and at the REMOVAL it
   * is the pair's own SET (`P: docs/pending.md · P-7`'s answer clause: *"1. (one id, N addresses)"*;
   * `contract.md §2.6` item 5; `PAR-HL-13`).
   *
   * **⟶ AND THE CREATION-ACT HALF IS CORRECTED, 2026-10-26 (`strata/decisions.md` `D-38`, verbatim: *"Accept a
   * one-to-many handler/constraint addressing at package surface"*, whose ruling reads *"one id at N addresses
   * is LAWFUL, at every act"*).** **THE CREATION ACT TAKES AN ADDRESS OR A SET OF ADDRESSES (`Address |
   * readonly Address[]` — the type this member already carries), and the single-address reading above is the
   * SUPERSEDED one, read THROUGH this clause (`RCA-8(g)` ANNOTATE-BESIDE; `DEF-2026-10-02`: no whole-file
   * rewrite).** **THE RUNTIME ALREADY ACCEPTS THE PAIR AND UNIONS ITS ADDRESSES**: one call at
   * `{ address: [['a'], ['b']], id: 'c1' }` registers ONE pair at BOTH addresses, and this member's own read
   * answers that one pair carrying both members.
   */
  readonly address: Address | readonly Address[];
  /**
   * **THE PAIR'S `id` — WHICH IS ITS HANDLE, ONE `id` NAMING ONE PAIR, ONE IDENTITY AND ONE HANDLE**
   * (`D-23`/`D-24`, and `D-29`'s *"Handle becomes the internal ID"*, verbatim). **⟶ AND THE SENTENCE THE PAIR
   * HAS CARRIED SINCE 2026-10-17 — *"two pairs at two addresses are TWO pairs"* — IS READ THROUGH THIS
   * CLAUSE: the pair-local reuse of one `id` at two addresses is NO LONGER LAWFUL**, because a handle is
   * INSTANCE-SCOPED and a repeated handle is REJECTED in one supplied list (`cfg.constraints`, `D-27`) and an
   * OVERWRITE at the add route (`D-24`). **THE SHAPE IS UNCHANGED — NO FIELD IS ADDED** (`D-24` item 1).
   *
   * **⟶ AND THE "NO LONGER LAWFUL" HALF OF THAT SENTENCE IS SUPERSEDED, 2026-10-26 (`strata/decisions.md`
   * `D-38`: *"one id at N addresses is LAWFUL, at every act"*; `D-38`'s own record names the superseded reading
   * at its own bytes — *"`index.d.ts` currently says 'the pair-local reuse of one `id` at two addresses is NO
   * LONGER LAWFUL'"* — and rules that *"the declaration moves; no behaviour changes"*).** **WHAT A TYPED
   * CONSUMER NEEDS, IN ONE RULE: ONE `id` NAMES ONE PAIR, A SECOND ADDRESS JOINS IT, AND THE `constraint`
   * IS THE MEMBER AN ADD OVERWRITES.** **So `addConstraint({ address: [['a'], ['b']], id: 'c1' }, f)` answers ONE
   * pair standing at BOTH addresses under ONE identity; a later add at that same `id` naming a further address
   * EXTENDS that one pair's address set (the runtime unions the sets, `D-38`'s two-call arm) and REPLACES `f` —
   * the `id` never becomes a second pair, and the `constraint` is the only member an add overwrites.** **THE
   * TWO RULES THIS DOES NOT MOVE ARE DIFFERENT RULES FOR DIFFERENT ACTS AND BOTH STAND: within ONE supplied
   * batch list a repeated `id` is REJECTED (`cfg.constraints`, `D-27`), and a pair whose `id` equals a LIVE
   * listener's handle is REJECTED in both directions (`D-25`).** **AND THE SHAPE IS STILL UNCHANGED — NO FIELD
   * IS ADDED** (`D-24` item 1).
   */
  readonly id: string;
}

/**
 * **THE CONSTRAINT FUNCTION — `parameter-semantics.md §2.22` (`PAR-JS-22`)**: a JS function, supplied by THE
 * CALLER at whichever of the three methods it takes — **the ADD route's own argument** or the batch
 * element's own — **invoked by the KERNEL with ONE argument, the attempt's own context** (`PAR-C-16`: *"the
 * attempt context — the constraint's ONE argument"*), and read for its answer (`kernel-surface.md §2.3`
 * item 1: `true` is the only pass value). **Every non-function is outside the position AT EVERY ONE OF THE
 * THREE METHODS**, and a non-function at the toggle's position is refused on the ARGUMENT's ground and
 * never on the pair's.
 *
 * **⟶ AND THE TWO RETURNS THIS POSITION ADMITS ARE DECLARED HERE, ADDED 2026-10-30 — WHAT YOUR
 * CONSTRAINT MAY RETURN, AND WHAT ITS REPAIR MAY RETURN.** **EVERY SENTENCE OF THIS CLAUSE — THE ONE THIS MARK
 * OPENS, ADDED 2026-10-30 — HOLDS AT THE WRITE'S OWN EVALUATION, THE INSTANT THE KERNEL EVALUATES THE VALUE
 * YOUR FUNCTION RETURNED, AND AT THAT INSTANT ONLY, EXCEPT WHERE A SENTENCE NAMES ITS OWN INSTANT IN ITS OWN
 * WORDS.** **AND A SENTENCE STANDING ABOVE THIS CLAUSE IS OUTSIDE THIS FRAME AND IS READ AT ITS OWN INSTANTS
 * BY ITS OWN WORDS — this clause moves none of it.** The clause above prints the answer's PASS value;
 * this one declares the rest of the closed set IN ITS OWN WORDS, so a reader holding this package reads the
 * rule and needs no second document for it.
 *
 * **THE OUTCOME IS A CLOSED THREE-ARM SET, READ IN THIS ORDER: `true` — THE ONLY PASS VALUE;
 * `{ message, repair }` — A REPAIRABLE VIOLATION; `{ message }` — AN UNREPAIRABLE VIOLATION, ITS `message`
 * THE REFUSAL'S OWN SENTENCE. A VALUE OUTSIDE THE THREE IS READ AS THE `{ message }` ARM AND NEVER AS A
 * FOURTH ARM OF ITS OWN**, so a return you invent beyond them declares an outcome this kernel does not
 * distinguish.
 *
 * **AND `message` IS REQUIRED ON THE REPAIR ARM AND IS READ FIRST**: the gate is the `message` member,
 * read before any `repair` is looked for, and a `repair` is looked for only inside that branch — **so a
 * return carrying only `repair` is the arm outside the three and ITS REPAIR IS NEVER SEEN**, and **AT THE
 * WRITE'S OWN EVALUATION a `message` that is not a NON-EMPTY STRING keeps the repair readable while the
 * refusal answers the kernel's own unrecognized sentence** (the closed set, its order and this read stand at
 * `bindings/js/src/entry/kernel-attempt.mjs:686-699`).
 * **⟶ RE-ANCHORED, 2026-11-01, `RCA-8(g)`: THE CITATION ABOVE NO LONGER RESOLVES TO ITS SUBJECTS AND IS READ
 * THROUGH THIS MARK.** **`bindings/js/src/entry/kernel-attempt.mjs:686-699` stands today as the body-throw arm's
 * terminal entry and its mark — `:687`-`:698` — and the two subjects this sentence cites it FOR stand at
 * `:705`-`:727` (the closed three-arm read) and `:718`-`:724` (the own-member read of `message` and `repair`).**
 * **The citation's bytes stand and are unmoved; its RANGE is the reading of the date it was written at, and
 * `D-90` · `D-91` · `D-94` are the landings that moved it** (`docs/L1/repair-outcome-types.md` §7.2 row `1`).
 *
 * **THE ATTACH: the `repair` your function returns IS A FUNCTION TAKING ONE ARGUMENT — ITS OWN RECORD,
 * WHICH IS NOT YOUR CONSTRAINT'S AND IS NOT INTERCHANGEABLE WITH IT.** **The two records stand apart at
 * THREE PLACES: by COUNT, SIX against FIVE; by `id`, which the repair's record carries where the
 * constraint's carries `attempt`; and by `pending`, which rides the repair's record ALONE**
 * (`bindings/js/src/entry/kernel-attempt.mjs:607-613`, `:756-782`; the kernel's own words at
 * `bindings/js/src/entry/kernel-registration.mjs:373-374`). **No member census of either record is
 * printed here.**
 * **⟶ RE-ANCHORED, 2026-11-01, `RCA-8(g)`: THE CITATION ABOVE — `bindings/js/src/entry/kernel-attempt.mjs:607-613`,
 * cited for the CONSTRAINT's record — stands today on the pair-application guard's clause (`:631`), and the
 * constraint's record build stands at `:635`-`:641`.** **The citation's bytes stand and are read through this
 * mark** (§7.2 row `5`).
 * **⟶ RE-ANCHORED, 2026-11-01, `RCA-8(g)`: THE CITATION ABOVE — `bindings/js/src/entry/kernel-attempt.mjs:756-782`,
 * cited for the REPAIR's record — stands today on the repeat arms' returns, and the repair's record build stands
 * at `:784`-`:810`.** **The citation's bytes stand and are read through this mark** (§7.2 row `6`).
 * **⟶ RE-ANCHORED, 2026-11-01, `RCA-8(g)`: THE CITATION ABOVE —
 * `bindings/js/src/entry/kernel-registration.mjs:373-374`, cited as *"the kernel's own words"* on the two records
 * — stands today on the `{message}` sentence of the registration instant's outcome read, and the kernel's own
 * statement of the two records stands at `:420`-`:424`.** **The citation's bytes stand and are read through this
 * mark** (§7.2 row `4`).
 *
 * **AT THE WRITE'S OWN EVALUATION — AT THAT INSTANT AND NO OTHER — THE KERNEL READS `message` AND
 * `repair` AS OWN MEMBERS OF THE OBJECT YOUR FUNCTION RETURNED: a pair carried on a prototype is NOT SEEN
 * there, and such a return answers the kernel's unrecognized sentence instead**
 * (`bindings/js/src/entry/kernel-attempt.mjs:690-696`). **THIS IS THE ONLY SENTENCE IN THIS FILE THAT
 * STATES THAT RULE, AND IT IS THE LANDING INSTANT'S**: the registration act reads the same
 * closed outcome at `bindings/js/src/entry/kernel-registration.mjs:330-332`, where an inherited `repair`
 * IS seen and invoked — **ONE RETURNED SHAPE ANSWERING TWO DIFFERENT THINGS AT THE TWO INSTANTS, a repair
 * at registration and no repair at a write — and that divergence is OWED to a code-bearing unit and is
 * CONTRADICTED BY NO SENTENCE HERE** (`strata/decisions.md` · `D-35`, whose parameter-access rule the
 * registration read does not yet hold).
 * **⟶ RE-ANCHORED, 2026-11-01, `RCA-8(g)`: THE CITATION ABOVE — `bindings/js/src/entry/kernel-attempt.mjs:690-696`
 * — stands today INSIDE the same body-throw arm's mark clause (`:691`-`:698`), and the rule it is cited for — the
 * own-member read of `message` and `repair` — stands at `:718`-`:724`.** **The citation's bytes stand and are read
 * through this mark** (§7.2 row `2`).
 * **⟶ RE-ANCHORED, 2026-11-01, `RCA-8(g)`: THE CITATION ABOVE —
 * `bindings/js/src/entry/kernel-registration.mjs:330-332` — stands today on the skip-is-not-a-refusal clause, and
 * the registration instant's outcome read — the one that reads the same closed outcome through the prototype
 * chain — stands at `:377`-`:380`.** **The citation's bytes stand and are read through this mark** (§7.2 row `3`).
 *
 * **THE REPAIR'S OWN RETURN IS A CLOSED TWO-ARM SET: `{ ok: true, op }` — the repairable arm, `op`
 * REQUIRED and BEING THE OPERATION RECORD THE STORE'S OWN VERB RETURNED (`WriteRecord.op`, or
 * `DeleteRecord.op` where that member is non-`null` — a `delete` that removed nothing answers `null` and
 * credits nothing) — and `{ ok: false, message }` — the failed arm. WHERE `ok` IS FALSE THE RETURNED
 * OBJECT'S MEMBERS ARE `ok` AND `message`, AND `op` IS ABSENT AND NEVER `null`, BECAUSE AN `op` THERE IS
 * READ BY NOTHING. **AT THE WRITE'S OWN EVALUATION A RETURN CARRYING ANY OTHER IDENTITY FAILS `KC-4`**
 * (`KC-4`'s token and the repair-body path print at `docs/specs/storeroom-constraints/contract.md:552`,
 * and the two arms print at `:558`). **That one sentence covers every outside form of that return, and
 * this file enumerates none of them.**
 *
 * **AND THE OP MUST BE ONE THE ATTEMPT CAN BE SHOWN TO HAVE LANDED: that ground is the kernel's own credit
 * check, and it is POINTED AT here and never re-spelled** —
 * `bindings/js/src/entry/kernel-foundations.mjs:1105-1131` — **and NO ORDINAL GROUND IS CLAIMED AT THE
 * REGISTRATION INSTANT, whose credit check runs with no invoked-for op**
 * (`bindings/js/src/entry/kernel-registration.mjs:510-517`).
 * **⟶ RE-ANCHORED, 2026-11-01, `RCA-8(g)`: THE CITATION ABOVE — `bindings/js/src/entry/kernel-registration.mjs:510-517`
 * — stands today on the synthetic attempt's nine-member docblock, and the credit call this sentence is about — the
 * one that runs with NO invoked-for op — stands at `:615`-`:616`.** **The citation's bytes stand and are read
 * through this mark** (`docs/L1/repair-outcome-types.md` §7.2 row `7`).
 *
 * **AND THE COMMIT YOUR REPAIR IS PART OF RIDES THAT ONE ARGUMENT: supply it at `write`'s DECLARED FOURTH
 * POSITION and the write your repair makes JOINS the commit it is part of**
 * (`bindings/js/index.d.ts:862`) — **the record the repair is handed carries that commit at its `pending`
 * member, the `CommitRecord.pending` this file declares at `bindings/js/index.d.ts:772`, POINTED AT here
 * and re-declared nowhere.** **That position's own class test is not restated.**
 * **⟶ RE-ANCHORED, 2026-11-01, `RCA-8(g)`: THE CITATION ABOVE PRINTS THIS FILE'S `:772`, WHICH WAS THE LINE AT THE
 * DATE IT WAS WRITTEN AND IS NOW MOVED TWICE OVER.** **At this date's bytes the `CommitRecord` docblock's `op`
 * sentence — the line `:772` stood on — stands at `:793`, and the `pending` member that sentence names is declared
 * at `:814` (`readonly pending: readonly TriggerPair[]`).** **THE TWO MOVES ARE DISTINCT AND NEITHER REWRITES THE
 * CITATION: the first is that block's own growth, which is why the figure was stale before this pass; the second is
 * THIS DATE'S MARKS — the head's and this record's block's — which stand above both lines.** **The citation's bytes
 * stand and are read through this mark; the typing pass's six names sit BELOW this block and moved no line above it
 * (`1,308 → 1,466` is that pass's own count), and the eight marks of this date are the only bytes this docs pass
 * adds inside the block** (§7.2 row `8`).
 * **AND THE SAME PARAGRAPH'S OTHER SELF-CITATION — `bindings/js/index.d.ts:862`, which is NOT one of §7.2's eight
 * rows and is therefore not one of this date's subjects — is moved by these marks nevertheless: the admitted forms
 * and the class test of that position stand at `:883`, and the position's own signature — with `commit?` typed as
 * `CommitCarrier` — at `:904`.**
 *
 * **AND NOTHING HERE MINTS A TYPE, A SYMBOL, AN ALIAS, A SEAM, A RECORD MEMBER OR AN EXPORT**: this clause
 * DOCUMENTS the pair your function returns and a two-arm result the kernel already reads, and DECLARES
 * nothing — `Constraint` below is unmoved, one `unknown` in and one `unknown` out. **Nor does it name an
 * archived part as the place its rule is to be read: the rule IS the sentences above, and every point they
 * cite is a live print of the kept contract or a live source range on this branch.**
 *
 * **⟶ RE-DERIVED BY NAME, 2026-11-01: THE SENTENCE ABOVE NO LONGER GOVERNS, AND IT IS NOT DELETED — IT IS READ THROUGH THIS
 * CLAUSE AS THE READING OF ITS OWN DATE.** The architect has approved minting the types that sentence declined, so what stands
 * now is: **FIVE NAMES ARE DECLARED BELOW THIS LINE — `AttemptContext` · `RepairContext` · `RegistrationRepairContext` ·
 * `ConstraintOutcome` · `RepairOutcome` — and `Constraint` below is TYPED rather than unmoved.** **EVERY MEMBER THEY CARRY IS ONE
 * THE KERNEL ALREADY BUILDS, AND NOTHING IS MINTED BUT THE NAMES**: no member, no symbol, no seam, no export, no route and no
 * arity moves, the module namespace keeps its ONE value name, and the closed sets these names carry are the ones this clause
 * already declares. **AND THE CENSUS SENTENCE ABOVE — *"No member census of either record is printed here"* — IS TRUE OF THIS
 * CLAUSE AND IS READ THROUGH THIS ONE: the census is DECLARED at the aliases below, in the only place a consumer's compiler can
 * hold it, and this clause still prints none.** **NO BEHAVIOUR BYTE MOVES: the aliases are erased at run time and the kernel
 * reads the same values it read on 2026-10-30.**
 */
export type Constraint = (context: AttemptContext) => ConstraintOutcome;

/**
 * **THE CONSTRAINT IDENTITY — `parameter-semantics.md §2.25` (`PAR-JS-25`)**: ONE OPAQUE VALUE THE PACKAGE
 * OWNS, minted once per pair, **equal to itself on a second `addConstraint` at the SAME pair** (the
 * overwrite arm) **and distinguishable from every other pair's**. **No spelling for it is declared, no
 * accessor reaches a member of it, and a consumer compares identities and never contents.**
 */
export type ConstraintIdentity = object;

/**
 * **THE ATTEMPT'S OWN CONTEXT — THE ONE ARGUMENT A CONSTRAINT BODY IS INVOKED WITH** (`PAR-C-16`; the record this
 * file's `Constraint` docblock calls *"the attempt's own context"*), declared at
 * `docs/L1/repair-outcome-types.md` §1.1 of 2026-11-01. **THE NAME IS THE TREE'S OWN**: the kernel calls this
 * record `AttemptContext` (`bindings/js/src/entry/kernel-registration.mjs:421`, `:428`;
 * `kernel-attempt.mjs:483`) and so does this file at `:450`.
 *
 * **FIVE MEMBERS AND NO SIXTH: `address` · `attempt` · `op` · `tier` · `value`, and no other.** **THIS RECORD GAINS
 * NOTHING AT ANY INSTANT** — no `id`, no `pending` and no `write` (`strata/decisions.md` · `D-92` (1)) — **and its
 * census is printed HERE, because this is the only place a consumer's compiler can hold it** (the `Constraint`
 * docblock above prints none, and says so).
 *
 * **ONE MEMBER SET ACROSS THE THREE SITES THAT BUILD IT, AND THE SITE — NOT THE INSTANT — DECIDES THE VALUE.**
 * Built at the write's own evaluation (`kernel-attempt.mjs:635`-`:641`), at a registration's FIRST ask
 * (`kernel-registration.mjs:392`-`:403`) and at a registration's RE-RUN (`:728`-`:734`); only three members' VALUES
 * move, and the nullable arms are the FIRST ask's — `attempt`, `op` and `tier` are the LANDING's at the other two.
 * **SO A CONSUMER NARROWS `op` BEFORE READING IT**: at a landing and at a re-run `op` is never `null`, and that
 * narrowing is the declared price of one member set, printed rather than discovered (§1.1; §2's alternative `D`).
 */
export interface AttemptContext {
  readonly address: Address;
  readonly attempt: AttemptRef | null;
  readonly op: JournalOp | null;
  readonly tier: Tier | null;
  readonly value: unknown;
}

/**
 * **THE REPAIR'S OWN RECORD — THE SIX-MEMBER `RepairContext`, THE ONE ARGUMENT THE KERNEL INVOKES A REPAIR WITH**,
 * built at the write's own evaluation (`bindings/js/src/entry/kernel-attempt.mjs:784`-`:810`) and declared at
 * `docs/L1/repair-outcome-types.md` §1.2 of 2026-11-01. **THE NAME IS THE KERNEL'S OWN** — *"the six-member
 * `RepairContext`"* (`kernel-registration.mjs:416`, `:421`) — and this alias IS that shape.
 *
 * **SIX MEMBERS: `address` · `id` · `op` · `tier` · `value` · `pending`. THE TWO RECORDS STAND APART AT THREE
 * PLACES** (the `Constraint` docblock above; `docs/guides/package-use.md §7.6`): **by COUNT, SIX against
 * `AttemptContext`'s FIVE; by `id`, which this record carries where the constraint's carries `attempt`; and by
 * `pending`, which rides this record ALONE.**
 *
 * **`op`'s `| null` ARM IS THE REGISTRATION'S, DECLARED ONCE BECAUSE THE SHAPE IS ONE SHAPE**: at this instant `op`
 * is the op the evaluation carried and is never `null`. **`pending` IS A FRESH LIST AND NEVER THE RECORD'S OWN
 * MEMBER** (`kernel-attempt.mjs:806`-`:809`); **`id`'s NON-EMPTINESS IS `PAR-JS-24`'s PROSE RULE and no type carries
 * it** (the same class of limit as `Handle`); **and the commit a repair is inside rides that `pending`, so the write
 * a repair makes JOINS the commit it is part of** — supplied at `write`'s DECLARED FOURTH POSITION (`D-46`).
 */
export interface RepairContext {
  readonly address: Address;
  readonly id: string;
  readonly op: JournalOp | null;
  readonly tier: Tier | null;
  readonly value: unknown;
  readonly pending: readonly TriggerPair[];
}

/**
 * **THE REPAIR'S RECORD AT A REGISTRATION INSTANT — THE SAME SIX AND THE ROUTE THE REGISTRATION ADDS: SEVEN.**
 * Built at `bindings/js/src/entry/kernel-registration.mjs:447`-`:460`, with the route at `:492`-`:503`, and declared
 * at `docs/L1/repair-outcome-types.md` §1.3 of 2026-11-01. **`extends` puts each of the six members at ONE home, so no
 * member of the shared shape can drift between the two instants.**
 *
 * **`write` IS EXACTLY THE STORE'S FIRST THREE POSITIONS — `(address, tier, value) => WriteRecord` — AND THE COMMIT
 * IS NOT A POSITION OF IT**: the write joins the registration's own commit (`D-91` (2)), and a supplied fourth is
 * REFUSED BEFORE ANY STORE ACT (`kernel-registration.mjs:492`-`:503`). **So the instance's
 * `write(address, tier, value, commit?)` and this route's three positions are TWO positions and never one spelling.**
 *
 * **THE CONSTRAINT'S RECORD GAINS NOTHING AT ANY INSTANT** (`D-92` (1)): `AttemptContext` carries neither `write` nor
 * `pending`, and **the seventh member's PRESENCE is the discriminator the kernel itself uses, so `'write' in rc` is
 * the narrowing a repair has**. **AND A BODY ANNOTATED WITH THIS SEVEN-MEMBER ALIAS IS REFUSED** — the position's
 * parameter is `RepairContext | RegistrationRepairContext` — **so the lawful spellings are `RepairContext`, that
 * union narrowed with `'write' in`, or no annotation at all.**
 */
export interface RegistrationRepairContext extends RepairContext {
  readonly write: (address: Address, tier: Tier, value: unknown) => WriteRecord;
}

/**
 * **WHAT A CONSTRAINT BODY ANSWERS — THE CLOSED THREE-ARM SET**, read in this order at the write's own evaluation
 * (`bindings/js/src/entry/kernel-attempt.mjs:705`-`:727`) and declared at `docs/L1/repair-outcome-types.md` §1.4 of
 * 2026-11-01: **`true` — THE ONLY PASS VALUE**; **`{ message, repair }` — A REPAIRABLE VIOLATION**; **`{ message }` —
 * AN UNREPAIRABLE VIOLATION**, its `message` the refusal's own sentence.
 *
 * **A VALUE OUTSIDE THE THREE IS READ AS THE `{ message }` ARM AND NEVER AS A FOURTH ARM**, so a return invented
 * beyond them declares an outcome this kernel does not distinguish — **and a return carrying only `repair` is that
 * outside value, whose repair IS NEVER SEEN** (`kernel-attempt.mjs:718`-`:724`).
 *
 * **`message` IS REQUIRED ON THE REPAIR ARM BECAUSE THE KERNEL READS IT FIRST**, and the repair is looked for only
 * inside that branch. **THE TYPE DECLARES THE SHAPE AND NEVER THE READ**: at the write's own evaluation `message` and
 * `repair` are read as OWN members, while at a registration instant the same closed outcome is read through the
 * prototype chain (`kernel-registration.mjs:377`-`:380`) — **ONE RETURNED SHAPE ANSWERING TWO DIFFERENT THINGS AT THE
 * TWO INSTANTS, which is `D-35`'s recorded defect and is OWED to a code-bearing unit**, and nothing here is read as
 * symmetric. **Nor does the type carry `message`'s NON-EMPTINESS or the repair's invocability beyond `function`.**
 *
 * **⟶ AND THE CLAUSE ABOVE IS CURED, 2026-11-04 — `U-STOREROOM-REGISTRATION-OWN-MEMBERS`, ON `D-120`.** `RCA-8(g)`
 * ANNOTATE-BESIDE: **the clause above stands BYTE-FOR-BYTE and is read THROUGH this mark, and neither of its own
 * citations is corrected or re-pointed.** **The registration instant's read of the same closed outcome was converted
 * to the own-member rule at this unit's landing**, so its *"ONE RETURNED SHAPE ANSWERING TWO DIFFERENT THINGS"*
 * reading is **CURED rather than owed**. **THE TYPE STILL DECLARES THE SHAPE AND NEVER THE READ** — the conversion
 * confirms that thesis rather than amending it. **THE MEMBERS' CLASSES ARE UNMOVED**: `message` is still not
 * declared non-empty, and `repair` is still declared no further than `function`, so this mark is neither a
 * narrowing nor a widening of what is declared here.
 */
export type ConstraintOutcome =
  | true
  | {
      readonly message: string;
      readonly repair: (
        context: RepairContext | RegistrationRepairContext,
      ) => RepairOutcome;
    }
  | { readonly message: string };

/**
 * **WHAT A REPAIR ANSWERS — THE CREDITED ARM, THE FAILED ARM, AND `void`**, read at
 * `bindings/js/src/entry/kernel-attempt.mjs`'s repair arm and **RE-DERIVED 2026-11-01 by `D-105`**
 * (`strata/decisions.md` · `D-105` item `1`; `docs/L1/op-free-repair-credit.md` §6.1). **THE SENTENCES THIS CLAUSE
 * SUPERSEDES ARE NAMED RATHER THAN OVERWRITTEN** (`RCA-8(g)` ANNOTATE-BESIDE): *"`op` IS REQUIRED ON THE CREDITED
 * ARM, THE ARM IS CLOSED, AND `undefined` IS NOT ONE OF THE TWO — so a repair answering `undefined` or a bare
 * `{ ok: true }` is a COMPILE ERROR instead of a `ConstraintPassRefused`"* (`docs/L1/repair-outcome-types.md` §1.5
 * of 2026-11-01). **THE RULING, VERBATIM: *"A repair that does its write and returns `undefined` — the natural
 * shape of `repair: () => { … }` — is NOT refused"***, **so the credited arm is `undefined` · `{ ok: true }` ·
 * `{ ok: true, op }` — three spellings of ONE arm — and `void` is what the body answers when it has no opinion.**
 * **`ST-F2`'s measured defect is CLOSED BY CARRIER and not by text.**
 *
 * **THE CREDITED ARM: `{ ok: true, op? }`, `op` OPTIONAL AND INFORMATIONAL** — the store's own journal record
 * where a body cares to hand it back, reached by INDEXED ACCESS (`WriteRecord['op']`) so **NO SECOND CARRIER IS
 * MINTED**. **NO READER IN THE KERNEL READS IT**: the credit is the FAILING PAIR's mark (`attempt.appliedRepairs`),
 * the op the attempt pins is the repair's write's OWN LEG (`D-105` item `2`), and the re-run's value is that leg's
 * `op.after.value` — the returned `op` sets no pin, joins no list, becomes no landing and is named by no sentence.
 * **`op` ADMITS `null`** because the member is informational: `DeleteRecord['op']`'s declared `null` arm — a
 * `delete` that removed nothing — costs a consumer nothing, and nothing is refused for it.
 * **THE FAILED ARM IS UNMOVED: `{ ok: false, message }` — `op` ABSENT AND NEVER `null`** — and it is the ONLY
 * return that fails the attempt (`D-105` item `4`: *"The failed arm still fails (`{ok: false, message}` — the
 * caller's words)"*, `bindings/js/src/entry/kernel-attempt.mjs`'s `(d1)`).
 *
 * **THE TYPE STAYS NARROWER THAN THE RUNTIME, ON PURPOSE, AND THE GAP IS DECLARED RATHER THAN CLOSED.** The runtime
 * CREDITS `true`, `false`, `7`, `'done'`, `{ ok: 'yes' }`, `{ ok: false }` WITHOUT A MESSAGE and
 * `{ ok: true, op: <a whole WriteRecord> }`; **this alias admits none of them** — it declares the shape a consumer
 * SHOULD return, and the runtime declines to judge what a consumer DOES return. **`{ ok: false }` with no message
 * is named on both sides deliberately**: the runtime credits it (the declared failed arm needs a non-empty
 * `message`) and the type refuses it. **THE MIRROR IMAGE OF `CommitCarrier`'s PRINTED LIMIT BELOW**: there an
 * inherited `pending` and a `Proxy` pass the type and the run-time refusal keeps the position's domain; **here the
 * RUNTIME IS THE WIDER SIDE — THE TYPE DECLINES, THE RUNTIME CREDITS, AND NOTHING HERE PROMISES THAT A GREEN
 * COMPILE IS A CREDIT OR THAT A REFUSED COMPILE IS A REFUSAL.** `exactOptionalPropertyTypes` is not set in either
 * `tsconfig` head, so `{ ok: true, op: undefined }` type-checks as written — a property of the config heads and
 * not of this alias.
 *
 * **THE GROUND IS PROSE AND IS POINTED AT, NEVER RE-SPELLED HERE** (`bindings/js/src/entry/kernel-foundations.mjs`'s
 * `landedOp`, whose ONE remaining caller is the registration instant — `kernel-registration.mjs:616` — and whose
 * ordinal ground RETIRES on the write path, `docs/L1/op-free-repair-credit.md` §4 `RB-4`).
 * **A green compile is not evidence of a credit**, and a returned `op` is read as an OWN member — a distinction
 * structural typing cannot make. **NO NAME IS MINTED: this declaration adds `0` types.**
 */
export type RepairOutcome =
  | void
  | { readonly ok: true; readonly op?: WriteRecord['op'] | null }
  | { readonly ok: false; readonly message: string };

/**
 * **THE WRITE'S COMMIT POSITION AND ITS CLASS TEST — ONE MEMBER, `pending`, SPELLED EXACTLY AS `CommitRecord.pending`
 * SPELLS IT** (`:793`), so **no second TYPE is minted: what is minted is the NAME the class test's class never had**.
 * Declared at `docs/L1/repair-outcome-types.md` §8's `Q-1` clause of 2026-11-01 (`strata/decisions.md` · `D-101`,
 * verbatim: *"Widen the position to its class test"*), and **exported because a position's type no consumer can
 * annotate is the `ST-F2` gap in a new place**: the carrier is the one value a consumer CONSTRUCTS at a position
 * rather than receives.
 *
 * **THE KERNEL READS A MEMBER'S PRESENCE AND NEVER ITS MEMBER COUNT** — an OWN, defined `pending` on a non-null,
 * non-Proxy, non-array object (`bindings/js/src/entry/delivery.mjs:27`-`:54`, the predicate at `:39`) — **so
 * `CommitRecord` is ONE CARRIER of this class and not the position's only type; it keeps every byte, its four
 * members and its export.** **A REPAIR'S OWN `RepairContext` IS A CARRIER TOO**, which is why the guide's
 * four-position spelling type-checks as written (`D-46`; `docs/guides/package-use.md §7.6`).
 *
 * **WHAT NO GREEN HERE PROVES, PRINTED BECAUSE THE CLASS TEST IS THE DOMAIN'S KEEPER**: an INHERITED `pending`
 * (`Object.hasOwn` refuses it at run time) and a `Proxy` (`types.isProxy` refuses it before any member read) are both
 * admitted by the type, and **`commit?` admits a SUPPLIED `undefined`, which the class test refuses** — the
 * `?`-cannot-separate limit this file already declares for `read`'s `tier?` (`:131`-`:135`). **THE RUNTIME REFUSAL IS
 * WHAT KEEPS THE POSITION'S DOMAIN.**
 */
export interface CommitCarrier {
  readonly pending: readonly TriggerPair[];
}
