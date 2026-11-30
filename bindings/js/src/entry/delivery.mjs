// `D-2` (`docs/L1/entry-subdivision.md` §1 part `7`) — bytes moved from `bindings/js/index.mjs`; no logic changed.
// **⟶ AND THE `Proxy` PREDICATE IS THE INSTALLED CLASS-DECISION INSTRUMENT FROM 2026-11-17** (`D-156` item 1 and
// the loader split's row for these five parts, `docs/L3/wasm-realm/design.md` §5: the host import line is *"swapped
// for a local helper"* — **neutralised**, conditional on that design's §4 instrument). **`isProxyOf` IS
// `class-instrument.mjs`'s one predicate and this file carries no host specifier for the class decision any more**:
// every site below takes the answer `util.types.isProxy` gave, because **the NODE entry installs `types.isProxy`
// ITSELF at load** (`index.mjs`, at the head of the module), and on the other arm the instrument is
// `structuredClone` while **the ANSWER does not move** (`D-156` item 1: the refusal stays rank-neutral and
// class-for-class what this arm answers). **NO DECISION, NO ORDER AND NO ANSWER OF THIS FILE MOVES** — only the
// predicate's name and its home.
// **⟶ AND THE CARRIER PREDICATE IS THE ONE THIS FILE TAKES, FROM 2026-11-17 — `D-167`.** **BOTH OF THIS FILE'S
// `Proxy` SITES ARE CARRIER GATES AND NEITHER IS DATA**: the write's fourth position (`commitPositionRefusal` —
// the site the ruling's classification censuses as `delivery.mjs:53`) and the terminal arm's record (`terminalArm`
// — its `:1171`) are the COMMIT RECORD: the package's own bookkeeping, which never enters the Rust store. **THOSE
// TWO LINE NUMBERS ARE THE RULING'S CITED POSITIONS AND NOT THIS FILE'S, BECAUSE THIS PARAGRAPH MOVES THE LINES
// BELOW THEM.** **THE RULE THE RULING GIVES, APPLIED AT EACH SITE, IS *"CAN THIS
// RECORD CARRY A FUNCTION? IF IT CAN, IT IS A CARRIER"***, and the answer at the fourth position is measured, not argued: **the
// repair's own context is the shape the API HANDS THAT POSITION** — `store.write(address, tier, value, context)`,
// the route `§2.11` clause 6 declares and `tests/e2e/blind-defect-cases.test.mjs:197` drives — and
// `kernel-registration.mjs`'s `registrationRepairContext` carries `write: registrationRoute(...)`, **a function, as
// its seventh member**. So a lawful commit record carries a function by construction, `structuredClone` throws on
// it, and the probe would have refused the repair's own write as *"a Proxy"* on the WASM arm. **AT `:1171` the
// record carries no function today** — `CommitRecord` is four members and its `attempt` is `AttemptRef { id }`
// (`index.d.ts`), so the probe answers `false` there and the two predicates agree — **and it is still a carrier by
// the same rule, because it is the package's own record and not data the store holds**; the switch is therefore
// behaviourally inert on both arms there, which is the honest reading and is stated rather than dressed up.
// **ON THE NODE ARM BOTH SWITCHES ARE INERT TOO**: `isProxyOfCarrier` IS `types.isProxy`, so every `Proxy` these
// two sites refuse is still refused, in the same form with the same message
// (`tests/e2e/repair-in-commit.test.mjs`'s `Proxy` row and `tests/e2e/file-tier-save-properties.test.mjs`'s).
import { isProxyOfCarrier } from './class-instrument.mjs';
import { appendOwn, fail, refusalAddress, refusalLog } from './refusal.mjs';
import { withAddon, boundaryReject } from './addon-slot.mjs';
import { arrayClass, classSpelling, hasLoneSurrogate, isPlainObjectValue, targetSpelling } from './class-decision.mjs';
import { encodeAddress, encodeOpId, handleWire, inDomainHandle } from './carrier.mjs';
import { decodeSegments, spellConstraintAddress } from './frame.mjs';
import { addressSpelling, append } from './kernel-foundations.mjs';
// **⟶ AND TWO NAMES JOIN THE `state.mjs` IMPORT, 2026-11-17 — `U-STOREROOM-06 DELIVERY-SETTLE`.**
// **`BODY_FAILURES` IS THE `Symbol.for` KEY THE RECEIPT'S DATUM IS INSTALLED UNDER** — it stands in `state.mjs`'s
// symbol block beside `COMMIT_LOG` and `SETTLED_ON_THE_PASSING_ARM` (`design.md §5`: *"`settledAnswer` installs
// `record[BODY_FAILURES] = failures`, a symbol-keyed own property (beside `COMMIT_LOG`/`SETTLED_ON_THE_PASSING_ARM`
// in `state.mjs`'s symbol block) — invisible to both censuses"*) — **and `BODY_FAILURES_EMPTY` is the ONE FROZEN `{}`
// the empty map answers**, the very value the receipt's accessor answers where the key is absent
// (`constraints.mjs`'s `defineBodyFailures`), so **no reader can tell *"no settle ran"* from *"the settle found no
// rejection"*** (`contract.md §2`: *"`BODY_FAILURES` and `BODY_FAILURES_EMPTY` (one symbol and one frozen
// empty)"*). **NO OTHER NAME OF THIS LINE MOVES.**
// **⟶ AND TWO MORE NAMES DO, 2026-11-17 — `U-STOREROOM-08 RETURN-VALUES`** (`D-150` item 1): `RETURNED_VALUES` is
// the key the receipt's fourth datum is installed under, and `RETURNED_VALUES_EMPTY` the one frozen `{}` a settle that
// found no value answers — the very value the accessor answers where the key is absent.
import { entryOf, carryRefusal, commitFile, homeAddressKey, externalCall, commitLogOf, BODY_FAILURES, BODY_FAILURES_EMPTY, RETURNED_VALUES, RETURNED_VALUES_EMPTY, SETTLED_ON_THE_PASSING_ARM, SAVE_FAILED_AT_THE_TERMINAL_ARM } from './state.mjs';

/// `PAR-JS-13`: the returned record is `{op, watched, triggered}` — fresh on every call, never a view.
///
/// **⟶ AMENDED 2026-10-15 (`surface.md §2.2`'s dated clause of 2026-10-15; `parameter-semantics.md §2.20`):
/// THE DECLARED ORDER IS `write(instance, address, tier, value, commit?)`** — FOUR REQUIRED ARGUMENTS AND
/// THE OPTIONAL ONE AT POSITION FIVE (`proposal-review.md §22.5` item 5). **THE PACKAGE ADDS NO ARITY
/// CHECK, NO DEFAULT AND NO VALIDATION OF ITS OWN AT THIS POSITION** (`docs/specs/storeroom-js/surface.md §2.2` clause 3): an ABSENT `commit` is
/// IN DOMAIN — *"the write opens or joins a commit all the same"* — and **no default record is fabricated
/// for it.**
///
/// **THE FIFTH POSITION'S CLASS TEST IS `docs/specs/storeroom-js/surface.md §2.4` ITEM 9 (g) ITEM 1's OWN** — *"an object position is a record
/// position only where it CARRIES A `pending` MEMBER whose value is present and not `undefined`"* — **and
/// ITS ANSWER IS ONE INSTANCE OF ONE CLASS, `TypeError`, whose `status` MEMBER IS ABSENT and whose string
/// `message` member is required** (`§2.20`'s answer cell; the same refusal `settleOn` takes at the record
/// position). **A REFUSED POSITION STOPS THE WRITE**: no store call is reached, so no version lands and no
/// byte moves. **IT IS A CLASS TEST AND NEVER AN IDENTITY TEST** — no clause reads the caller's history
/// here.
export function commitPositionRefusal(commit) {
  if (commit !== null && typeof commit === 'object') {
    // **A `Proxy` IS OUTSIDE THE POSITION'S DOMAIN** (`§2.20`'s outside-value row) and is refused BEFORE a
    // member is read from it, so a `get` trap is never raised — the class order `encodeAddress` and
    // `encodeTier` already take at their own carriers (`A76`/`JS-2`).
    // **⟶ AND THE PREDICATE IS THE CARRIER'S FROM 2026-11-17 (`D-167`)**: this record is the package's own, it
    // never crosses, and it carries a function whenever it is a repair's context (`write`). **The arm, the order,
    // the refusal and the sentence do not move** — on the Node arm the answer is identical; on the WASM arm the
    // probe would have refused every repair's own write as *"a Proxy"* and this is the line that stops it.
    if (!isProxyOfCarrier(commit) && !Array.isArray(commit)) {
      let pending;
      try {
        pending = commit.pending;
      } catch {
        pending = undefined; // the guarded read `JS-1` declares: catch, then classify
      }
      if (Object.hasOwn(commit, 'pending') && pending !== undefined) return null;
    }
  }
  // **⟶ THE ORDINAL IS CORRECTED 2026-10-26, AND IT IS A SHIPPED DIAGNOSTIC: THIS SENTENCE READ *"the write's
  // fifth argument"* FOR A PARAMETER THAT STANDS AT THE FOURTH POSITION.** The FIVE was the count of the
  // MODULE-era spelling `write(instance, address, tier, value, commit?)`, whose dropped leading `instance`
  // position (`A127`'s receiver rule) made the commit the FOURTH of the method: `write(address, tier, value,
  // commit?)` (`bindings/js/index.d.ts`, the `write` member's own clause: *"the commit, at the FOURTH
  // position of the METHOD, which is the position the `instance`-leading spelling made FIVE (`A124`)"*).
  // **THE CLASS TEST, ITS ANSWER, ITS INSTANT AND ITS FORM ARE UNMOVED — the word is the whole of the
  // change, and a caller who reads the message is now told which position to look at.**
  return new TypeError(
    `the write's fourth argument is ${classSpelling(commit)}, and the commit position takes an object `
    + 'carrying a `pending` member',
  );
}

// ⟶ MOVED 2026-10-18 (`RCA-8(g)`): write is deleted; its body is now the `write` member's own
// (P-8; archive/p8-merge/2026-10-18/blocks/write.md).

/// **THE PACKAGE'S OWN INVOCATION LOOP** (`surface.md §2.4`: *"the invocation is the packages's"*; `A57`:
/// *"the store returns handles and invokes nothing"*). One invocation per DISTINCT handle the addon's
/// record carries, at the address the record carries beside it — **and a THROWING BODY IS NOT CAUGHT, NOT
/// RETRIED AND NOT REPORTED** (`docs/specs/storeroom-js/surface.md §2.7` item 4, `DD-23`): its own exception propagates out of this loop, and
/// the store's result stands complete and unmoved behind it.
///
/// **⟶ AND THIS IS `A77`'S ID-MATCHING MODEL, SHIPPED EXACTLY AS THE RULING STATES IT** (verbatim: *"the
/// store passes an ID back to the client when a listener is triggered, and the JS side matches that ID to
/// the function the caller registered it with"*, with `A57`'s *"a handle that it returns to alert the
/// client of the trigger"*):
///
/// * **THE ID IS THE `triggered` MEMBER'S OWN ELEMENT — the OPAQUE HANDLE the caller RECEIVED, one
///   identity, and the KEY of the package's own registry** (`docs/specs/storeroom-js/surface.md §2.4`: *"the package owns a PER-INSTANCE
///   REGISTRY keyed by the opaque handle it returned"*). `triggered` carries `wrapHandles`' list, and
///   `wrapHandles` returns THE SAME opaque value for a token it has already wrapped (`state.tokens` is read
///   in both directions), so the identity that arrives here is the very identity `register` was handed at
///   registration — **the matching is by THAT identity alone, and NO ORDER is asserted** (`docs/specs/storeroom-js/surface.md §2.7` item 3,
///   `DD-22`: a drive compares sets, never sequences).
/// * **AN ID THE REGISTRY HOLDS NO FUNCTION FOR FIRES NOTHING — SILENTLY.** The `typeof listener ===
///   'function'` test below is the whole of the arm: no invocation, no code, no warning, no log and no
///   throw, which is `docs/specs/storeroom-js/surface.md §2.4` rule 1 read together with `A77`'s consequence (1) — **and the SILENCE IS THE
///   DECLARED OBSERVABLE, not an assumption** (`JS-11`'s drive asserts the absence of an invocation, of a
///   log and of a throw). Note that the arm is reached for a handle the store returned with no registration
///   AND for a handle the registry once held a non-function for: `register` refuses a non-function at its
///   own site (`docs/specs/storeroom-js/surface.md §2.4` item 5 (d)), so the only way an entry can be non-functional is to be absent.
/// * **A DUPLICATE ID IN ONE TRIGGER SET MATCHES ONE FUNCTION — AND THAT DEDUPLICATION STANDS HERE, AT
///   DELIVERY, BECAUSE THE ARRAY IS THE STORE'S.** `wrapHandles` now carries the store's list ELEMENT FOR
///   ELEMENT, so a lawful caller-spelled duplicate arrives in this loop TWICE and the loop below invokes ONE
///   registered function per DISTINCT identity of that array — **never one per element and never one per
///   entry** (`docs/specs/storeroom-js/surface.md §2.4` rule 3; `surface.md §2.4`'s dated clause (i): *"so in CASE B the duplicate token's ONE
///   function runs ONCE"*). **THE CLAUSE'S OWN SENTENCE *"the shipped `deliver` iterates whatever the array
///   carries and the registry holds AT MOST ONE function per identity, so ONE identity invokes ONE function
///   ONCE under BOTH readings"* HOLDS OF THIS LOOP, AND OF THIS LOOP ALONE** — it holds because the loop
///   iterates the array's DISTINCT IDENTITIES and not its elements.
///   **AND THE AS-FILED READING, RE-EMITTED BECAUSE THE `git diff` READER MEETS IT FIRST** — *"A DUPLICATE ID
///   IN ONE TRIGGER SET MATCHES ONE FUNCTION: `wrapHandles` de-duplicates the returned list by identity
///   (`docs/specs/storeroom-js/surface.md §2.4` rule 3, "once per DISTINCT handle"), so the loop runs once per distinct id."* — **placed that
///   deduplication at the BOUNDARY, where it EDITED a list the store owns; the 2026-10-11 reconciliation moved
///   it here and left the array's multiplicity the store's own** (`DD-42` clause 3; `DD-39`).
/// * **THE INVOCATION RECEIVES TWO DISTINCT DATA, AND THEY ARE NOT THE SAME DATUM** (`A77`'s consequence
///   (4)): **the ID IT WAS MATCHED BY is the loop variable `handle`, the registry KEY — it selects the
///   function and is NOT passed to it**; **what IS passed, as the invocation's ONE argument, is the
///   TRIGGERING ADDRESS** per `parameter-semantics.md §2.12` (*"The package's invocation passes the
///   triggering ADDRESS as its argument; no other argument is declared and no return value is read"*) — the
///   address the addon's own record carries beside the id set. **The two are different data and the cells
///   assert exactly one argument** (`S-FIRE-WINDOW`'s `argCount === 1`).
///
/// **⟶ ADDED 2026-11-17 — THE FOURTH POSITION `settlement`, AND THE ANSWER THAT REPLACES THIS LOOP'S `void`**
/// (`U-STOREROOM-06 DELIVERY-SETTLE`; `contract.md §3`'s `deliver` row and `§4`'s `PIN-1`, `PIN-2`, `PIN-3`,
/// `PIN-4`, `PIN-6`, `PIN-9`; `design.md §2` row `1` and `§3`). **THE SCOPE SENTENCE, VERBATIM (`contract.md §1`):
/// *"every body of a write's or a delete's delivered set is *started* in the one synchronous invocation loop, and
/// the act's answer is *withheld* until that set has settled"*** — **so the loop below does not move**: its
/// snapshot, its dedupe on `entry.handle`, its kind test and its one-argument invocation are the bytes they were
/// (`PIN-1`'s *"in the one shipped loop"*). **WHAT IT GAINS IS THREE FACTS AND NOTHING ELSE:**
///   * **THE `invoked` LIST** — one `{handle, address, returned}` per **STARTED** recipient: `returned` is what
///     `externalCall` handed back, `address` is the binding's own address off the trigger pair (`:157`'s
///     `item.address`). **IT IS A LOCAL OF THIS FUNCTION AND NOT A COUNTER** — a count would have to be
///     module-level or a slot of `state`, *"a sixth slot `§4` must defend"* (`design.md §3`).
///   * **THE NO-SETTLEMENT `null` ARM** — `null` where **`settlement` is falsy**: *this caller has no answer to
///     withhold*, the creation's, the four registration instants' and the reversal's legs' arm (`PIN-2`: *"and
///     **only** where an answer exists"*; `PIN-11`; `D-149` item 1). **IT IS TAKEN BEFORE ANY THENABLE TEST**, so
///     those instants read nothing and build nothing.
///   * **THE ALL-SYNCHRONOUS ARM ANSWERS A SYNCHRONOUS SETTLE FROM 2026-11-30 — `D-208` / `AN-1`.** **`PIN-6`'s
///     *"no thenable"* remains true; what changes is the answer**: `deliver` answers `syncSettle(invoked)`, a plain
///     settled outcome whose returns are marked fulfilled, and the caller installs it with `settledAnswerSync`.
///     **`settledAnswer` is still never invoked on this arm, the write still answers a record, and no `Promise` is
///     built** — the `PIN-6` quote's *"`deliver` answers `null`"* is the pre-`D-208` reading and is read through this
///     clause.
///   * **THE AWAITED ARM'S ANSWER** — `bodyFailures(invoked)` below, which awaits the one `Promise.allSettled` over
///     the started invocations' returned values and answers the rejections as a datum. **IT CANNOT REJECT ON ANY
///     ARM**: `Promise.allSettled` has no rejecting arm, and **no `async` frame stands between a store act and the
///     caller** (`PIN-5`: *"No `Promise` rejection is a failure form on any arm"*).
///
/// **AND THE SEAM THIS LOOP MAY NOT CROSS — `D-73`, WHICH IS THE UNIT'S SPINE.** **NO `async` AND NO `await` STANDS
/// ANYWHERE BETWEEN THE FIRST INVOCATION AND THE LAST** (`PIN-4`'s second half), **and no `try` closes around an
/// invocation**: a body that throws SYNCHRONOUSLY leaves this function as a throw, crosses `terminalArm` (whose
/// assignment carries no `try`), `settleArm` and `runAttempt`, and is re-thrown unchanged — **the write answers no
/// record and no thenable, and a sibling already started is neither awaited nor observed** (`design.md §7` arm 1;
/// `D-138` item 4's declared asymmetry, kept). **`settledAnswer` IS ENTERED ONLY AFTER THIS LOOP RETURNED
/// NORMALLY**, which is the whole of what keeps a synchronous throw off the rejection channel.
///
/// **AND THE SENTENCE ABOVE — *"no return value is read"* — IS RE-DERIVED, NOT WITHDRAWN** (`RCA-8(g)`'s
/// annotate-beside): it says the invocation reads no return value **as an argument, a member or a subject of the
/// store's act**, and from this date the answer a body hands back is **captured into a local and settled** — never
/// passed anywhere, never rendered, and never a member of any record but the datum's own entries.
///
/// **NO ORDER IS ASSERTED BY THE ANSWER EITHER** (`PIN-3`; `DD-22`: *"a drive compares sets, never sequences"*):
/// `allSettled` reports a **set** of outcomes, the started count is `invoked.length`, and the datum's own key order
/// is the arrival order and is promised by no clause.
export function deliver(state, triggered, triggeringAddress, settlement) {
  const address = typeof triggeringAddress === 'object' && triggeringAddress !== null ? triggeringAddress : [];
  // **⟶ THE RECIPIENT SET IS SNAPSHOTTED WHEN THE WINDOW OPENS, BEFORE THE FIRST INVOCATION — `C-2` OF THE
  // GATE-4 ADVERSARIAL PASS (2026-10-11; `CF-DUP-3`'s re-homing clause, `surface.md §2.4` item 7 (b),
  // `write-and-read.md §6.5` item 14).** The as-built loop called `state.registry.get(handle)` INSIDE the
  // loop, so **the recipient set was read PER ELEMENT, not when the window opened**: a registration made
  // from one listener's body WAS invoked later in the SAME delivery and a withdrawal made from a body was
  // NOT — **and which of the two happened depended on the HOME `HashMap`'s iteration order, which `docs/specs/storeroom-js/surface.md §2.7`
  // item 3 / `DD-22` declare UNOBSERVABLE** (the contradiction the `A78`/`CF-DUP-3` argument refused, and a
  // per-process flake for any drive that took it). **THE FIX IS THE DECLARED RULE SHIPPED AS AN ORDER: the
  // identity→function map is built for the DISTINCT identities of THIS trigger set BEFORE the first
  // invocation, and the loop invokes from that snapshot alone** — so **a registration, a replacement or a
  // withdrawal made during the window TAKES EFFECT AT THE NEXT TRIGGER, and at no element of this one**
  // (`CF-DUP-3`; `off`'s own arm at `offAt` — *"`off` DOES NOT CANCEL A DELIVERY IN FLIGHT"* — is the same
  // sentence read from the withdrawal's side). **THE SNAPSHOT HOLDS THE FUNCTION THE REGISTRY HELD AT THE
  // OPENING**: an identity with no registered function snapshots `undefined` and fires NOTHING SILENTLY
  // (`docs/specs/storeroom-js/surface.md §2.4` rule 1), and a function REPLACED from inside a body does not stand in for the one snapshotted.
  //
  // **ONE INVOCATION PER DISTINCT IDENTITY** (`docs/specs/storeroom-js/surface.md §2.4` rule 3 and its dated clause (i); `docs/specs/storeroom-js/surface.md §2.4` item 6 (b)–(e)):
  // the array is the STORE's and a lawful caller-spelled duplicate makes ONE identity stand in it TWICE, so
  // what is matched is the array's identity SET — each DISTINCT identity ONCE, at its first occurrence and
  // never a second time. **NO ORDER IS ASSERTED BY THIS LOOP OR BY ANY CLAUSE IT ANSWERS TO** (`docs/specs/storeroom-js/surface.md §2.7` item 3;
  // `DD-22`: a drive compares sets, never sequences), and an identity the registry holds no function for
  // still fires nothing at every one of its occurrences.
  //
  // **⟶ AND THE DEDUPE'S KEY IS `entry.handle`, NEVER `entry` — `U-STOREROOM-HELD-LISTENER-IDENTITY`.** **THE
  // RULING, VERBATIM: *"Dedupe on handle — rule 3 stands"*** (`P: docs/pending.md · P-7`'s dedupe ruling;
  // `contract.md §2.4` item 6). **THE DEFECT IT CLOSES, NAMED: the as-built `matched.has(handle)` was keyed on
  // the ELEMENT, and under pairs a handle at `['a']` and `['a','b']` both prefix-match a write at
  // `['a','b','c']` — two pair objects, so the function would fire TWICE, breaching `surface.md:309`'s *"A
  // LAWFUL DUPLICATE FIRES ONCE PER DISTINCT HANDLE"*.** **IT DOES NOT FIRE TWICE; IT FIRES ONCE.**
  //
  // **AND THE FIRST PAIR ENCOUNTERED FOR THAT HANDLE IS THE ONE WHOSE ADDRESS IS CARRIED — a DECLARED
  // READING and not an iteration-order accident**, because `triggered`'s order is UNSPECIFIED (`DD-37`,
  // `DD-22`). **THE CONSEQUENCE, SPELLED: the binding address in `triggered` is INFORMATIONAL DATA about the
  // trigger set and NOT a per-invocation fact; the invocation's ONE argument remains the TRIGGERING address**
  // (`PAR-JS-12`; `AB-3`: *"A body cannot tell which binding matched, and that is declared."*).
  //
  // **⟶ AND THE WHOLE DELIVERY IS MEMBER-FREE FROM 2026-10-24** (`contract.md §2.1`'s clause of this date on
  // `F8-1`, items `(1a)`, `(1b)` and `(1c)`, and item `(2b)`'s rows `58`, `59` and `60`; arm `(xviii)`, cell
  // `JC-TC-64`): the as-built dedupe was a `Set` — lawful to ALLOCATE by item `(1d)(iv)`, and its `has`/`add`
  // and the `for (const item of triggered)` around them were not — the recipients list was appended with
  // `Array.prototype.push`, and the invocation loop read each pair array through
  // `Array.prototype[Symbol.iterator]` by destructuring. **A forged `has`/`add` duplicated or dropped every
  // invocation, a forged iterator yielded no recipient at all, and a no-op `push` emptied the list: the
  // delivery was the caller's answer with no refusal and no counter.** The dedupe is now item `(1c)(vi)`'s
  // membership loop over a local handle list, the append is item `(1c)(v)`'s index write, and the invocation
  // loop is item `(1c)(i)`'s index loop reading each pair by index — the SAME identities, at the SAME first
  // occurrence, in an order no clause asserts (`DD-22`).
  const matched = [];
  const recipients = [];
  // **⟶ AND THE STARTED SET'S OWN LIST, ADDED 2026-11-17 — ONE ENTRY PER **STARTED** RECIPIENT AND NEVER ONE PER
  // DELIVERED ELEMENT** (`contract.md §3`'s `deliver` row: *"the local `invoked` list, one `{handle, address,
  // returned}` per **started** recipient"*; `design.md §3` step `(2)`). **IT IS FILLED BY THE INVOCATION LOOP BELOW
  // AND BY NOTHING ELSE**, so its length is the started count `PIN-9` compares against the deduplicated triggered
  // set's count, and its members are the only datum the settle — and `U-08`'s `returnedValues` after it — ever reads
  // (`contract.md §8`: *"both consumers … read **the same list at the same instant**"*). **NO SECOND LIST, NO
  // COUNTER, NO QUEUE, NO MAP AND NO `state` SLOT**: the snapshot above already holds one recipient per distinct
  // handle, so the started set is that snapshot's FUNCTIONAL members and this list is the record of which of them
  // the loop reached.
  const invoked = [];
  for (let i = 0; i < triggered.length; i += 1) {
    const item = triggered[i];
    let seen = false;
    for (let m = 0; m < matched.length; m += 1) {
      if (matched[m] === item.handle) {
        seen = true;
        break;
      }
    }
    if (seen) continue; // ONE invocation per DISTINCT HANDLE — never one per element
    appendOwn(matched, item.handle);
    // **THE `off` MEMBER IS READ HERE AND ONLY HERE — the snapshot the architect's A2 ruling fixes**
    // (`P: docs/pending.md · P-5`'s A2 timing, verbatim: *"Check on/off at the time of decision whether to
    // add the function to the recipients list, not at runtime."*; `identity-and-domain.md §4` item 2):
    // **an entry that is absent or `off` is SKIPPED THERE, and the recipients list carries the FUNCTION**,
    // so the invocation loop below performs the call unconditionally and consults the flag no second time.
    const entry = state.registry.get(item.handle);
    // **⟶ AND A CONSTRAINT'S ENTRY IS SKIPPED HERE — `D-69`, 2026-10-29.** The registration now holds the pair's
    // OWN body (`K-1` hands it over, `installRegistrationSeam`), so the test that used to keep an inert entry out
    // of this list — *"a handle the registry holds NO function for fires NOTHING, SILENTLY"* (`docs/specs/
    // storeroom-js/surface.md §2.4` rule 1) — no longer excludes it by ABSENCE. **THE KIND DOES**: *"an element
    // whose handle is a constraint's `id` is asked; a listener's is delivered."* **A PAIR'S BODY IS ASKED BY THE
    // PASS, WITH THE `AttemptContext` ITS SHAPE DECLARES; IT IS NEVER INVOKED HERE, WITH THE TRIGGERING ADDRESS.**
    //
    // **⟶ AND THE ROW'S THIRD POSITION IS THE BINDING'S OWN ADDRESS, ADDED 2026-11-17** (`contract.md §3`'s
    // `deliver` row: *"one `{handle, address, returned}` per **started** recipient"*; `design.md §5`: *"`address` is
    // the binding's own address off the pair at `deliver:157`"*). **IT IS READ FROM THE TRIGGER PAIR THIS ITERATION
    // ALREADY HOLDS** — the store's own decoded segments — **and it is NOT the one argument the invocation is
    // handed**: that argument remains the TRIGGERING address (`PAR-JS-12`), because **the two are different data**
    // (`:140`–`:141`, `AB-3`: *"A body cannot tell which binding matched, and that is declared."*). **THE
    // SNAPSHOT'S MEMBERSHIP, ITS ORDER, ITS KIND TEST AND ITS FUNCTION SLOT DO NOT MOVE**: the third position is a
    // datum carried on the row for the settle's message, never a second test and never a second invocation.
    appendOwn(recipients, [
      item.handle,
      entry === undefined || entry.off === true || entry.kind === 'constraint' ? undefined : entry.fn,
      item.address,
    ]);
  }
  for (let r = 0; r < recipients.length; r += 1) {
    const pair = recipients[r];
    const listener = pair[1];
    // `docs/specs/storeroom-js/surface.md §2.4` rule 1: a reserved entry invokes nothing and reports nothing — no code, no warning, no log.
    if (typeof listener === 'function') {
      // `crossing.md §1.1` clause 2's deep copy OUT, at the invocation: **each invocation is handed a FRESH
      // dense address array** (`JS-19`), so one listener's mutation of its own argument cannot be observed
      // by the next — no shared object crosses into the caller's own functions.
      //
      // **⟶ AND THE INVOCATION NAMES NO COMMIT, 2026-10-27 — THIS IS THE SITE BOTH RULINGS ARE ABOUT.** **THE
      // ARCHITECT, VERBATIM: *"A listener should be operating at the surface and opening a new commit"*** and
      // *"how is a listener supposed to be able to reuse the outer verb's commit? The listener is an
      // externally-passed function and should be making calls at the package surface. It should be opening a new
      // commit by default of entering at the surface"*** (`strata/decisions.md` · `D-46` item `1`; `D-45`).
      // **AND IT IS NOT AN EXCEPTION TO `D-46`'S RULE BUT ITS ABSENT ARM: A LISTENER BODY HAS NO COMMIT TO
      // NAME** — it is handed the triggering address and nothing else (`PAR-JS-12`), so `externalCall` hands the
      // channel no commit and **a verb it calls at this surface OPENS ITS OWN**: its check has a window of its
      // own, the pairs standing over the addresses it writes to are asked by ITS pass, and the count rises by one
      // for it and falls by one when it ends, **the outer verb's count unchanged across the call**
      // (`tests/e2e/external-commit.test.mjs` prints both figures). **NOTHING IS INFERRED FROM THE FRAME ANY
      // MORE**: the name is set here, restored when the body returns or throws, and every internal step of the
      // listener's own write names the commit that write opened.
      //
      // **⟶ AND THE INVOCATION'S ANSWER IS CAPTURED, 2026-11-17 — THE ONE BYTE THIS LOOP GAINS** (`contract.md §3`'s
      // `deliver` row; `design.md §3` step `(2)`: *"for each recipient with a function, `const returned =
      // externalCall(state.receiver, () => listener(decodeSegments(address)))` and append"*). **THE CALL IS THE
      // SHIPPED CALL AND ITS ONE ARGUMENT IS THE SHIPPED ARGUMENT**: what moves is that the answer it hands back is
      // **STOOD BESIDE THE RECIPIENT instead of being dropped**. **A THROW HERE LEAVES THIS FUNCTION IMMEDIATELY
      // AND NO BYTE BELOW RUNS** — no `try`, no `catch`, no retry and no rollback (`D-73`; `design.md §7` arm 1) —
      // and a body that suspends is **STARTED, NOT WAITED FOR**: the loop reaches the next recipient in the same
      // synchronous frame (`PIN-1`; `contract.md §6` row 7: *"a suspension delays no sibling and the answer only"*).
      const returned = externalCall(state.receiver, () => listener(decodeSegments(address)));
      appendOwn(invoked, { handle: pair[0], address: pair[2], returned });
    }
  }
  // ── THE SETTLE'S TWO `null` ARMS, AND THEN THE ANSWER ────────────────────────────────────────────────────────
  // **⟶ THE FIRST ARM IS THE MISSING CALLER — `PIN-2`'s *"and **only** where an answer exists"*.** The creation
  // (`index.mjs:334`), the four registration instants (`:575`) and the reversal's legs (`constraints.mjs:3037`) pass
  // NO fourth position, so this function answers `null` and **observes nothing there** — which is `PIN-11`'s
  // deliberate asymmetry (`D-138` item 4): **a rejecting body at those instants stays `D-130` item 5's caller hazard
  // and is never converted into a declared silence.** **NOTHING IS READ AT ALL ON THIS ARM** — no `then` is touched,
  // no `Promise` is built — so the no-receipt instants are answered by the loop's own throw or by nothing.
  if (!settlement) return null;
  // **⟶ THE SECOND ARM IS THE ALL-SYNCHRONOUS SET — `PIN-6`, VERBATIM: *"a delivered set whose bodies are all
  // synchronous produces **no thenable**"*.** **THE READ IS ONE `typeof` ON THE LANGUAGE'S OWN ASSIMILATION SLOT**:
  // the answer a body handed back is asked whether it carries a callable `then`, which is the same question
  // `Promise.allSettled` asks a moment later — **and NOTHING OF THE BODY IS INVOKED TO ASK IT.** **THE LOOP IS A
  // LOCAL INDEX LOOP** (`contract.md §2.1` item `(1c)(i)`'s form): no `Array.prototype.some`, no iterator and no
  // spread, so a forged prototype reaches no byte of this path; a non-object answer — `undefined`, `null`, a string,
  // a number — cannot be a thenable and is skipped by the class test before any member is read.
  let thenable = false;
  for (let s = 0; s < invoked.length; s += 1) {
    const answered = invoked[s].returned;
    if (
      answered !== null
      && (typeof answered === 'object' || typeof answered === 'function')
      && typeof answered.then === 'function'
    ) {
      thenable = true;
      break;
    }
  }
  // **⟶ AND THE ALL-SYNCHRONOUS SET ANSWERS A SYNCHRONOUS SETTLE FROM 2026-11-30 — `D-208` / AN-1.** **The set has
  // no suspension to wait for, which is `PIN-6`; it does NOT follow that no body returned a value.** The answer is a
  // plain settled-outcome object, installed by `settledAnswerSync` at the caller's tail with no `await` and no
  // `Promise` built. **THE `settlement` GATE ABOVE STILL SPARES THE NO-RECEIPT INSTANTS**: creation, the four
  // registration instants and the reversal's legs pass no settlement and still answer `null`.
  if (!thenable) return syncSettle(invoked);
  return bodyFailures(invoked);
}

/// **⟶ ADDED 2026-11-17 — `settledAnswer(settle, answer)`: THE UNIT'S ONLY SUSPENSION POINT**
/// (`U-STOREROOM-06 DELIVERY-SETTLE`; `contract.md §3`'s own row for it; `design.md §2` row `8`, `§3`, `§6`).
///
/// **WHAT IT DOES IS THREE THINGS IN ONE ORDER AND NOTHING ELSE: it waits for the settle, it stands the datum on the
/// answer, and it answers.** *"one `Promise.allSettled` over `invoked`'s returned values, then the datum, then the
/// answer"* (`contract.md §3`) — the settle having been started by `bodyFailures` below **after `deliver`'s loop
/// returned normally**, so **no `async` frame ever stands between a store act and the caller** (`PIN-4`).
///
/// **ITS "MUST NOT ACQUIRE" COLUMN IS THE DECLARATION, AND IT IS NEGATIVE** (`contract.md §3`): **no invocation** —
/// nothing of the delivered set is called here · **no store call** · **no `deliver`** · **no `.then`** (the `await`
/// resolves through the promise's own internal slots and reads no `Promise.prototype` member — a corpus reason, not a
/// measurement, `design.md §3`) · **no `new Promise`** · **no timeout** (a timer is a scheduler, `contract.md:602`) ·
/// and **no read of any package slot** — `state` is not among this function's positions.
///
/// **IT CANNOT REJECT ON ANY ARM**, which is `PIN-5`'s *"No `Promise` rejection is a failure form on any arm"*: the
/// settle it awaits is `Promise.allSettled`'s, whose answer is a list on every input, and the only work after the
/// `await` is one `defineProperty` on the record this frame already holds and one `return`. **A BODY'S REJECTION IS
/// THEREFORE A DATUM AND NEVER A REJECTION OF THE WRITE** (`D-138` items 2 and 4: *"the write **resolves** with that
/// same record"*), and nothing retries and nothing rolls back.
///
/// **AND THE WAIT IS THE ANSWER'S WHOLE WAIT** (`PIN-9`): the frame it resumes in holds no store call, no invocation
/// and no commit — `closeCommit` has already run in the caller's own `finally`, `state.leg` and `state.legDelivery`
/// are restored, and the record is built (`design.md §6`: *"the only thing unsettled when the caller receives the
/// record is the caller's own knowledge of the bodies' outcomes — **which is the datum**"*).
export async function settledAnswer(settle, answer) {
  // **⟶ AND THE ONE `await` ANSWERS THE SETTLE'S TWO DATA, 2026-11-17** (`U-STOREROOM-08 RETURN-VALUES`;
  // `contract.md §8`: *"both consumers … read the same list at the same instant"*). **No second wait and no second
  // settle**: `bodyFailures` below performed the one `Promise.allSettled`, and this frame resumes on the very microtask
  // the failure datum always resumed on, so the map is over outcomes already total and final.
  const settledOutcome = await settle;
  return installSettled(settledOutcome, answer);
}

/// **⟶ ADDED 2026-11-30 — `settledAnswerSync(settle, answer)`: THE ALL-SYNCHRONOUS INSTALLER** (`D-208` / `AN-1`).
/// **It is the same `installSettled` the awaited arm uses, entered with an already-settled outcome and WITHOUT an
/// `await`**: the write's or delete's answer stays a record, `PIN-6`'s no-suspension property is kept, and no
/// `Promise` is built on this arm. **Its settle is `deliver`'s `syncSettle`**, whose `settled` list marks the
/// non-thenable returns fulfilled so the one `returnedValues` reader carries them.
export function settledAnswerSync(settle, answer) {
  return installSettled(settle, answer);
}

/// **WHETHER A SETTLE IS THE SYNCHRONOUS KIND** — a plain object answer from `deliver`, never a thenable. **The
/// awaited settle is a `Promise`; the no-receipt arm is `null`.** The test is the language's own assimilation slot and
/// reads no member of the record.
export function isSynchronousSettle(settle) {
  return settle !== null && typeof settle === 'object' && typeof settle.then !== 'function';
}

/// **THE ONE INSTALLER OF THE SETTLE'S TWO DATA** — the value map and the failure map, both symbol-keyed own data
/// properties. **It is called by the awaited arm after its `await` and by the synchronous arm directly**, so the two
/// arms cannot disagree about the device.
function installSettled(settledOutcome, answer) {
  const failures = settledOutcome.failures;
  const values = returnedValues(settledOutcome.settled, settledOutcome.invoked);
  // **THE DATUM IS A SYMBOL-KEYED OWN DATA PROPERTY AND NEVER A MEMBER** (`A117` (D6)): invisible to `Object.keys` and
  // to `Object.getOwnPropertyNames`, so the record's declared census moves by nothing. **IT IS DEFINED AND NOT
  // ASSIGNED** — `[[Set]]` walks the chain, and a caller's accessor at the well-known symbol would answer for the
  // accessor that reads it; `[[DefineOwnProperty]]` is this record's own row and nothing else (`F8-2`'s write vector).
  Object.defineProperty(answer, BODY_FAILURES, {
    value: failures,
    enumerable: false,
    writable: false,
    configurable: true,
  });
  // **⟶ AND THE VALUE MAP IS INSTALLED IN THE SAME FRAME, BY THE SAME DEVICE, 2026-11-17** (`D-149` item 2's seat;
  // `D-150` item 1). **Defined and not assigned**, for the failure datum's own reason: `[[Set]]` walks the chain, while
  // `[[DefineOwnProperty]]` is this record's own row and nothing else (`F8-2`'s write vector). **The value is the map
  // `returnedValues` built from the same `settled` array, or the shared frozen `{}` where no body returned one.**
  Object.defineProperty(answer, RETURNED_VALUES, {
    value: values,
    enumerable: false,
    writable: false,
    configurable: true,
  });
  return answer;
}

/// **⟶ ADDED 2026-11-30 — `syncSettle(invoked)`: THE ALL-SYNCHRONOUS SETTLE, AND NO PROMISE IN IT** (`D-208` /
/// `AN-1`). **The delivered set's returns are already values — none is a thenable, or `deliver` would have taken the
/// settle below — so they are marked fulfilled here and handed to the same `returnedValues` reader the awaited arm
/// uses.** **No `Promise`, no `await`, no `Thenable` and no scheduler is built or read**: the list is a local index
/// loop and the object is one fresh record. **`failures` is the frozen empty constant**: a synchronous throw leaves
/// `deliver` as a throw and never reaches this arm, so no rejection can be observed here.
function syncSettle(invoked) {
  const settled = [];
  for (let i = 0; i < invoked.length; i += 1) {
    appendOwn(settled, { status: 'fulfilled', value: invoked[i].returned });
  }
  return { failures: BODY_FAILURES_EMPTY, settled, invoked };
}

/// **⟶ ADDED 2026-11-17 — `bodyFailures(invoked)`: THE SETTLE ITSELF, AND THE PLURALITY AS DATA**
/// (`contract.md §3`'s own row; `design.md §3` steps `(5)`, `§5`'s *"the plurality — confirmed, with one correction to
/// `D-138`'s claim"*).
///
/// **ONE `Promise.allSettled` OVER THE STARTED INVOCATIONS' RETURNED VALUES, AND NOTHING ELSE IS WAITED FOR** —
/// **no timer, no queue, no flush boundary and no scheduler is minted anywhere** (`D-131` item 4: a timer is a
/// scheduler) — **and the outcome count equals the started count because the list it walks is `deliver`'s own**
/// (`PIN-9`: *"the answer resolves after the last settlement and after no other event"*).
///
/// **ITS ANSWER IS A MAP KEYED BY HANDLE — ONE ENTRY PER REJECTING BODY, `{status, message, address}`** (`design.md
/// §5`: *"Each entry is `{status, message, address}`"*; `D-138`'s plurality: *"`N` rejections become `N` entries and
/// no rule is owed for *which one crosses*, because none is dropped"*). **`status` IS RANK `23`'S OWN NAME, USED AND
/// NEVER MINTED, RENAMED OR WIDENED** (`D-137` item 5; `D-149` item 1: *"rank `23` `ListenerBodyRejected` is USED
/// here and neither minted, renamed nor widened, and no rank `24` exists"*) · **`message` is the generator's own
/// sentence** — `"<address> was refused by a listener body that rejected, a fired listener body's rejection refuses
/// the act that fired it"` — rendered over **the watched address's spelling** (`D-137` item 5: *"ITS SUBJECT is the
/// WATCHED ADDRESS'S SPELLING — the address whose triggering fired the body"*) · **`address` is the binding's own
/// address, off the pair `deliver` read at `:157`**.
///
/// **THE REJECTION'S OWN REASON IS NEVER READ, STORED OR RENDERED** (`PIN-5`; `D-137` item 5: *"the sentence declares
/// what crossed and not what the body rejected with"*; `D-58`'s retained-data bound): the settled result's `reason`
/// member is not touched on any arm and nothing of it reaches the entry — so no throwable crosses as itself, and this
/// is **not** a catch-and-report (`DD-23`'s *"not caught, not retried, not reported"*: the package catches nothing and
/// reports through its own answer's datum).
///
/// **NO ORDER IS ASSERTED AMONG THE ENTRIES** (`PIN-3`; `DD-22`). A JS object's own string keys are read in insertion
/// order, so the ARRIVAL order is legible at `Object.keys(failures)` — **and no clause promises it and no drive may
/// assert it** (`design.md §5`'s one correction to `D-138`). **THE KEYS ARE THE HANDLES**: a body that settled
/// fulfilled is not in the map, an absent handle is not in it, and the per-handle value map `U-08` owes is a
/// different datum read off this same list at this same instant (`contract.md §8`).
///
/// **AN EMPTY MAP IS THE ONE FROZEN CONSTANT** (`state.mjs`'s `BODY_FAILURES_EMPTY`): `{}` here means *"this settle
/// found no rejection"*, it carries no client data, and it is **the same value the receipt's accessor answers where
/// no settle ran at all** — `D-58`'s bound is a retained LIST and there is none here (`design.md §5`, on
/// `defineResolutionLog`'s precedent for `[]`).
async function bodyFailures(invoked) {
  // **THE RETURNED VALUES ARE COLLECTED BY A LOCAL INDEX LOOP AND APPLIED BY NOTHING ELSE** (`contract.md §2.1` item
  // `(1c)(i)`'s form): no `.map`, no spread and no iterator reaches a mutable prototype, and the list is fresh.
  const answered = [];
  for (let i = 0; i < invoked.length; i += 1) appendOwn(answered, invoked[i].returned);
  const settled = await Promise.allSettled(answered);
  let failures = BODY_FAILURES_EMPTY;
  for (let i = 0; i < settled.length; i += 1) {
    if (settled[i].status !== 'rejected') continue;
    const entry = invoked[i];
    // **THE MAP IS MINTED AT THE FIRST REJECTION AND NEVER BEFORE**, so a settle that found none answers the frozen
    // constant and no mutable empty ever reaches a caller's record.
    if (failures === BODY_FAILURES_EMPTY) failures = {};
    const spelled = Array.isArray(entry.address) ? addressSpelling(entry.address) : '';
    // **THE ROW IS AN OWN-PROPERTY DEFINE AND NOT AN ASSIGNMENT** (`F8-2`'s write vector, read for a map): an
    // inherited accessor at the handle's own key would otherwise turn a lawful delivery's datum into a raw host
    // `TypeError`, and a handle a caller spelled as `__proto__` would move a prototype instead of adding a row.
    Object.defineProperty(failures, entry.handle, {
      value: {
        status: 'ListenerBodyRejected',
        message: `${spelled} was refused by a listener body that rejected, a fired listener body's rejection refuses the act that fired it`,
        address: entry.address,
      },
      enumerable: true,
      writable: true,
      configurable: true,
    });
  }
  // **⟶ AND THE ANSWER IS THE SETTLE'S TWO DATA, 2026-11-17 — THE FAILURE MAP UNMOVED, HANDED OUT WITH THE `settled`
  // LIST IT WAS COMPUTED FROM AND THE `invoked` LIST IT WAS COMPUTED OVER** (`contract.md §8`). **This is the one byte
  // of this function that moves, and it adds no wait and no settle**: the outcome count is still `invoked.length`
  // (`PIN-9`), the one `Promise.allSettled` above is still the only one, and `settledAnswer` is this answer's one reader.
  return { failures, settled, invoked };
}

/// **⟶ ADDED 2026-11-17 — `returnedValues(settled, invoked)`: THE DELIVERED SET'S SETTLED RETURN VALUES AS ONE MAP,
/// KEYED BY HANDLE** (`U-STOREROOM-08 RETURN-VALUES`; `D-149` item 2; `D-150` items 1–2; `contract.md §8`).
///
/// **`D-149` ITEM 2: *"the answer gains a datum keyed by handle, one entry per listener that RETURNED A VALUE"*** —
/// **and `D-148` item 1(c) fixes what an entry IS**: *"a body that returns `undefined` … does not pass back"*, so
/// **an `undefined`-returner contributes NO entry and its silence is the caller's to read**.
///
/// **IT READS THE FULFILLED HALF OF THE ONE SETTLED LIST AND NOTHING ELSE** — the same `settled` array `bodyFailures`
/// awaited and the same `invoked` list it walked; it awaits nothing, invokes nothing and builds no promise. **A result is
/// read for its value only where it FULFILLED**, so a rejected body never crosses as a value and its `reason` is never
/// read, stored or rendered (`D-137` item 5; `D-58`; `PIN-5`). **No order is asserted** (`PIN-3`; `DD-22`). **A row is an
/// own-property DEFINE and never an assignment** (`F8-2`'s write vector). **An empty map is `RETURNED_VALUES_EMPTY`**, the
/// one frozen constant, so no reader can tell *"no settle ran"* from *"the settle found no value"* (`D-150` item 2).
function returnedValues(settled, invoked) {
  let values = RETURNED_VALUES_EMPTY;
  for (let i = 0; i < settled.length; i += 1) {
    if (settled[i].status !== 'fulfilled') continue;
    const entry = invoked[i];
    const value = settled[i].value;
    if (value === undefined) continue;
    if (values === RETURNED_VALUES_EMPTY) values = {};
    Object.defineProperty(values, entry.handle, {
      value,
      enumerable: true,
      writable: true,
      configurable: true,
    });
  }
  return values;
}

// ⟶ MOVED 2026-10-18 (`RCA-8(g)`): deleteOp is deleted; its doc block and body are now the
// `delete` member's own (P-8; archive/p8-merge/2026-10-18/blocks/deleteOp.md).

// ⟶ MOVED 2026-10-18 (`RCA-8(g)`): rollback is deleted; its doc block and body are now the
// `rollback` member's own (P-8; archive/p8-merge/2026-10-18/blocks/rollback.md).



// ⟶ CARVED UP 2026-10-24 (`D-2`/`D-33`): `inDomainAddress` and `isLawfulListenerElement`, with their doc
// blocks, now live with the class decisions — see that part's marker. Nothing else left this region.
// ⟶ MOVED 2026-10-18 (`RCA-8(g)`): listen is deleted; its doc block and body are now the
// `listen` member's own (P-8; archive/p8-merge/2026-10-18/blocks/listen.md).

// ⟶ MOVED 2026-10-18 (`RCA-8(g)`): unlisten is deleted; its doc block and body are now the
// `unlisten` member's own (P-8; archive/p8-merge/2026-10-18/blocks/unlisten.md).

// ⟶ MOVED 2026-10-18 (`RCA-8(g)`): removeListener is deleted; its doc block and body are now the
// `removeListener` member's own (P-8; archive/p8-merge/2026-10-18/blocks/removeListener.md).

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════
// **⟶ ADDED 2026-10-29 — THE REGISTRATION'S OTHER SLOT: `D-69`'S HANDLE AND BODY, SPELLED ONCE.**
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════
//
// **`D-69`'S RULING, VERBATIM: *"It doesn't need to mint an inert listener body, it already should require a
// constraint function with a handle"*** (`strata/decisions.md`). **THE STORE'S REGISTRATION IS A HANDLE AND A
// BODY** — a listener carries `{handle, address, listener}`, a constraint carries `{handle, address, constraint}`
// — **and a pair HAS both**: its `id` is its handle (`D-29`) and its `constraint` is its body (`D-26`). **So
// `K-1` hands the registration what the pair already has, and the entry below admits EITHER body.**
//
// **WHY THE KIND IS A MEMBER OF THE ENTRY AND NOT OF THE STORE'S HOME.** The FUNCTION never crosses the boundary
// (`DD-15`), so the home (`src/store.rs`) holds `{address, handle}` and nothing else; a kind held there would be a
// SECOND COPY of a fact whose home is this registry — the class `D-65` condemned at its smallest scale (*"two places
// that must agree, and only one of them is authoritative"*). **THE ENTRY THEREFORE GROWS THE OTHER SLOT**: one entry
// per handle — the same shape for both kinds — whose `kind` member says whether `fn` is a listener's body or a
// constraint's. **THAT IS THE CHOICE THIS PASS TAKES, AND THE REASON IT BEATS A THIRD REGISTRY: one handle names ONE
// registration** (`D-29`), so a second map would be a second population route for the same identity.
//
// **WHAT THE KIND DECIDES, AT THE TWO PLACES THE TWO KINDS PART COMPANY** — and nowhere else:
//   * **`deliver` skips it** (`D-69`: *"an element whose handle is a constraint's `id` is asked; a listener's is
//     delivered"*), so a pair's own body is never invoked as a listener with the triggering address;
//   * **`listenerStandingAt` does not read it as a listener** (`D-24`'s same-kind overwrite must stay lawful at a
//     held pair, and `D-25`'s cross-kind refusal must stay pointed at a LISTENER's handle).
//
// **THE CHANNEL IS THE SEVENTH-BESIDE DEVICE EVERY KERNEL→ENTRY FACT USES** (`TERMINAL_ARM`, `COMMIT_SCOPE`,
// `EXTERNAL_CALL`, `FORGET_PAIR`): `kernel-registration.mjs` may not import this file (`kernel-surface.md §1` item
// 1's empty import footprint) and this file may not import it, **so both sides spell the same `Symbol.for` key and
// the install is once per instance** (`§4.2` item 4). **IT IS INVISIBLE TO `Object.keys` AND TO
// `Object.getOwnPropertyNames`**, so the product's declared FOURTEEN own members are unmoved and no census moves
// (`A117` (D6)).
const REGISTER_BODY = Symbol.for('provident-storeroom.register-body');

/// **THE INSTALL, CALLED ONCE BY `storeCreate`** — the channel `K-1` reaches with the pair's own body. **IT TAKES
/// THREE POSITIONS AND MINTS NOTHING**: the handle `listen` just wrote, the caller's function, and the kind the
/// entry is to carry.
///
/// **AN ENTRY THE HANDLE NAMES NOTHING FOR IS LEFT UNTOUCHED** — a store this package did not build, or a handle a
/// caller has withdrawn between the two acts, has no slot to fill, and a registration that installed a body into a
/// map nobody reads would be the seam this channel exists to avoid. **IT RE-TAKES THE ENTRY'S `off`** (`register`'s
/// own rule: *"`register(handle, listener)` CLEARS `off` AND INSTALLS THE FUNCTION"*, `P: docs/pending.md · P-5`,
/// part (b)), because a body that is present is a body that fires.
export function installRegistrationSeam(instance, state) {
  if (typeof instance[REGISTER_BODY] === 'function') return;
  Object.defineProperty(instance, REGISTER_BODY, {
    value: (handle, body, kind) => {
      const entry = state.registry.get(handle);
      if (entry === undefined) return undefined;
      entry.fn = body;
      entry.off = false;
      entry.kind = kind;
      return undefined;
    },
    writable: true,
    enumerable: false,
    configurable: true,
  });
}

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════
// **⟶ ADDED 2026-11-01 — THE INTERNAL ROUTE: THE MEMBER'S POST-TEST BODY, ITS ONE SYMBOL-KEYED CHANNEL, AND
// THE `D-99` ANSWERED CLAUSE'S *"THE KERNEL'S ACT IS ITS OWN"* SPELLED AT THE BYTES (`C-17`, §9.2).**
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════
//
// **`D-99`'S ANSWERED CLAUSE, VERBATIM: *"Route reading — the kernel's act is its own (Recommended)"*.** So
// **the kernel's own store-side registration DOES NOT PASS THROUGH THE CALLER-FACING TEST AT ALL**: the
// cross-kind test (`B-6`) lives on the CALLER's member `listen` and on the caller's member `register` (`B-5`),
// and what the kernel reaches is the member's POST-TEST body, extracted here by name and called by both sides.
// **THE STORE'S ONE VERB IS UNMOVED AND IS REACHED ONCE, BY BOTH CALLERS** (`entryOf().listen`, the same entry
// call at the same two positions with the same encoded set and the same `carryRefusal` wrapper), so **the store
// gains no verb, no arm, no kind and no test** (`D-99` item 1, honoured by construction rather than by
// restraint), and **what the route SKIPS is the CALLER's tests over the CALLER's arguments** — the handle's
// class test and the set's member/domain walk, which `K-1` has already taken at its own channel (i)
// (`inDomainAddress`, `inDomainId`, `typeof constraint === 'function'`). **The tree already contains this exact
// shape and declares it lawful at a neighbouring site** (`registerOn`'s re-install reaches `entryOf().listen.call`
// directly, and its own clause states *"no second route installs a store entry"*); **the internal route is that
// sentence generalised from one act to the kernel's.**

const LISTEN_ROUTE = Symbol.for('provident-storeroom.listen-route');

/// **⟶ AND THE REGISTRATION'S OWN SAVE CHANNEL, 2026-11-02 — `D-106` ITEM 3'S FIRST ARM.**
/// **THE REGISTRATION'S CLOSE OWES A SAVE THAT THE TERMINAL ARM'S GATE NEVER REACHES** (`kernel-registration.mjs`
/// passes neither the terminal arm nor `deliver`), so the close names the last `file`-tier op its route landed to
/// this channel **and the channel performs THE SAME `commitFile` FRAME THE TERMINAL ARM PERFORMS** — one save
/// path in the tree, two callers of it. **A `Symbol.for`-keyed own property, `enumerable: false`, invisible to
/// `Object.keys` and to `Object.getOwnPropertyNames`**, so the product's declared FOURTEEN own members are
/// unmoved (`A117` (D6)) — the device `REGISTER_BODY` and `LISTEN_ROUTE` above already use, and neither the
/// kernel nor this file imports the other.
const REGISTRATION_SAVE = Symbol.for('provident-storeroom.registration-save');

/// **THE ONE COPY OF A CALLER-SUPPLIED ADDRESS'S SEGMENTS — `D-35`'s READ HALF, MOVED HERE 2026-11-01 WITH THE
/// BODY THAT IS ITS ONLY READER.** `listen(handle, addresses)` hands the SET, and each member of it is THE
/// CALLER'S OWN ARRAY, so the two `addresses[i].slice()` sites the extracted body carries took
/// `Array.prototype.slice` OFF A MUTABLE PROTOTYPE at the moment of the call: a caller who deleted `slice`
/// turned a LAWFUL `listen` into the raw host `TypeError` *"addresses[i].slice is not a function"* — a raw host
/// object out of a lawful call, which `surface.md §2.5` item 5 (e) files as a FINDING — and one who forged it
/// made the package's own home mirror record an address the store never received, MEASURED as a wrong value out
/// of a lawful `addConstraint` + `constraints()`. **THE FORM IS THE CONTRACT'S OWN**
/// (`docs/specs/storeroom-json-crossing/contract.md §2.1` item `(1c)(i)` and item `(1)`(c)): a local index loop
/// over the array's own exotic `length` and its own indices, appending by `appendOwn` — the same helper every
/// other append on these paths already takes. **NO ANSWER MOVES**: the same segments in the same order, in a
/// FRESH array, exactly as the `slice` produced.
/// **ONE MEMBER OF A HANDED VALUE, READ AS AN OWN DATA PROPERTY OR NOT AT ALL** — `[[GetOwnProperty]]`'s
/// answer, taken through `Object.getOwnPropertyDescriptor`, which consults no prototype chain. It is the same
/// reading `refusal.mjs`'s own-member helper takes and `constraints.mjs`'s `ownDataMember` spells at the
/// reversal's delivery, repeated here because this file imports neither.
function ownDataMember(value, name) {
  if (value === null || typeof value !== 'object') return undefined;
  const descriptor = Object.getOwnPropertyDescriptor(value, name);
  if (descriptor === undefined || !Object.hasOwn(descriptor, 'value')) return undefined;
  return descriptor.value;
}

function copySegments(address) {
  const copy = [];
  for (let i = 0; i < address.length; i += 1) appendOwn(copy, address[i]);
  return copy;
}

/// **THE MEMBER'S POST-TEST BODY, EXTRACTED BY NAME — `index.mjs:806`–`:863`'s bytes, moved here with no logic
/// changed** (`C-17` (i)). **THE CALLER'S `listen` AND THE KERNEL'S REGISTRATION BOTH CALL THIS FUNCTION, AND
/// THE TWO DIFFER BY EXACTLY THE TESTS THE CALLER OWES.**
///
/// **EACH OF ITS FIVE STEPS IS A FACT ANOTHER MEMBER READS, WHICH IS WHY "BESIDES THE STORE CALL" IS NOT
/// DECORATION** (§9.2 (iii)):
///   1. **THE ADDRESS ENCODE**, in the caller's own order — one encoded address per set member, the whole set
///      and never a delta (`PAR-HL-2`).
///   2. **THE ONE STORE ACT**, through the SAME `carryRefusal` wrapper, so the store's own refusal crosses
///      unconverted exactly as it does today.
///   3. **THE PACKAGE'S HOME MIRROR** — the purge by handle and the N-row install. `unlisten` reads these rows
///      to find the row it withdraws, `removeListener` likewise.
///   4. **THE ENTRY'S REGISTRY RESERVATION** — `{fn: undefined, off: true, addresses}`, each address copied by
///      `copySegments`. **IT IS LOAD-BEARING THREE TIMES**: `installRegistrationSeam` leaves an entry the handle
///      names nothing for UNTOUCHED, so a route that skipped the reservation would STRAND every pair's body;
///      `register`'s entry-membership test is what makes `register('<pair id>', fn)` reach `B-5`'s cross-kind arm
///      rather than the *"this instance holds no listener entry"* arm; and `unlisten('<pair id>')` would answer
///      the no-op success instead of withdrawing.
///   5. **THE ANSWER** — `return handle`, which `D-22` makes `listen` answer and which `K-1` ADOPTS, so the
///      adoption point (`store.listen(addr) === K-1` by reference equality) is byte-unmoved.
///
/// **THE RECEIVER IS PASSED AND IS NEVER INVENTED**: for a member call `receiver === this`; for the kernel's
/// route `receiver === instance === state.receiver`, the one object `isStoreReceiver` compares against — so the
/// store act reaches the store the caller names and no second store is addressed. **A DETACHED `listen` IS
/// UNMOVED**: it passes its own `undefined` receiver through exactly as today, because this extraction adds
/// **no class test** (`listen` is not one of the members that takes the receiver arm).
///
/// **AND THE ROUTE TAKES NO COMMIT** (`C-17` (v), DECIDED): the member's `openCommit`/`closeCommit` bracket
/// stays with the MEMBER, and every path the kernel's route runs is inside a surface act whose window is
/// already open — `addConstraint`, `constraintOn` and the construction's own `storeCreate` — where a nested
/// `openCommit` today JOINS and takes no observable action. **The kernel's act is not a surface act and the
/// window belongs to the caller's act.**
export function listenOn(receiver, state, handle, addresses) {
  // ── THE ONE STORE ACT: PURGE, THEN INSTALL, INSIDE THE STORE'S OWN VERB ───────────────────────────────
  // The set crosses AS ENCODED ADDRESSES, one per member, in the caller's own order (`PAR-HL-2`'s referent:
  // the whole set and never a delta).
  const encoded = [];
  for (let i = 0; i < addresses.length; i += 1) {
    appendOwn(encoded, encodeAddress(addresses[i], 'second argument', 'second argument'));
  }
  carryRefusal(() => entryOf().listen.call(receiver, handleWire(handle), encoded), [handleWire(handle)]);
  // ── THE PACKAGE'S OWN HOME MIRROR ────────────────────────────────────────────────────────────────────
  // **THE MIRROR'S COLUMN IS THE CALLER'S OWN HANDLE AND NOT A TOKEN** (`identity-and-domain.md §1` item 2
  // (ii)), and **THE PURGE REACHES IT**: every row the handle named is dropped before the set's own rows are
  // recorded, which is the same wholesale assignment the store performed (`listen-verb.md §3` item 1's four
  // structures). **THE `some(key)` GUARD IS GONE WITH `first_at`** (`P: docs/pending.md · R-B1`, deletion
  // part (b)): with the idempotence deleted the mirror records one row per address in the act's own set, so
  // N addresses answer N rows for ONE handle (`listen-verb.md §6` item 4 (iv)).
  state.home = state.home.filter((row) => row.handle !== handle);
  for (let i = 0; i < addresses.length; i += 1) {
    // **⟶ AND THE MIRROR'S COPY IS `copySegments`, NOT `addresses[i].slice()`** (`D-35`'s read half,
    // 2026-10-26 — see the function's own clause above; the caller's array is the receiver either way and
    // the answer is the same fresh segment list).
    appendOwn(state.home, { key: homeAddressKey(addresses[i]), address: copySegments(addresses[i]), handle });
  }
  // ── THE ENTRY'S FIRST STATE: RESERVED ────────────────────────────────────────────────────────────────
  // ***"`listen` WRITES THE ENTRY WITH `off` SET — the reservation"*** (`P: docs/pending.md · P-5`, the
  // entry-shape ruling; `contract.md §2.2` item 5 (a); `identity-and-domain.md §2` item 5). **AN ENTRY WITH
  // NO FUNCTION IS NOT A LAWFUL VALUE, so the state `listen` creates is an entry that EXISTS AND IS OFF** —
  // which is exactly what the ruling provides. **AND A REPEATED `listen` RE-RESERVES THE ENTRY**: it is a
  // purge then a fresh reservation, never a fast path (`P: docs/pending.md · (R1)`, its own closing
  // sentence; `contract.md §2.2` item 3).
  // **⟶ AND THE SET'S COPY IS A LOCAL INDEX LOOP, NOT `Array.prototype.map` — 2026-10-24 (`contract.md §2.1`'s
  // clause of that date on `F8-2`, items `(2a)`–`(2c)`, arm `(xix)`, cell `JC-TC-65`).** This position is the
  // one the kernel's registration reaches, so the `.map` that stood here
  // threw `TypeError: addresses.map is not a function` OUT OF A LAWFUL `storeCreate` under a caller's
  // `delete Array.prototype.map` — a raw host object crossing the boundary, which `§2.5` item `5 (e)` files as
  // a FINDING. **IT IS THE SAME PRECEDENT `encodeConstraints` ALREADY FOLLOWS** (the fourth key's own walk:
  // *"a LOCAL INDEX LOOP, NOT `Array.prototype.map`"*), and the bytes, the order and the fresh-array-per-member
  // copy are unmoved. **THE `slice` IS THE ELEMENT'S AND NOT THE SET'S**: it copies one ADDRESS's segments, so
  // the registry row's set is the fresh list this loop builds.
  const standingSet = [];
  for (let i = 0; i < addresses.length; i += 1) {
    // **⟶ THE REGISTRY ROW'S SET TAKES THE SAME `copySegments`** (`D-35`'s read half, 2026-10-26): the
    // element is the caller's address array, so its `slice` was a mutable prototype's member.
    appendOwn(standingSet, copySegments(addresses[i]));
  }
  state.registry.set(handle, {
    fn: undefined,
    off: true,
    // **THE SET THE LAST `listen` GAVE THE HANDLE** — the referent `PAR-HL-2` names (*"the set of addresses the
    // handle stands at after this act — the whole set, never a delta"*), and the one datum `register` reads to
    // re-install a reserved entry's store side.
    addresses: standingSet,
  });
  // **⟶ AND IT ANSWERS THE HANDLE IT WATCHES UNDER — `D-22`'s `void → Handle`, 2026-10-24.** *"Listen should
  // return the handle on success, or error message on fail."* **A SUCCESS SIGNAL THAT CARRIES THE
  // IDENTITY, AND NOT AN ECHO TO BE SUPPRESSED**: the value the caller spelled is the identity the store
  // holds for that entry, and it is what `K-1` ADOPTS (`store[LISTEN_ROUTE](id, set)`), which is
  // what `kernel-surface.md` declared all along — *"adopted, never minted by the kernel"*.
  return handle;
}

/// **THE INSTALL, CALLED ONCE BY `storeCreate`** — the channel `K-1` reaches instead of the caller's member.
/// **IT TAKES THE `Symbol.for` KEY AND THE INSTANCE'S OWN STATE, AND IT MINTS NOTHING**: no member of the
/// product (`Object.defineProperty` at `enumerable: false` is invisible to `Object.keys` and to
/// `Object.getOwnPropertyNames` — `A117` (D6)), no kernel item, no record member.
///
/// **WHERE IT IS INSTALLED IS DECLARED AND IT IS NOT WHERE THE OTHER CHANNEL IS** (`C-17` (iv)): at
/// `index.mjs`'s `state.receiver = instance` neighbourhood, **BEFORE the construction's batch arming walk**, so
/// a pair armed by `cfg.constraints` is not the one kernel registration still passing through the caller's
/// wrapper. **An instance that carries no such channel answers nothing and is told nothing** (the family's own
/// absent arm, printed at `kernel-registration.mjs` for the body channel): **`storeCreate` installs it on every
/// instance it returns and installs it before the batch walk, so no drive in this tree reaches that arm.**
export function installListenRoute(instance, state) {
  if (typeof instance[LISTEN_ROUTE] === 'function') return;
  Object.defineProperty(instance, LISTEN_ROUTE, {
    value: (handle, addresses) => listenOn(instance, state, handle, addresses),
    writable: true,
    enumerable: false,
    configurable: true,
  });
}

/// **THE REGISTRATION'S SAVE, INSTALLED ONCE BY `storeCreate` — `D-106` ARM 1, 2026-11-02.** **IT TAKES ONE
/// POSITION, THE OP ID THE CLOSE NAMES, AND IT MINTS NOTHING**: no member of the product, no kernel item, no
/// record member, no op, no verb — `Object.defineProperty` at `enumerable: false` is invisible to `Object.keys`
/// and to `Object.getOwnPropertyNames` (`A117` (D6)), exactly as the channels beside it.
///
/// **ITS BODY IS THE STORE'S ONE SAVE FRAME AND NOTHING ELSE** — `commitFile(state.receiver, opId)`, the frame
/// `delivery.mjs:826` already calls for a write's save (`state.mjs`'s `commitFile`, which the tree's own reason
/// for existing is that there is ONE save path and not two). **IT ANSWERS `undefined` ON EVERY ARM**: a call
/// with no position, or with a position that is not a non-empty string, does nothing and throws nothing, and a
/// store's own refusal crosses from `commitFile` unconverted.
///
/// **WHERE IT IS INSTALLED IS `index.mjs`'s `installListenRoute` NEIGHBOURHOOD AND NOT THE TWO LATER SEAMS**
/// (`PIN-3` (ii)(d)): the construction's batch arming walk runs BEFORE both of them, so a channel installed
/// there would leave a `storeCreate` carrying `cfg.constraints` — and a boot carrying them — with no route to
/// the save.
export function installRegistrationSave(instance, state) {
  if (typeof instance[REGISTRATION_SAVE] === 'function') return;
  Object.defineProperty(instance, REGISTRATION_SAVE, {
    value: (opId) => {
      if (typeof opId !== 'string' || opId.length === 0) return undefined;
      // **⟶ AND THE INSTANT'S SAVE TAKES THE TERMINAL ARM'S OWN BRANCH FROM 2026-11-17 — `D-133` ITEM 3, AND THE DEFECT
      // THE DEMO FOUND.** **`D-133` item 3, verbatim: *"the store's own writer is NOT USED"*** — and until this line the
      // registration instant was the ONE path where it still was, so **a seeded `saveCall` store whose constraint landed a
      // `file`-tier repair could not be constructed at all**: the store's writer answered rank `15` `FileCommitFailed` on a
      // path-less register, unwound the repair, and the caller's saver — which would have succeeded — was never reached
      // (measured; the discriminator is exactly `saveCall` ∧ a `file`-tier write, since the same repair at `mem` tier and
      // the same repair on a `filePath` store both stood).
      //
      // **THE BRANCH IS THE TERMINAL ARM'S AND IT IS TOLD BY ONE VALUE**: `state.saveCall` is `null` exactly where the caller
      // supplied none, so the `file` arm keeps today's bytes byte-for-byte and the `saveCall` arm performs the export, the
      // caller's function and the verdict entry — the same three acts, in the same order, in the same `§2.11` clause 2
      // position, before any body of the instant's delivered set.
      if (state.saveCall === null) {
        commitFile(state.receiver, opId);
        return undefined;
      }
      saveAtRegistration(state, opId);
      return undefined;
    },
    writable: false,
    enumerable: false,
    configurable: false,
  });
}

/// **⟶ ADDED 2026-11-06 — THE REGISTRATION INSTANT'S OWN DELIVERY, INSTALLED ONCE BY `storeCreate`**
/// (`D-125` item `1`; `PIN-2`, `PIN-6`; `kernel-registration.mjs`'s `REGISTRATION_DELIVER`, spelled from that
/// side). **THE RULING, VERBATIM: *"Wherever a repair runs, the listeners its write fires are delivered —
/// `storeCreate`, a boot over an existing `filePath`, `addConstraint`, and a re-arm — after the constraints pass,
/// after the save, in `D-117`'s order, instant for instant, with no delivery on a refusing arm."***
///
/// **THE SET IS THE STORE'S OWN `triggered`** — `PIN-6` (ii): the `WriteRecord` member the repair's write
/// answered, which is *"the very record `write` answers"* — and **the kernel hands it over at the close's
/// PASSING arm, after the save** (`kernel-registration.mjs`'s `closeRegistrationAttempt`). **THE ONE ARGUMENT IS
/// THE REPAIR'S OWN OP ADDRESS** (`PIN-6` (iv)), which the route carries beside the set.
///
/// **ONE INVOCATION PER DISTINCT HANDLE ACROSS THE WHOLE DELIVERY, NOT ONE PER SET** (`PIN-6` (iii); `D-125`
/// item `1`'s *"once per distinct handle"*): the running handle list is held ACROSS the calls — **the reversal's
/// own mechanism**, `constraints.mjs:3009`–`:3037`'s `deliver(state, owed, triggeringAddress)` per leg with the
/// list carried between them — and `deliver`'s own interior rules (`:156`–`:183`'s snapshot and dedupe,
/// `:188`–`:208`'s one invocation) are UNMOVED. **AN EMPTY SET IS A COUNT OF ZERO AND NOT SILENCE** (`PIN-6`
/// (v); `Q-12`): a registration that landed nothing reaches this channel with an empty list and delivers
/// nothing, which is the declared observable and not an absence.
///
/// **AND A FIRED BODY'S THROWABLE IS NOT RAISED FROM THIS FRAME** (`PIN-10`, `Q-13`): *"the throw pre-empts the
/// answer and the standing stands"*, so the throwable is CAUGHT HERE and recorded on the package's own state —
/// `state.listenerFailure`, a value of the package's state and not a member of any record — and **the ACT that
/// called the registration converts it into rank `21` `ListenerBodyThrew` before it answers**. That is what keeps
/// the pair standing, the save standing, the attempt closed, and every other registration of the same act
/// untouched. **NO ROLLBACK COMPOSES, NO WITHDRAWAL IS DECLARED AND THE KERNEL'S OWN CATCHES ARE NEVER REACHED**
/// — a throw from here would have crossed the kernel's body-throw frames and converted into ranks this instant
/// does not declare.
const REGISTRATION_DELIVER = Symbol.for('provident-storeroom.registration-deliver');

/// **THE INSTALL, CALLED ONCE BY `storeCreate`** — beside the two channels above and for their reason: the
/// registration's close reaches the entry's delivery by a `Symbol.for` key, the two modules do not import each
/// other, and `Object.defineProperty` at `enumerable: false` is invisible to `Object.keys` and to
/// `Object.getOwnPropertyNames`, so the product's declared own member set is unmoved (`A117` (D6)).
export function installRegistrationDelivery(instance, state) {
  if (typeof instance[REGISTRATION_DELIVER] === 'function') return;
  Object.defineProperty(instance, REGISTRATION_DELIVER, {
    value: (owed) => registrationDelivery(state, owed),
    writable: true,
    enumerable: false,
    configurable: true,
  });
}

/// **THE CHANNEL'S BODY — THE PASSING CLOSE'S ONE CALL, ANSWERED AS `undefined` ON EVERY ARM.**
///
/// **`state.registrationDelivery` SAYS WHICH INSTANT IS SPEAKING, AND THAT IS WHY IT IS READ FIRST.** The
/// creation and a boot are the SAME construction act at the same byte (`F-3`, `D-90` (5)), and THEIR delivered
/// set is `PIN-6` (i)'s — the ADOPTED set ∩ the addresses that resolve — which `storeCreate` delivers itself
/// after the listeners are armed. **So this channel is silent while the construction is the act in hand** and
/// speaks at the two single-pair routes alone, where `PIN-6` (ii) makes the set the repair's own `triggered`
/// (the entry sets the flag around `addConstraint` and `constraintOn`). **NO MEMBER IS MINTED**: the flag and the
/// failure slot are values of the package's own state, exactly as `legDelivery` already is.
function registrationDelivery(state, owed) {
  if (state.registrationDelivery !== 'triggered') return undefined;
  if (!Array.isArray(owed) || owed.length === 0) return undefined;
  const delivered = [];
  for (let leg = 0; leg < owed.length; leg += 1) {
    const one = owed[leg];
    if (one === null || typeof one !== 'object') continue;
    const elements = ownDataMember(one, 'triggered');
    const legAddress = ownDataMember(one, 'address');
    const call = [];
    if (Array.isArray(elements)) {
      for (let element = 0; element < elements.length; element += 1) {
        const carried = elements[element];
        if (carried === null || typeof carried !== 'object') continue;
        const handle = ownDataMember(carried, 'handle');
        if (handle === undefined) continue;
        let seen = false;
        for (let matched = 0; matched < delivered.length; matched += 1) {
          if (delivered[matched] === handle) {
            seen = true;
            break;
          }
        }
        if (seen === true) continue;
        appendOwn(delivered, handle);
        appendOwn(call, carried);
      }
    }
    if (call.length === 0) continue;
    try {
      // **THE ONE INVOCATION LOOP IS `deliver`'S AND NOT A SECOND ONE** (`surface.md §2.4` rules 1–3 read at
      // this instant): one call per leg, its set and its own triggering address, the running list held outside.
      deliver(state, call, legAddress);
    } catch (thrown) {
      // **THE THROWABLE IS THE ACT'S, NOT THIS FRAME'S** (`PIN-10`, `Q-13`): recorded once and handed on, and
      // the act converts it at rank `21` before it answers. **THE DELIVERY STOPS HERE** — the refusal pre-empts
      // the answer, so no later leg is delivered on an act that cannot answer.
      state.listenerFailure = { thrown, address: legAddress };
      return undefined;
    }
  }
  return undefined;
}

/// **THE REGISTRY'S OWN SITE AT THE PACKAGE'S BOUNDARY** (`surface.md §2.4` item 5): the caller's FUNCTION
/// for a handle, held by the package (`DD-15`) and invoked after the verb has returned (`docs/specs/storeroom-js/surface.md §2.7` item 2).
/// **`register` REPLACES, never fans out** (rule 2); a non-function `listener`, a `handle` THIS INSTANCE
/// never minted or adopted, a bare `string`, a blank token, `null`, `undefined`, a non-opaque value and an
/// ABSENT argument are EACH a refusal — **and NOTHING reaches the store in any of those cases.** **`unlisten`'s
/// NO-OP-SUCCESS reading does NOT extend here**, because a registration's argument is a member of the
/// registry's own key set and has no such arm.
///
/// **⟶ AND THE REFUSAL'S FORM IS THE SINGLE ONE — `surface.md §2.5` item 5 (g), THE OPERATIVE READING, WITH
/// ITS TERMS:** *"the registration site's refusal IS a rejection under `A76` and travels in THIS section's
/// single form, with its `status` drawn from the store's closed set — the store's own `AddressMalformed`,
/// whose declared trigger already covers 'a present argument outside its domain' and 'an absent required
/// argument' — and its `message` generated as clause (d) declares."* **SO THIS SITE NO LONGER THROWS A BARE
/// `TypeError`:** the `TypeError` is *"the SHAPE the site was declared with at the bounded correction pass of
/// 2026-10-11"* (`parameter-semantics.md §2.12`'s second dated exception clause), its declared absence of
/// members *"was never a permission to MINT a status"*, and *"a `status` of `TypeError`, reached at the
/// addon's own boundary, is that finding and not a declared form, because the store's closed set holds no
/// such member"* — **the closed set is neither widened nor re-spelled here (`DD-40`), and this file mints no
/// status of its own.** **THE SITE, ITS DOMAIN, ITS TWO argument POSITIONS, ITS `undefined` RETURN AND ITS
/// REPLACEMENT ARM ARE UNMOVED**; only the refusal's form moved.
export function registerOn(state, handle, listener) {
  // docs/specs/storeroom-js/surface.md §2.5 item 5 (b): the ARGUMENT POSITION is the reason's conditional half, and it is named at each arm.
  if (typeof listener !== 'function') {
    boundaryReject(
      'AddressMalformed',
      targetSpelling(listener),
      `register's second argument is ${classSpelling(listener)}, and a registration's listener is a JS function`,
    );
  }
  // **⟶ AND THE HANDLE'S DOMAIN TEST IS A DIRECT MAP KEY CHECK, TAKEN AS A `typeof` READ AND A LENGTH READ
  // AND NOTHING MORE** (`P: docs/pending.md · P-6`, fork (g), verbatim: *"the function lookup is now a direct
  // map key check"*; `identity-and-domain.md §2` item 1). **EVERY ROW OF `§2.1` ITEM 5'S `register` COLUMN IS
  // THIS ONE ARM**: `null`, `undefined`/ABSENT, a non-string, a blank string, a well-formed string the store
  // never held, a FOREIGN instance's handle and a PRIOR SESSION's handle are each `AddressMalformed` — **the
  // `R-B4` reading, verbatim: *"`AddressMalformed` — the instance's domain is the domain"*** — and the
  // message names the argument's POSITION and its CLASS (`surface.md §2.5` item 5 (b); `A134`).
  if (!inDomainHandle(handle)) {
    boundaryReject(
      'AddressMalformed',
      targetSpelling(handle),
      `register's first argument is ${classSpelling(handle)}, and a registration's handle is a non-empty `
        + 'string this caller spells',
    );
  }
  if (!state.registry.has(handle)) {
    boundaryReject(
      'AddressMalformed',
      targetSpelling(handle),
      `register's first argument is '${handle}', and this instance holds no listener entry for it — a `
        + 'registration names a handle `listen` wrote or `cfg.listeners` adopted',
    );
  }
  // ── THE CONSTRAINT/LISTENER CONFLICT — ITS SEAT IS HERE, BEFORE THE REGISTRY IS TOUCHED ────────────────
  // **`B-5` — THE EXISTING REGISTER-SIDE CROSS-KIND REFUSAL, WHOSE *FORM* IS RECONCILED, 2026-10-24**
  // (`D-25`: *"Attempting to overwrite a listener with a constraint or vice versa is rejected"*).
  //
  // **THE TEST'S SEAT IS UNCHANGED AND LOAD-BEARING**: taken AFTER the handle's domain test and AFTER the
  // registry-membership test, and **BEFORE the registry write and BEFORE the re-install `listen`** — a refusal
  // leaves the registry, the home mirror and the store untouched. **NO STATE MOVES.**
  //
  // **WHAT MOVED IS THE FORM, AND THE GROUNDS ARE THE DECLARATION'S (§2.5):** the bytes that stood here threw
  // `withEmptyLog(new TypeError(…))` — **a `TypeError` carrying `log: []`, which is neither the one plain
  // `{status, message, log}` form the surface declares for every refusal nor a bare `TypeError`.** *(i)* **One
  // member function cannot print two failure forms**: the arm sits between two `boundaryReject` calls, and a
  // caller's single `catch` saw an object WITH `status` on nine of `register`'s ten arms and WITHOUT one on the
  // tenth. *(ii)* The surface's own header calls a `TypeError` thrown by any store-reaching verb **a finding**
  // (`index.d.ts:542`–`:552`; the battery cell `a127_no_store_reaching_verb_throws_the_class_test_form`), and
  // `register` **is** a store-reaching member on its re-install arm. *(iii)* **The class-test form belongs to
  // OUTSIDE VALUES of a position**, and a handle that names another kind's registration is **in** its
  // position's domain and outside the instance's domain **for that kind**.
  //
  // **SO: the surface's one plain thrown object, `AddressMalformed`, and the message unchanged in content** —
  // the package's own text naming BOTH SIDES (`contract.md §2.3` item 9 (iii)), rendered through
  // `boundaryReject` exactly as the three arms directly above it already are.
  //
  // **⟶ AND THE PREFIX EXEMPTION IS DELETED, NOT MOVED — `D-22` item 2 and §2.5 item 3.** The six-line comment
  // that stood here declared the kernel's own entry to be the handle it spelled (`constraint@<JSON address>`)
  // and EXEMPTED that whole prefix from this test so the kernel could arm its own `noopListener`. **Under
  // `D-22` the kernel's handle is no longer a reserved spelling — it is the caller's own `id` — and under
  // `D-25` the kernel REGISTERS NOTHING (*"so nothing needs to get past the test"*), so the exemption and its
  // `KERNEL_HANDLE_PREFIX` constant have no subject and `Q2`'s hazard dissolves with its cause.**
  //
  // **⟶ AND TWO SENTENCES OF THIS BLOCK ARE RE-DERIVED 2026-11-01 (`D-98`; `D-99`'s ANSWERED clause), in the
  // project's annotate-beside spelling — they stand above and are read THROUGH this clause.** ***"the message
  // unchanged in content"* IS WITHDRAWN:** the generated half is now the store's own QUALIFIED
  // `AddressMalformed` arm, selected by the closed `'handle'` token (§3.3, §3.6), and the clause half names the
  // pair's `id` and the rule's re-spelt sentence — *"a listener and a constraint do not share one handle"*
  // (§3.4) — with **no address anywhere in it**. ***"under `D-25` the kernel REGISTERS NOTHING"* IS WITHDRAWN
  // TOO:** the kernel does register, and it registers through its OWN ROUTE (`LISTEN_ROUTE`, §9.2), which never
  // reaches this test — so the paragraph's point (the prefix was a seam and it is DELETED rather than moved)
  // stands, and what replaced the exemption is a route and not a narrower exemption.
  //
  // **⟶ RE-DERIVED 2026-11-01 (`D-98`, verbatim: *"A constraint and a listener can share an address, as can
  // multiple constraints/listeners. The restriction is that a listener and a constraint cannot have the same
  // *handle*."*).** **THE ADDRESS ARM IS DELETED, AND `constraintAtAnyAddress` IS DELETED WITH IT** (§1.1): its
  // subject was the ADDRESS-SET MEMBERSHIP, which `D-98` (i) declares LAWFUL, and its only caller was this one
  // line. **WHAT STANDS IS THE HANDLE**, read by the SAME helper `B-6` reads so the two arms cannot disagree
  // again (`C-1`, `C-16`): a carried pair whose `id` equals the handle, and nothing else. **NO EXEMPTION IS
  // REACHABLE HERE** (`C-2` is deleted with `D-99`'s ANSWERED clause): `B-5` is a caller's act, and the kernel's
  // own re-listing does not pass this test at all because it does not come through this member (§9.2).
  const conflicted = constraintOverwrittenByListen(state, handle);
  if (conflicted !== null) {
    boundaryReject(
      'AddressMalformed',
      conflicted.id,
      `register refuses: the constraint pair '${conflicted.id}' keeps that handle, and a listener and a `
        + 'constraint do not share one handle',
      undefined,
      'handle',
    );
  }
  // **⟶ AND A RESERVED ENTRY IS RE-ARMED BY RE-INSTALLING ITS STORE SIDE** — *"the entry EXISTS with `off`
  // set; `register(h, fn)` SUCCEEDS and re-arms it"* (`identity-and-domain.md §3` item 2 (i); `contract.md
  // §3` `S-6`; `listen-verb.md §4`'s transition `1 → 2`).
  //
  // **`unlisten` WITHDREW THE STORE'S ENTRY AND KEPT THE MAP ENTRY, so `register` puts the store side back**
  // — at **the addresses THE ACT OF `listen` LAST GAVE THE HANDLE**, which the entry itself carries. **THAT IS
  // THE ONLY PLACE THE SET CAN BE READ FROM ONCE `unlisten` HAS CONSUMED THE MIRROR ROWS** (`identity-and-
  // domain.md §4` item 5's `Map<handle, {fn, off}>` is the one map; the mirror's rows are the store's own and
  // a withdrawal removes them). **THE RE-INSTALL GOES THROUGH `listen`, the ONE creation act** (`P:
  // docs/pending.md · P-5`'s boot ruling read as the one creation path; `listen-verb.md §6` item 1), so no
  // second route installs a store entry.
  //
  // **WHERE THE HANDLE STANDS AT NO ADDRESS — an entry whose set was emptied by `listen(h, [])` — there is
  // nothing to re-install and the act is the map write alone.**
  const standing = state.registry.get(handle).addresses;
  if (standing.length > 0) {
    // **THIS SITE HAS NO CALLER'S `this` AND MUST NOT INVENT ONE**: `registerOn` is the PACKAGE'S OWN
    // internal path, reached from `register` and from the construction's constraint batch, so the store it
    // addresses is the one THIS ENTRY ALREADY HOLDS — `state.receiver` — and not a receiver a caller
    // supplied. **THAT IS THE SAME OBJECT THE PUBLIC MEMBERS HAND WHEN THE CALL IS A MEMBER CALL**, so the
    // re-install reaches the store the caller's object names and no second route installs a store entry.
    // **THIS SITE HAS NO CALLER'S `this` AND MUST NOT INVENT ONE**: `registerOn` is the PACKAGE'S OWN
    // internal path, reached from `register` and from the construction's constraint batch, so the store it
    // addresses is the one THIS ENTRY ALREADY HOLDS — `state.receiver` — and not a receiver a caller
    // supplied. **THAT IS THE SAME OBJECT THE PUBLIC MEMBERS HAND WHEN THE CALL IS A MEMBER CALL**, so the
    // re-install reaches the store the caller's object names and no second route installs a store entry.
    entryOf().listen.call(state.receiver, handleWire(handle), standing.map((address) => encodeAddress(address, 'first argument', 'first argument')));
    state.home = state.home.filter((row) => row.handle !== handle);
    for (const address of standing) {
      appendOwn(state.home, { key: homeAddressKey(address), address: address.slice(), handle });
    }
  }
  // **⟶ THE REGISTRATION PATH DOES NOT STOP ADDRESSING A STORE; IT RESOLVES ONE A DIFFERENT WAY**
  // (`js-unwrap.md §4`'s successor sentence). **`register` IS REACHED AS A MEMBER OF THE STORE OBJECT THE
  // PACKAGE RETURNED, so the receiver is the store object itself** — *"the call's own receiver IS the
  // identity"* — **AND THE INTEGER IT USED TO HAND ACROSS IS GONE: `state.id` HAS NO SITE HERE.** The site
  // does not vanish from the code; its operand vanishes from the call. **THE HANDLE IS THE ONE POSITION
  // SUPPLIED, WHICH IS WHAT MAKES THE ENTRY'S DECLARED ARITY `2` READ ON THE CALL** (`export-set-and-dispatch.md
  // §1`; `js-unwrap.md §4`): **the handle and the listener's own slot are the entry's TWO DECLARED
  // POSITIONS**, and the receiver is the store — so the positions are handed POSITIONALLY and not as one
  // array, which is what makes the entry's own arity the arity of this call.
  const addon_ = withAddon();
  try {
    // **THE LISTENER'S POSITION IS NOT SUPPLIED AND IS NOT NEEDED** (`DD-15`): the FUNCTION never crosses —
    // the mapping layer holds it in `state.registry` — so the slot is left to the runtime's own `undefined`
    // and the addon is asked only whether the HANDLE is a member of this instance's domain.
    addon_.register.call(state.receiver, handleWire(handle));
  } catch (refusal) {
    // The addon's own refusal — the store's own code and its own generated message, carried VERBATIM.
    fail(refusal);
  }
  // **`docs/specs/storeroom-js/surface.md §2.4` rule 2: ONE handle, ONE function — the previous entry is REPLACED and dropped without notice,
  // AND `register` CLEARS `off`** (`P: docs/pending.md · P-5`, the entry-shape ruling, part (b):
  // *"`register(handle, listener)` CLEARS `off` AND INSTALLS THE FUNCTION"*; `contract.md §2.2` item 5 (b)).
  // **THE REPLACEMENT ARM IS THE ONE THE ADOPTED HANDLE OF `cfg.listeners` TAKES TOO** (`P-HL-5`'s
  // `S-DEDUPE-WINDOW`).
  const entry = state.registry.get(handle);
  entry.fn = listener;
  entry.off = false;
  return undefined;
}

/// **`B-4`'S ONE READ — WHETHER A **LIVE LISTENER** STANDS UNDER `handle`.**
///
/// **⟶ RE-DERIVED 2026-11-01 (`D-98` §3.4): THE FUNCTION ANSWERS `true`/`false` AND THE ADDRESS LOOP IS
/// DELETED.** That loop existed for **the MESSAGE alone** — its own clause below said so — and it answered the
/// LISTENER's mirror address (`state.home[i].address`, one of that handle's N rows) and never the pair's.
/// **`B-4`'s corrected clause names NO address at all** (§3.4: the refusal's subject is the identity, and
/// `D-98` makes the address lawful), so the loop has no reader and goes with it; the refusal's `address` member
/// stays `null` at `boundaryReject`'s own call (`refusal.mjs`), which is now correct rather than incidental.
///
/// **"LIVE LISTENER" IS THE EXACT PREDICATE AND IT IS NOT A SHORTHAND.** The package's own registry holds an
/// entry for EVERY handle the store knows, **including a constraint pair's** — under `D-22`/`D-29` the kernel's
/// `K-1` reaches `listen(id, set)` and the entry `listen` writes is `{fn: undefined, off: true, addresses}`.
/// So a *listener* stands exactly where `off === false` AND `fn` is a function: that pair of facts is what
/// `register` sets and what nothing else sets, **and it is what keeps a constraint pair's own reservation from
/// reading as a listener at its own `id`** (`D-24`'s same-kind overwrite must stay lawful at a held pair).
///
/// **THE ANSWER IS A BOOLEAN AND NOT AN ADDRESS** (re-derived above, 2026-11-01): `true` where a live
/// listener's registration stands under the handle, `false` everywhere else. **NO MIRROR ROW IS READ AT ALL**,
/// so `B-4`'s refusal carries `address: null` by construction and not by an omission.
export function listenerStandingAt(state, handle) {
  const entry = state.registry.get(handle);
  if (entry === undefined || entry.off !== false || typeof entry.fn !== 'function') return false;
  // **⟶ AND A CONSTRAINT'S OWN ENTRY IS NOT A LISTENER'S — `D-69`, 2026-10-29.** The clause above reads
  // *"a LISTENER stands exactly where `off === false` AND `fn` is a function"* and that pair of facts now also
  // holds of a pair's registration, because `K-1` installs the pair's own constraint function in that slot. **THE
  // KIND IS THE THIRD FACT AND IT IS WHAT KEEPS `D-25`'s CROSS-KIND REFUSAL POINTED AT A LISTENER**: a pair's `id`
  // is its own handle, and a re-add at a held pair must stay LAWFUL (`D-24`) while a listener claiming a pair's
  // `id`, or a pair claiming a listener's, must still be refused.
  if (entry.kind === 'constraint') return false;
  return true;
}

/// **`B-6`'S AND `B-5`'S ONE READ — THE CARRIED CONSTRAINT PAIR WHOSE `id` IS `handle`, OR `null`.**
///
/// **⟶ RE-DERIVED 2026-11-01 (`D-98`, `D-99` and its ANSWERED clause; `C-1`/`C-16`): ONE HELPER, ONE RULE, AND
/// THE RULE IS THE HANDLE.** **`constraintAtAnyAddress` IS DELETED, NOT RE-POINTED** (§1.1's precedent: *"a
/// helper whose one caller is deleted has no subject"*): its subject was ADDRESS-SET MEMBERSHIP, which `D-98`
/// (i) declares **LAWFUL** — a pair and a listener MAY stand at one address, as may multiple pairs and multiple
/// listeners — and its ground, `D-29`'s *"the address dimension is NECESSARY, because the purge is
/// address-reaching"*, is **FALSE at this build**: the purge is BY HANDLE and unconditional
/// (`src/store.rs:476`–`:494`, `:2594`) and this package's mirror purge is by handle too (`index.mjs:821`), so
/// an act under a different handle cannot reach a pair's rows (`D-98` item 3). **What the dimension admitted
/// was the defect.**
///
/// **THE ONE PREDICATE THIS FUNCTION NOW TAKES IS `handle === entry.id`**, over the instance's carried pairs, in
/// ONE pass — and **it answers the pair row itself** (`{ addresses, addressKey, id, fn, enabled, identity,
/// registrationSeq }`, the record `carryConstraint` writes, `constraints.mjs`), or `null`. The `id` is read for
/// the message and nothing else is read at all.
///
/// **WHAT IT LOSES, ONE BY ONE, SO ITS NEW SHAPE IS NOT AN ACCIDENT OF EDITING** (§9.1): the third parameter
/// (`addresses`) and with it every use of the act's set; the `covers` computation; the `covers && handle ===
/// entry.id` continue; **the `entry.enabled !== true` skip** — `C-3`/`C-19` decide that **a DISABLED pair's
/// handle blocks a listener's claim exactly as an enabled one's**, because the loss the skip permitted is
/// FORWARD and not instant: the next `constraintOn` re-lists the pair at the same handle, `K-1`'s store act
/// purges by handle, and `installRegistrationSeam` overwrites the entry — the listener stops being delivered
/// with no observable at the instant of the loss (`D-25`, `D-98` (iii), `D-29`'s *"the act must not destroy
/// what it may not overwrite"*); and **the dimension-2 arm with its guard**, `state.establishing`'s read
/// included — **there is no marker any more** (`D-99`'s ANSWERED clause deletes it, and its readers with it).
///
/// **THE SOURCE IS `state.constraints` AND NOT THE KERNEL'S ROWS, WHICH IS `D-99` ITEM (b) TAKEN (§9.1): the
/// map is the one the kernel's own rows are keyed with, one row per pair, written by exactly the four places a
/// pair's standing is written and enumerated by `constraints()`, so *"this handle is a pair's"* and *"this
/// instance carries that pair"* are ONE fact here. `kernel.pairs`/`kernel.handles` are unreachable from the
/// entry (no export answers *"is this handle a pair's"*), and they are EMPTIED when a pair is disabled (`K-6`'s
/// `FORGET_PAIR`) while the pair stays carried — the one state where the two sources disagree, decided at
/// `C-19` in favour of the carried pair.**
///
/// **AND NO EXEMPTION IS REACHABLE FROM EITHER OF ITS TWO CALLERS** (`C-2` is deleted with `D-99`'s ANSWERED
/// clause): `B-6` (`listen`) and `B-5` (`register`) are CALLERS' acts, and the kernel's own re-listing does not
/// pass this test at all — its store-side act is its own route (`LISTEN_ROUTE`, `§9.2`), and the test lives on
/// the caller's members and nowhere else. **THE ONE ACT THE OLD TEST ALLOWED — THE KERNEL'S RE-LISTING, TOLD BY
/// ITS MARKER — HAS NO SUBJECT LEFT: there is no marker, nothing is bracketed, and a constraint body that calls
/// `listen('<its own pair id>', …)` during its own registration is REFUSED here like any caller's act.**
///
/// **NO STORE ACT IS TAKEN HERE**: the read is `state.constraints`, the package's own model of the pairs it
/// carries.

export function constraintOverwrittenByListen(state, handle) {
  if (state.constraints.size === 0) return null;
  // ONE PASS, ONE COMPARISON, AND THE PAIR ROW ITSELF IS THE ANSWER — see this helper's own clause above for
  // every computation `D-98`, `C-1`, `C-3`/`C-19` and `C-16` took out of this loop and why.
  for (const entry of state.constraints.values()) {
    if (handle === entry.id) return entry;
  }
  return null;
}

/// **THE TERMINAL ARM'S OWN ACT, PERFORMED BY THIS ENTRY AT THE KERNEL'S INSTANT — THE ONE THING `settle`'S
/// REMOVAL DOES NOT TAKE** (`surface.md §2.7` item `7` (a)–(d) and that item's clause of 2026-10-18; `§2.11`
/// clauses 2–5 and clause 9's mark of the same date).
///
/// **THE KERNEL REACHES THIS FUNCTION UNDER THE `TERMINAL_ARM` SYMBOL KEY AND NEVER THROUGH A NAMED MEMBER**:
/// the product's declared twelve own members are unmoved (`docs/specs/storeroom-js/surface.md §2.4` item 9 (f)), because a symbol-keyed own
/// property is invisible to `Object.keys` and to `Object.getOwnPropertyNames` (`A117` (D6); `docs/specs/storeroom-js/surface.md §2.11` clause 9).
///
/// **AND THE TWO ACTS IT PERFORMS ARE NOT ADOPTION MACHINERY — THEY ARE `docs/specs/storeroom-js/surface.md §2.11` CLAUSE 2'S SAVE AND `docs/specs/storeroom-js/surface.md §2.7`
/// ITEM `7`'S DELIVERY, EACH DECLARED AT ITS OWN HOME AND EACH WHICH THE REMOVAL LEAVES STANDING:**
///
/// * **THE `file`-TIER SAVE, FIRST, BEFORE ANY BODY OF THE DELIVERED SET IS INVOKED** (`docs/specs/storeroom-js/surface.md §2.11` clause 2:
///   *"THE ACT IS THE FIRST THING THAT ARM DOES, before any body of the delivered set is invoked"*). **IT IS
///   GATED BY THE KERNEL'S OWN MARK AND BY NOTHING ELSE** — `record[SETTLED_ON_THE_PASSING_ARM] === true`,
///   which is `A117` (D6)'s fact told under a symbol key and NOT `settle`'s signal (`docs/specs/storeroom-js/surface.md §2.4` item 9's
///   adoption-machinery clause, item `(v)`: *"IT SURVIVES, AND FOR A REASON THAT IS NOT LOYALTY TO A REMOVED
///   MEMBER"*). **A FAILED SAVE SETS `SAVE_FAILED_AT_THE_TERMINAL_ARM` ON THE VERY RECORD AND RETHROWS**
///   (`docs/specs/storeroom-js/surface.md §2.11` clause 9; the kernel's catch reads that mark and nothing else).
/// * **THE RESIDUE'S DELIVERY** (`docs/specs/storeroom-js/surface.md §2.7` item 7 (a)): the handle set standing in `record.pending` at this
///   instant — the whole triggered set MINUS what the pass checked off, MINUS the failing write's own set —
///   **PLUS the checked-off identities the kernel published under `CHECKED_OFF`**, each resolved through THIS
///   instance's registry, each invoked ONCE with the TRIGGERING ADDRESS as its single argument (`PAR-JS-12`).
///   **AN EMPTY RESIDUE IS A NO-OP AND NOT A FAILURE** (item 7 (c)), and a handle with no registered function
///   fires NOTHING SILENTLY (`docs/specs/storeroom-js/surface.md §2.4` rule 1).
///
/// **NO ADOPTION, NO LEDGER, NO WITHHOLD AND NO DELIVERED MARK IS TOUCHED HERE** — those four structures are
/// gone with `settle` — **and `CommitRecord.pending` is READ and never owned** (`docs/specs/storeroom-js/surface.md §2.4` item 9's
/// adoption-machinery clause, item `(vi)`: the record keeps its `FOUR` members).
export function terminalArm(state, record) {
  // **THE CLASS TEST COMES FIRST AND IS THE ONE THE FIFTH POSITION ALREADY TAKES** (`docs/specs/storeroom-js/surface.md §2.4` item 9 (g) item 1
  // read with `§2.20`): a value carrying no `pending` is no record position, and this channel is the kernel's
  // own — a caller never reaches it. Nothing is changed by a refused value.
  // **⟶ AND THE RECORD IS THE CARRIER PREDICATE'S FROM 2026-11-17 (`D-167`)** — the package's own four-member
  // `CommitRecord`, which carries the delivered set's handles and never enters the store. **Its members are
  // cloneable today** (`attempt: AttemptRef { id }`, `op`, `triggered[]`, `pending[]`), so this switch answers
  // exactly what the shipped byte answered on BOTH arms; it is made because the RECORD's class is the carrier's
  // and not because a measurement moved.
  if (record === null || typeof record !== 'object' || isProxyOfCarrier(record) || record.pending === undefined) {
    return undefined;
  }
  // ── `docs/specs/storeroom-js/surface.md §2.11` CLAUSE 2: THE TERMINAL ARM'S FIRST ACT, ON THE PASSING ARM ────
  // **THE ARM IS READ OFF THE KERNEL'S MARK AND OFF NOTHING ELSE**: a write's or a delete's pass that FAILED
  // arrives here with its record in hand and drives NO save and NO store call of its own (`docs/specs/storeroom-js/surface.md §2.11` clause 1).
  // **AND THE OP'S OWN TIER WORD IS NOT READ AT THIS GATE FROM 2026-11-02**: the eligibility question is the
  // store's (`PIN-4` (i)), and the conjunct that pre-answered it here is below, withdrawn with its reason.
  const answer = state.leg;
  // **⟶ AND THE AWAITED SAVE'S ONE LOCAL, 2026-11-17 — `null` ON EVERY SYNCHRONOUS ARM.** It is written by the save
  // block below and read by the delivery assignment at the foot of this frame: **a `saveCall` that answered a thenable
  // hands the slot its own composed settle** (`D-153` item 2), **and every other arm — the `file` arm, and a `saveCall`
  // whose verdict arrived synchronously — leaves it `null`**, so the delivery below is this arm's own and the slot's
  // value is byte-for-byte what it was (`PIN-8`: one writer, one reader).
  let saveSettle = null;
  if (
    record[SETTLED_ON_THE_PASSING_ARM] === true
    && answer !== null
    && answer !== undefined
    && answer.op !== null
    && answer.op !== undefined
    // **⟶ AND THE TIER CONJUNCT LEAVES THE GATE WHOLE, 2026-11-02 — `D-106` item 2, `arms.md §C.3`, `PIN-17`.**
    // **THE PRE-FILTER'S LAST CLASS IS GONE AND WHAT REMAINS IS NOT A PREDICATE BUT THE GROUND ITSELF, ASKED
    // DIRECTLY.** The conjunct that stood here read *"the op's tier is `'file'`, or the op names no tier"* and
    // its own clause justified the exclusion with *"a `mem`- or `temp`-tier op cannot have moved a `file`-tier
    // version"* — **WHICH IS FALSE: a lower-persistence write of a CONTAINER value PURGES the `file`-tier
    // version standing above it as a leaf (`src/store.rs`'s re-mint arm), and that purge owes a save.** So the
    // gate asks the store, whose `commit_file` answers with its one eligibility ground — what the act moved —
    // and returns `Ok(())` before `write_file` where the act moved nothing at `Tier::File`. **THE COST IS ONE
    // ADDON CALL PER PASSING WRITE'S AND DELETE'S OP THE OLD GATE WOULD HAVE SKIPPED, AND IT IS A CALL AND NOT A
    // BYTE**: `save_owed` is a predicate over the entry's own two records and the store performs no I/O until
    // it answers `true`. **NOTHING ELSE ON THIS GATE MOVES** — the arm test above it, the two presence tests,
    // and the carry and the catch below.
  ) {
    try {
      // **THE FILE-TIER SAVE'S OWN ENTRY, REACHED BY ITS OWN NAME** (`js-unwrap.md §5`: *"EACH MEMBER CALLS
      // ITS OWN VERTICAL ENTRY DIRECTLY"*; `§2` row `8` names `commitFile` "the file-tier save"). **IT IS
      // THE ONE ARM OF THE NINE WITH NO PUBLIC MEMBER OF ITS OWN** — the terminal arm of a kernel-driven
      // write is where a `tier: 'file'` record is saved, so the entry is named HERE and no store member
      // stands for it. **THE ENTRY IS DESTRUCTURED FIRST SO THE CALL SPELLS THE ENTRY'S NAME AS A BARE
      // IDENTIFIER**, which is what makes the site a direct call in the clause's own sense rather than a
      // member read off the addon object.
      // **THE ENTRY IS REACHED BY ITS OWN NAME AT THE CALL SITE** (`js-unwrap.md §5`: *"EACH MEMBER CALLS ITS
      // OWN VERTICAL ENTRY DIRECTLY. The verb string disappears — it is no longer data, because it is the
      // entry's name."*). **THE ONE FRAME THIS FILE DECLARES FOR IT IS `commitFile` ITSELF** — see its own
      // declaration below — **and this site calls it by that name and hands it the ONE position the entry
      // declares**, the adopted record's operation identity (`export-set-and-dispatch.md §1`'s arity `2`:
      // the receiver and this one position).
      // **THE RECEIVER IS `state.receiver` AND NOT `this`, AND THAT IS THE ONE PLACE IN THIS FILE WHERE THE
      // TWO DIFFER.** `terminalArm` is reached through the symbol-keyed channel as a PLAIN FUNCTION call
      // (`[TERMINAL_ARM](record) { return terminalArm(state, record); }`), so its own `this` is NOT the store
      // object — while the store the terminal arm addresses is the one THIS ENTRY OWNS, which `state` holds.
      // **`receiver-and-refusal.md §5` IS THE CLAUSE**: *"a Deliberately re-bound receiver is still a
      // receiver … A listener that is itself a store member is NOT supported"* — the package's own internal
      // paths (this one and `registerOn`'s re-install) address the store they hold, and only a CALLER's call
      // takes its receiver from `this` (`§1`).
      // **⟶ AND THE COMMIT'S OWN LIST GOES WITH THE CALL — `D-53`, 2026-10-28.** A save that fails is a constraint
      // violated at the write's LAST position, so its refusal must cross carrying the COMMIT's entries (the pass's
      // `constraint-check` entries and, by the time the caller reads it, the kernel's one `outcome` entry with the
      // save arm's own `KC-9` in `state`). **THE LIST IS READ OFF THE RECORD THE KERNEL BUILT** (`commitLogOf(record)` — `record[COMMIT_LOG]`,
      // a symbol key on `CommitRecord`'s own identity — no member is added, `A117` (D6)), and a record carrying none
      // is a record this package did not build, whose failure keeps the declared `[]`.
      // **⟶ AND THE SAVE'S OWN ADDRESS GOES WITH THE CALL — `D-77`.** The failed save's act is the write's
      // act at the commit's own op address, and that address is read off the leg the store's verb left
      // (`state.leg.op.address`, decoded by `index.mjs` at the verb's return) — the carrier this call hands
      // spells an OP ID and never an address, so the member would be `null` if it were derived here.
      // **⟶ AND THE ACT IS THE CALLER'S WHERE THE CALLER SUPPLIED A SAVER — `U-STOREROOM-04`, 2026-11-17.** **`D-133`
      // item 3, verbatim: *"the store's own writer is NOT USED"***, so on a `saveCall` store this one call is **the export,
      // the caller's function and the verdict entry** and `commitFile` is not reached at all. **The `file` arm keeps
      // today's bytes, unmoved.** **The two arms are told apart by one value and nothing else**: `state.saveCall` is `null`
      // exactly where the caller supplied none. **`saveThroughCaller` answers `null` where the verdict arrived
      // synchronously and the composed settle where the answer was a thenable** (`D-144` item 1's *"(async optional)"*) —
      // and in both the act stands FIRST, before any body of the delivered set (`§2.11` clause 2).
      if (state.saveCall === null) {
        carryRefusal(() => commitFile(state.receiver, answer.op.opId), [encodeOpId(answer.op.opId)], commitLogOf(record), answer.op.address);
      } else {
        saveSettle = saveThroughCaller(state, record, answer, answer.op);
      }
    } catch (saveFailure) {
      // **THE FAILURE CARRIES THE VERY THROWABLE AND ITS OWN MARK** (`docs/specs/storeroom-js/surface.md §2.11` clause 9): the kernel's catch
      // reads `SAVE_FAILED_AT_THE_TERMINAL_ARM` to tell a failed save from a body of the delivered set that
      // threw, and the store's own two-member form crosses UNCHANGED (`§1.2` item 2).
      record[SAVE_FAILED_AT_THE_TERMINAL_ARM] = saveFailure;
      throw saveFailure;
    }
  }
  // ── `docs/specs/storeroom-js/surface.md §2.7` ITEM 7 (a): THE DELIVERED SET — THE RESIDUE PLUS THE CHECKED-OFF IDENTITIES ──────────────────
  // **THE RESIDUE IS THE MEMBER'S OWN VALUE AT THIS INSTANT** (`docs/specs/storeroom-js/surface.md §2.7` item 7 (a)): the residue's members are
  // THIS instance's own opaque handles, and one it holds no handle for fires nothing silently (`docs/specs/storeroom-js/surface.md §2.4` rule 1).
  const triggered = Array.isArray(record.pending) ? record.pending.slice() : [];
  // **BESIDE IT, THE IDENTITIES THE PASS CHECKED OFF WHOSE OWED FIRING STANDS** (`docs/decisions.md` · `A117`
  // (D5); `docs/specs/storeroom-js/surface.md §2.7` item 7 (a)'s keying of 2026-10-15): **the check-off consumes the EVALUATED PAIR'S OWN
  // delivery of that identity and never that identity's WHOLE owed delivery** — the app's registration at a
  // pair-adopted address is OWED ITS FIRING AFTER THE PASS (`docs/specs/storeroom-js/surface.md §2.4` item 8 (c) as corrected 2026-10-15), so an
  // identity whose pair the pass evaluated is NOT an identity with no owed firing, and where this registry
  // still holds a function for it this arm delivers it ONCE, exactly as the residue's own members are.
  // **NO MEMBER IS ADDED** (`A117` (D6)): the kernel's finding travels under a SYMBOL key and
  // `record.pending` stands exactly as the check-off left it.
  //
  // **⟶ AND THE TERMINAL ARM'S RE-APPEND OF BARE HANDLES IS DELETED — `U-STOREROOM-HELD-LISTENER-IDENTITY`.**
  // **UNDER POP THE ENTRY A CHECK-OFF REMOVES IS REMOVED FROM `pending`, SO NOTHING IS CARRIED BESIDE IT AND
  // THE BARE-HANDLE UNION HAS NO SUBJECT** (`P: docs/pending.md · (AA-7)`, verbatim; `contract.md §2.4`
  // items 4–5; `trigger-and-pair.md §3` item 3: *"the terminal arm's re-append of bare handles … were how a
  // checked-off identity was carried BESIDE `pending`; under POP the entry is REMOVED, so nothing is carried
  // beside"*).
  //
  // **AND THE FORBIDDEN STATE HAS NO PRODUCER**: `pending` must never become heterogeneous — a bare handle
  // appended beside pairs is `TF-7` (`P: docs/pending.md · P-7`'s `pending` ruling, item (3), closing
  // sentence; `contract.md §2.5` item 2), and the deletion of this arm is what discharges the prohibition.
  // **THE OWED FIRING IS UNMOVED**: a popped identity's firing is still reached through THE REGISTRY'S
  // RESOLUTION at the delivery instant (`A117` (D5)/(D6); `contract.md §2.4` item 4).
  // **THE INVOCATION'S ONE ARGUMENT IS THE TRIGGERING ADDRESS** (`docs/specs/storeroom-js/surface.md §2.7` item 5): the OP's OWN address and
  // never the registration's watch address (`kernel-surface.md §2.1` item 2 (ii)).
  const triggeringAddress = answer === null || answer === undefined || answer.op === null || answer.op === undefined
    ? undefined
    : answer.op.address;
  // **⟶ AND THE ARM PERFORMS THE DELIVERY FOR A KERNEL-DRIVEN WRITE AND FOR NO OTHER ACT — 2026-10-29.** A
  // `delete`'s delivery is its OWN MEMBER's (`D-49` declares that window the one whose check never ran, and a
  // request raised there is the witness's and not a pass's); the record is the delete's, so this arm is
  // reached for it — the `file`-tier save above is the arm's act on BOTH — and the residue's delivery is the
  // member's. **THE FACT IS THE PACKAGE'S OWN STATE AND NEVER A MEMBER OF ANY RECORD**, and it is `'arm'` on
  // every path that does not name another, so a write's delivery is exactly where it was.
  if (state.legDelivery !== 'member') {
    // `deliver` is THE SAME loop the post-verb window uses (`docs/specs/storeroom-js/surface.md §2.4` rules 1–3 read once, at both instants): ONE
    // invocation per DISTINCT handle, and a handle with no registered function fires nothing silently.
    //
    // **⟶ AND THE DELIVERED SET'S SETTLE LEAVES BY THE STATE SLOT AND NOT BY THIS ARM'S RETURN — ONE ASSIGNMENT,
    // 2026-11-17** (`contract.md §3`'s `terminalArm` row: *"**one assignment** at `:987`: `state.legSettle =
    // deliver(state, triggered, triggeringAddress, true)` — taken only where `state.legDelivery !== 'member'`"*;
    // `PIN-2`'s *"`settlement` is passed at `delivery.mjs:987` and `index.mjs:887` and nowhere else"*; `PIN-8`).
    // **THE RETURN CANNOT CARRY IT AND THAT IS FORCED, NOT PREFERRED**: `PAR-JS-19`'s answer cell says *"ITS ANSWER
    // IS `undefined` AND NO KERNEL ACT BRANCHES ON IT"* (`state.mjs:84`–`:85`) and the kernel discards it
    // (`kernel-attempt.mjs:550`) — **so `return undefined` below stands byte-for-byte, and the settle leaves by the
    // slot exactly as `state.leg` carries the leg's record.**
    //
    // **THE SLOT'S LIFETIME IS ONE SYNCHRONOUS SPAN** (`PIN-8`): **one writer** — this line — **and one
    // reader-and-clearer** — `constraintWrite`'s tail, synchronously, after the kernel returned and before any
    // record accessor is read — **so the value is `null` at every microtask boundary**, and **a nested write's own
    // tail clears its own value BEFORE this enclosing assignment is made** (`deliver` runs the whole start loop
    // inside its own call, and the assignment stands after it returns).
    //
    // **NO `try` GOES AROUND IT** (`D-73`; `contract.md §3`'s *"a `try` around the delivery"* in the must-not column):
    // a body that throws synchronously leaves `deliver` as a throw, crosses this frame unchanged, and **the write
    // answers nothing** — no `async`, no `await`, no rollback and no second writer of the slot exist here.
    // **⟶ AND THE SLOT'S VALUE IS THE SAVE'S WHERE THE SAVER'S ANSWER WAS AWAITED — 2026-11-17** (`D-153` item 2).
    // **One writer and one reader still** (`PIN-8`): the composed settle was created by the save block above and starts the
    // delivered set at its own tail, **after the save has settled and never before**, so `§2.11` clause 2's order holds on
    // the awaited arm too. **The all-synchronous arm's CALL is byte-unmoved; its VALUE is the synchronous settle from
    // 2026-11-30** (`D-208` / `AN-1`): `deliver` is called exactly where it was, with the same four positions, and
    // `PIN-6`'s *"no thenable anywhere"* stands for every `file`-arm write and every `saveCall` write whose saver
    // answered in its own frame. **The slot's lifetime and its `null`-at-every-microtask property are unmoved**: the
    // tail reads and clears it synchronously, and `settledAnswerSync` installs the values before the record is answered.
    state.legSettle = saveSettle === null ? deliver(state, triggered, triggeringAddress, true) : saveSettle;
  }
  return undefined;
}

// ---------------------------------------------------------------------------------------------
// **⟶ ADDED 2026-11-17 — `saveCall`'S ARM OF THE TERMINAL SAVE: THE EXPORT, THE CALLER'S FUNCTION AND THE VERDICT
// ENTRY** (`U-STOREROOM-04 SAVE-CALL`; `D-132` item 1; `D-133` item 3; `D-137` items 1–2; `D-144` items 1–7;
// `D-145` items 1–2; `D-146`; `D-153` items 1–2).
//
// **THE SAVE'S PLACE DOES NOT MOVE; ITS ACT CHANGES IDENTITY**: on a store constructed with a `saveCall` the arm performs
// `exportImage()`'s act — synchronous, marking nothing, refusing at rank `15` as the writer it replaces does — hands
// the text to the caller's function at ONE position, and crosses the verdict to the store through `saveSucceeded(opId)`
// or `saveFailed(opId)` and through nothing else (`D-146` item 2: *"no verdict is carried on any entry's position"*).
//
// **THE THREE ARMS.** **SUCCESS** — `success === true` — marks the record saved and answers `null`, so the arm's
// delivery below runs after it (`§2.11` clause 2, by construction). **FAILURE** — any other answer, a non-object, a
// THROW, and a thenable that settles into either — is the failed arm: **`saveFailed(opId)` FIRST** (`§2.11` clause 5:
// *"the store rolls the write back first and answers second"*; `D-146` item 1), **the caller's `message[]` as one
// `'save'`-kind entry per string on the commit's own list** (`D-145` item 2; `D-153` item 1), **and then the surface's ONE
// form at rank `15` `FileCommitFailed`** — widened and never minted, **its `message` the store's generator's** and never
// the caller's words. **AWAITED** — a thenable — the arm starts no delivery of its own and hands `state.legSettle` a
// composed settle that does.
//
// **THE SAVER'S ANSWER IS READ TOLERANTLY AND NO CODE IS MINTED FOR A MALFORMED ONE** (`design.md §4`'s arm `(b)`, the
// always-available default): every answer that is not `{success: true}` is a failed save, and `message` is read **only
// where it is an array**, each member crossing only where it is a `string`.
// ---------------------------------------------------------------------------------------------

/// **THE FAILED SAVE'S SEAT, SPELLED HERE BECAUSE NO STORE CALL PRODUCES IT ON THIS ARM** — `D-145` item 1's rank `15`,
/// **widened and not joined**: `CODES` stays at its array's length, `StoreStatus` at its literals, and **no code is minted**.
const FILE_COMMIT_FAILED = 'FileCommitFailed';

/// **THE AWAITED SAVE'S OWN SETTLE, MARKED SO `constraintWrite`'S TAIL CAN TELL IT FROM THE DELIVERY'S** — the third arm's
/// carrier (`D-153` item 2). **A `Symbol.for` spelling on purpose** (`A117` (D6)): no member is added to any record, and
/// both its writer and its reader are this file's.
const SAVE_SETTLE = Symbol.for('provident-storeroom.save-settle-at-the-terminal-arm');

/// **WHETHER THIS SLOT'S VALUE IS THE AWAITED SAVE'S COMPOSED SETTLE** — answered by the settlement's mark and by nothing
/// else (`D-153` item 2). The DELIVERY's settle is a different promise and carries no mark, so it takes the arm it has
/// always taken.
export function isSaveSettle(value) {
  if (value === null || (typeof value !== 'object' && typeof value !== 'function')) return false;
  if (typeof value.then !== 'function') return false;
  return value[SAVE_SETTLE] === true;
}

/// **⟶ AND THE THIRD ARM'S OWN ANSWER — `D-153` ITEM 2's *"the refusal is a datum the settle RESOLVES INTO, never a
/// rejection of the promise"*.**
///
/// **The settle cannot reject**: `saveAwaited` below catches the thenable's rejection and reads it as the failed arm, so what
/// this frame awaits is a value on every input. **A settle carrying a refusal answers that refusal** — the surface's one
/// thrown form, already built at the arm that performed the rollback and appended the caller's words — **and a settle
/// carrying none is the delivery's, handed to `settledAnswer` unchanged.** **The value is already settled**, so
/// `settledAnswer`'s `await` resolves on the spot: no second wait, no second settle, no second `Promise.allSettled`.
export async function settledSaveAnswer(settle, answer) {
  const settledOutcome = await settle;
  if (
    settledOutcome !== null
    && typeof settledOutcome === 'object'
    && settledOutcome.refusal !== undefined
    && settledOutcome.refusal !== null
  ) {
    throw settledOutcome.refusal;
  }
  return installSettled(settledOutcome, answer);
}

/// **THE `saveCall` ARM'S WHOLE ACT, IN THE ONE ORDER `§2.11` DECLARES** — the export, the call, the verdict — and its
/// two answers: **`null` where the verdict arrived synchronously** (the arm's delivery is then the caller's own) and **the
/// composed settle where the saver answered a thenable.**
function saveThroughCaller(state, record, answer, op) {
  const commitList = commitLogOf(record);
  const addon_ = withAddon();
  // **THE EXPORT IS THE STORE'S OWN ACT AND IT MARKS NOTHING** (`D-137` item 2): its refusal crosses in the surface's one
  // form through `carryRefusal`, exactly as the writer's failing write does.
  const text = carryRefusal(() => addon_.exportImage.call(state.receiver), [], commitList, op.address);
  let verdict;
  try {
    // **ONE POSITION, THE IMAGE TEXT** (`D-144` item 1). **A THROW IS THE FAILED ARM** (`design.md §4`).
    verdict = Reflect.apply(state.saveCall, undefined, [text]);
  } catch (thrown) {
    throw saveFailedEntry(state, op, commitList, null);
  }
  if (
    verdict !== null
    && (typeof verdict === 'object' || typeof verdict === 'function')
    && typeof verdict.then === 'function'
  ) {
    return saveAwaited(state, record, answer, op, verdict, commitList);
  }
  if (isSaveSuccess(verdict)) {
    saveSucceededEntry(state, op, commitList);
    return null;
  }
  throw saveFailedEntry(state, op, commitList, verdict);
}

/// **THE AWAITED ARM: ONE COMPOSED SETTLE, ITS HEAD THE SAVE AND ITS TAIL THE DELIVERED SET** (`D-153` item 2).
///
/// **It resolves on every input and rejects on none.** The verdict entry runs, **the caller's words are appended on the
/// commit's list BEFORE anything is answered**, and then either **the delivered set is started** — this file's one
/// `deliver`, with the same four positions the synchronous arm hands it, so the save still precedes every body it starts
/// (`§2.11` clause 2) — or **a refusal datum is resolved**, which the tail reads and throws.
function saveAwaited(state, record, answer, op, pending, commitList) {
  const ownsDelivery = state.legDelivery !== 'member';
  const composed = (async () => {
    let verdict;
    try {
      verdict = await pending;
    } catch (thrown) {
      // **A REJECTED ANSWER IS THE FAILED ARM**: the reason is the caller's and is neither read, stored nor rendered.
      verdict = null;
    }
    let refusal;
    try {
      if (isSaveSuccess(verdict)) {
        saveSucceededEntry(state, op, commitList);
        if (!ownsDelivery) return settleOfNothing();
        const triggered = Array.isArray(record.pending) ? record.pending.slice() : [];
        const triggeringAddress = answer === null || answer === undefined
          || answer.op === null || answer.op === undefined
          ? undefined
          : answer.op.address;
        const delivered = deliver(state, triggered, triggeringAddress, true);
        return delivered === null ? settleOfNothing() : delivered;
      }
      refusal = saveFailedEntry(state, op, commitList, verdict);
    } catch (thrown) {
      // **A VERDICT ENTRY'S OWN REFUSAL IS THE FAILED ARM AND NEVER THE CALLER'S ANSWER**: carried as the datum, at the seat
      // it names, and never as a rejection of the settle.
      refusal = refusalFormOf(thrown, op, commitList);
    }
    record[SAVE_FAILED_AT_THE_TERMINAL_ARM] = refusal;
    return { refusal };
  })();
  // **THE MARK IS DEFINED AND NOT ASSIGNED** (`F8-2`'s write vector): a promise is an object, and `[[Set]]` would walk the
  // chain a caller owns.
  Object.defineProperty(composed, SAVE_SETTLE, {
    value: true,
    enumerable: false,
    writable: false,
    configurable: true,
  });
  return composed;
}

/// **⟶ ADDED 2026-11-17 — `saveAtRegistration(state, opId)`: THE `saveCall` ARM AT A REGISTRATION INSTANT**
/// (`D-133` item 3; `D-144` item 1; `D-146`; the terminal arm's own trio below is its precedent, act for act).
///
/// **THE THREE ACTS IN `§2.11` CLAUSE 2'S OWN ORDER, AND THE INSTANT IS THE REASON THEY ARE SPELLED APART FROM
/// `saveThroughCaller`**: the export, the caller's function at ONE position, and the verdict entry — **and no delivery is
/// started here**, because the instant's delivery is `registrationDelivery`'s own and starting a second one would invoke a
/// body twice (`D-104` item 2's once-per-distinct-handle law).
///
/// **A FAILED SAVE IS `saveFailed(opId)` FIRST AND THE ONE FORM SECOND** (`D-146` item 1; `§2.11` clause 5): the store
/// unwinds, and rank `15` `FileCommitFailed` crosses with the caller's `message[]` carried as the fifth kind's entries where
/// a commit list stands to carry them — **and at this instant it is `null`, because the close that names this op has no
/// record in hand** (`design.md §4`'s own note on the instant), so the words ride the copy the helper builds.
///
/// **★ AND AN AWAITED SAVER IS A DECLARED BOUNDARY HERE, STATED RATHER THAN SILENTLY UNCONFIRMED.** A construction is
/// SYNCHRONOUS (`D-147` item 2), so this frame cannot wait for a thenable: **an answer that is a thenable takes the failed
/// arm and refuses the act at rank `15`**, because a save this frame cannot confirm must not be claimed. **The `saveCall`
/// key's own declaration says so in the same breath as its `(async optional)` domain**: the asynchrony is a WRITE's, and a
/// construction's save is synchronous by construction.
function saveAtRegistration(state, opId) {
  const addon_ = withAddon();
  // **THE EXPORT IS THE STORE'S OWN ACT AND IT MARKS NOTHING** (`D-137` item 2).
  const text = carryRefusal(() => addon_.exportImage.call(state.receiver), [], null, null);
  let verdict;
  try {
    verdict = Reflect.apply(state.saveCall, undefined, [text]);
  } catch (thrown) {
    throw saveRegistrationFailure(state, opId, null);
  }
  const awaited = verdict !== null
    && (typeof verdict === 'object' || typeof verdict === 'function')
    && typeof verdict.then === 'function';
  if (!awaited && isSaveSuccess(verdict)) {
    const wire = encodeOpId(opId);
    carryRefusal(() => addon_.saveSucceeded.call(state.receiver, wire), [wire], null, null);
    return undefined;
  }
  throw saveRegistrationFailure(state, opId, awaited ? null : verdict);
}

/// **THE REGISTRATION INSTANT'S FAILED ARM**: `saveFailed(opId)` first, then the one form at rank `15` with the caller's
/// words as `'save'`-kind entries (`D-146` item 1; `D-145` items 1–2; `D-153` item 1). **The store's own rollback runs
/// before the form is built**, and **no journal entry survives it**.
function saveRegistrationFailure(state, opId, verdict) {
  const addon_ = withAddon();
  const wire = encodeOpId(opId);
  carryRefusal(() => addon_.saveFailed.call(state.receiver, wire), [wire], null, null);
  const op = { opId, address: null };
  const log = appendSaveMessages(null, op, verdict);
  return saveFailureForm(op, log);
}

/// **`saveSucceeded(opId)` AT THE ONE INSTANT IT IS OWED** (`D-144` item 6; `D-145` item 3): the record the save was owed for
/// is marked saved and **no byte moves**. Its one position is the op id, encoded exactly as `commitFile`'s is.
function saveSucceededEntry(state, op, commitList) {
  const addon_ = withAddon();
  const wire = encodeOpId(op.opId);
  carryRefusal(() => addon_.saveSucceeded.call(state.receiver, wire), [wire], commitList, op.address);
}

/// **`saveFailed(opId)` AND THE CALLER'S WORDS, THEN THE SURFACE'S ONE FORM** — the failed arm's three acts in the declared
/// order: **the rollback FIRST** (`D-146` item 1; `§2.11` clause 5), **then one `'save'` entry per string on the commit's
/// own list**, **then the rank-`15` form**. **It answers the form and throws nothing**: the synchronous arm throws it at its
/// own site, and the awaited arm resolves it as a datum.
function saveFailedEntry(state, op, commitList, verdict) {
  const addon_ = withAddon();
  const wire = encodeOpId(op.opId);
  carryRefusal(() => addon_.saveFailed.call(state.receiver, wire), [wire], commitList, op.address);
  const log = appendSaveMessages(commitList, op, verdict);
  return saveFailureForm(op, log);
}

/// **THE ONE FORM, AT RANK `15`, WITH THE STORE'S OWN SENTENCE** (`D-145` item 1): **its `message` is asked of the
/// generator, never authored here**, and its `path` slot's disposition on an arm with no path is a spec byte and not this
/// pass's (`design.md §7` `O-8`).
function saveFailureForm(op, log) {
  const addon_ = withAddon();
  const spelled = Array.isArray(op.address) ? addressSpelling(op.address) : '';
  return {
    status: FILE_COMMIT_FAILED,
    message: addon_.errorMessage(FILE_COMMIT_FAILED, spelled),
    log: refusalLog(log),
    address: refusalAddress(op.address),
  };
}

/// **A REFUSAL A VERDICT ENTRY ANSWERED WITH, RE-SHAPED INTO THIS ARM'S ONE FORM** — its `status` and `message` cross
/// VERBATIM and `log`/`address` are attached beside them (`surface.md §2.5` item 10 (ii)). **A RAW HOST THROWABLE IS NOT
/// THIS FORM'S PROVENANCE** (`D-35`'s read half), so its sentence never becomes a refusal's `message`.
function refusalFormOf(thrown, op, commitList) {
  const isObject = thrown !== null && typeof thrown === 'object';
  const status = isObject && typeof thrown.status === 'string' ? thrown.status : null;
  const message = status !== null && typeof thrown.message === 'string'
    ? thrown.message
    : saveFailureForm(op, commitList).message;
  return {
    status: status === null ? FILE_COMMIT_FAILED : status,
    message,
    log: refusalLog(commitList),
    address: refusalAddress(op.address),
  };
}

/// **THE CALLER'S `message: string[]` AS LOG ENTRIES OF THE FIFTH KIND, ON THE COMMIT'S OWN LIST** (`D-145` item 2;
/// `D-153` item 1: *"one entry per string, in the commit's own list"*).
///
/// **The list is the attempt's own log by identity** (`kernel-commit.mjs` defines `COMMIT_LOG` with `value: attempt.log`), so
/// the kernel's one appender is handed a carrier whose `log` member IS that array. **Every member is the kernel's own
/// reading**: `kind` `'save'`, `opId` the op the save was for, `state` `null`, and `id` the op's address spelling. **A string
/// is the only member that crosses** — a non-string is skipped — and no caller text is ever rendered into a sentence this
/// package authored.
///
/// **⟶ AND THE LIST IS CHOSEN BY ONE FACT THE AWAITED ARM MAKES TRUE, MEASURED 2026-11-17**: the pass SEALS the commit's
/// list when it closes (`D-119`'s `sealHandoff`), and on the awaited arm the pass has already closed — so an append to it
/// raises a raw host `TypeError` on a refusal path. **The entries are carried anyway and nothing is mutated**: where the
/// list is still open (every synchronous arm) they are written into it and the refusal's `log` IS that array by identity;
/// where it is sealed, they ride a copy taken at their own instant, in the same append order.
function appendSaveMessages(commitList, op, verdict) {
  const messages = verdict !== null && typeof verdict === 'object' && Array.isArray(verdict.message)
    ? verdict.message
    : [];
  const spelled = Array.isArray(op.address) ? addressSpelling(op.address) : null;
  const open = Array.isArray(commitList) && Object.isExtensible(commitList);
  const carried = open ? commitList : (Array.isArray(commitList) ? commitList.slice() : []);
  for (let i = 0; i < messages.length; i += 1) {
    const message = messages[i];
    if (typeof message !== 'string') continue;
    append({ log: carried }, 'save', { pair: { id: spelled }, op }, message, null);
  }
  return carried;
}

/// **`{success: true}` AND NOTHING ELSE** (`D-144` item 1): the boolean is the verdict and the array is the reason.
function isSaveSuccess(verdict) {
  return verdict !== null && typeof verdict === 'object' && verdict.success === true;
}

/// **THE SETTLE OF A DELIVERED SET THAT STARTED NOTHING THAT SUSPENDED** — the same two data `deliver`'s answer carries on
/// the all-synchronous arm, built at the frozen empty it is.
function settleOfNothing() {
  return { failures: BODY_FAILURES_EMPTY, settled: [], invoked: [] };
}

/// **⟶ THE ORDERING SEAM IS REMOVED WHOLE, 2026-10-18 — `settle(record)` IS NOT A MEMBER OF THIS PRODUCT.
/// THIS SITE CARRIES THE POINTER AND NO BYTES OF THE FUNCTION THAT STOOD HERE** (`surface.md §2.4` item 9
/// (the `REMOVED-WHOLE` pointer of that date, whose own words are *"NO DRIVE MAY ASSERT A CALL OF `settle`
/// FROM THIS DATE, ON ANY INSTANCE, FOR ANY ARGUMENT"*) read with that item's adoption-machinery clause,
/// which reconciles the machinery this function carried.
///
/// **THE ARCHITECT'S RULINGS, VERBATIM AND DATED 2026-10-18: *"Settle is redundant because the kernel is
/// always in the loop."* · *"Always route to the kernel, because the JS code does not decide whether
/// constraints trigger."* · *"The kernel is always supposed to be in the middle. Any occasion where the
/// write path is not governed by the kernel is a hallucination."***
///
/// **WHAT WENT WITH IT, NAMED SO NOTHING IS DISPOSED OF BY SILENCE:** the ADOPTION (an identity put in
/// flight at instant (a) and withheld from the write that would claim it), the LEDGER (the identity the
/// verb answered with), the DELIVERED MARK (a first-versus-second call discriminator) and the WITHHOLD set —
/// the four structures the three rulings leave with nothing to hold, because ONE ACTOR drives every write and
/// there is nothing to marshal. **THIS IS WHERE THE DOWNSTREAM `DEF-D` DEFECT LIVED** (an abandoned adoption
/// consumed by the next unrelated write), and its SUBSTRATE is what the removal takes rather than its symptom.
///
/// **AND WHAT THE FUNCTION ALSO CARRIED IS NOT LOST WITH IT, WHICH IS THE ONE THING THAT MUST BE SAID HERE
/// RATHER THAN LEFT TO A READER: THE TERMINAL ARM'S `file`-TIER SAVE AND THE RESIDUE'S DELIVERY.** Both are
/// `docs/specs/storeroom-js/surface.md §2.11` clause 2's and `docs/specs/storeroom-js/surface.md §2.7` item `7`'s own acts and both are declared at those homes — **and this entry
/// still performs them, at the one site that owes them:** the kernel's `runAttempt` reaches this instance's
/// own delivery through `deliver` (the same loop the post-verb window uses), and the passing arm's save is
/// gated by `SETTLED_ON_THE_PASSING_ARM`, which SURVIVES this removal on its own fact — it is `A117` (D6)'s
/// kernel-told symbol and `docs/specs/storeroom-js/surface.md §2.11` clause 2's save gate, and it is NOT adoption machinery
/// (`docs/specs/storeroom-js/surface.md §2.4` item 9's adoption-machinery clause, item `(v)`: *"IT SURVIVES, AND FOR A REASON THAT IS NOT
/// LOYALTY TO A REMOVED MEMBER"*). `CommitRecord.pending` ALSO SURVIVES, at `FOUR` members (item `(vi)`):
/// the adoption system CONSUMED it and did not OWN it, and `docs/specs/storeroom-js/surface.md §2.7` item 7 (a) still reads the delivered
/// residue off it.

// ---------------------------------------------------------------------------------------------
// THE TWO NEW INSTANCE MEMBERS — `surface.md §2.4` ITEM 7, READ AT ITS OWN BYTES, AND `§2.1`'s DATED
// CLAUSE (a): `on(address, listener) -> handle` AND `off(handle) -> undefined`, BESIDE `register`.
//
// **BOTH ARE DELIVERY-SIDE ONLY AND NEITHER IS A RELEASE VERB** (`docs/specs/storeroom-js/surface.md §2.4` item 7 (c); `A78`; `A74`): neither
// STATES, ALTERS OR PROMISES ANY FIRING RULE — which listener fires, when it fires, what it is bound to,
// which ids a trigger returns, the home's registration semantics, the address-prefix rule and the
// process-scoped handle are ALL STORE BEHAVIOUR, **and the authority for each of them stands at
// `docs/specs/storeroom-native/write-and-read.md §6.5` item 14**, where a drive derives them. `on`
// PERFORMING the store's `listen` and `off` PERFORMING the store's `unlisten` is a DELIVERY-SIDE ACTION
// upon the store's own verbs and never a statement about what the store's home does when it lands.
// **NO FIRING RULE IS STATED BY THIS PACKAGE** — the invocation COUNT and the ONE invocation argument are,
// and they are `docs/specs/storeroom-js/surface.md §2.4` rule 3 and item 6, unmoved.
//
// **AND NOTHING OF THE STORE MOVES:** the two members are built over `listen` and `unlisten` EXACTLY as
// `docs/specs/storeroom-js/contract.md §2.10` declares them — same names, same positions, same arity, same returns, and the store's own crate
// and contract directory untouched (`docs/specs/storeroom-js/surface.md §2.1`'s dated clause (c); `A68`).
// ---------------------------------------------------------------------------------------------

/// **THE `on`/`off` ROUTE IS MERGED AWAY — `A127` (2026-10-16).** The combined `on(address, listener)`
/// and the package-owned withdrawal `off(handle)`, together with their argument walks
/// (`validateOnAddress`, `validateOnArguments`), their two step lists and `deregister`, are REMOVED FROM
/// THIS FILE at that dated clause: the product's declared member set is the TWELVE `10 + 1 + 1 = 12` ✓.
/// **THE LISTENER REGISTRATION ROUTE IS REACHED AS ITS TWO DECLARED HALVES** — `a.listen(address)` and
/// `a.register(handle, listener)` — and withdrawal as `a.unlisten(handle)`. **NOTHING OF THE STORE'S OWN
/// `listen`/`unlisten` MOVES** (`docs/specs/storeroom-js/contract.md §2.10`: same names, same positions, same arity, same returns, and rule 4
/// verbatim), and the ONE observable the removed route alone owned — `AddressMalformed` for an outside
/// `handle` at `off`'s position — is declared away with it: `unlisten`'s own answer over an outside value
/// stays the NO-OP SUCCESS `docs/specs/storeroom-js/surface.md §2.3` item 4 / `PAR-JS-8` declares.

