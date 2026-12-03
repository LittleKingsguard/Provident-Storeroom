// `D-2` (`docs/L1/entry-subdivision.md` §1) — bytes moved from `bindings/js/index.mjs`, and no logic changed.
// **⟶ AND THE WHOLE OF THE ENTRY'S BODY IS THIS FILE'S FROM 2026-11-17** (`D-156` item 1; the loader split's last
// step, `docs/L3/wasm-realm/design.md` §5: *"the forked entry is `:87`–`:112` plus the module-access function; **the
// shared body — the fifteen members, `deliver`, the kernel glue — is ONE copy**"*). `index.mjs` keeps the Node
// arm's head — the five `node:` imports, the two facts it derives from its own `import.meta.url`, the module-context
// seam's adoption and the class instrument's installation — and this file carries everything below them: the
// construction (`storeCreate`), the instance it returns, its fifteen members, the creation's delivery and the five
// helpers those need. **EVERY BYTE BELOW IS THE BYTE IT WAS IN `index.mjs`**, whose own provenance line still stands
// at its first line; the five part imports lost the `src/entry/` prefix they carried from the entry's directory and
// nothing else about them moved.
//
// **WHY THE BODY MOVED AND NOT THE HEAD.** The second realm's entry (`bindings/js/index.wasm.mjs`) is a second
// module with **no `node:` specifier at all** (`design.md` §2: *"the arms differ in one function: how the module of
// free functions arrives"*), so it cannot import `index.mjs` — the head's five `node:` imports are STATIC and a
// realm without them cannot evaluate that module at all. **A SECOND COPY OF THE FIFTEEN MEMBERS WOULD BE THE
// DEFECT THIS FILE EXISTS TO PREVENT**: one construction, one instance shape, one refusal path, one copy.
//
// **AND THE BODY ASKS NOTHING ABOUT HOW ITS ADDON ARRIVED — THAT IS WHAT MAKES ONE COPY ENOUGH.**
// `storeCreate`'s first act is `const addon_ = withAddon()`, and `withAddon()` reads the module-level slot in
// `addon-slot.mjs`. On the Node arm that slot is filled by the walk `artefact.mjs` installs as a LOAD PATH; on the
// injected arm it is filled by the bindings the caller handed the WASM entry, through `installAddon`. **THE
// CONSTRUCTION'S BYTES DO NOT KNOW WHICH, AND MUST NOT.**
//
// **THE ONE PLACE THE TWO ARMS COULD HAVE DIVERGED IS THE RECEIVER, AND IT DOES NOT DIVERGE HERE AT ALL.** The
// package reaches the addon with `Reflect.apply(entry, state.receiver, args)` and `.call(state.receiver, …)` — the
// receiver-handed form — at every one of those sites, and `state.receiver` is still the instance object on BOTH
// arms (`Object.defineProperty(instance, STORE_INDEX, { value: id, … })`, below, publishes the store's own index on
// it). **ON THE INJECTED ARM THE HANDLE IS THAT ROW**: `addon-slot.mjs`'s reader answers a dispatch table whose
// members are the module's free functions with the receiver's own index prepended, so a free function that ignores
// `this` receives the handle at its FIRST position and the row the Node arm's Rust frame reads is the same row this
// arm's wrapper reads. **NO RECEIVER-HANDED SITE MOVES A BYTE, AND `state.receiver` KEEPS ITS NAME AND ITS VALUE.**
//
// **NO `node:` SPECIFIER APPEARS IN THIS FILE AND NONE MAY** — that is the whole of the seam, and it is asserted by
// a reachability read of the WASM entry's transitive set rather than by this sentence.
import { appendOwn, fail } from './refusal.mjs';
import { withAddon, boundaryReject } from './addon-slot.mjs';
import { VALUE_ARGUMENT_POSITION, accessorOrSymbolArm, arrayClass, classSpelling, extendedPath, hasLoneSurrogate, inDomainAddress, isAdmittedArray, isLawfulListenerElement, isPlainObjectCarrier, isPlainObjectValue, protoClass, shapeArmClass, targetSpelling, valueReject, valueTargetSpelling } from './class-decision.mjs';
import { encodeAddress, encodeFilePath, encodeJournalLength, encodeOpId, encodeTier, encodeValue, handleWire, inDomainHandle } from './carrier.mjs';
import { admittedConstraintBatch, admittedListenerBatch, constraintAddress, decodeBaseState, decodeJournalOp, decodeSegments, decodeValue, encodeConfig, spellConstraintAddress } from './frame.mjs';
// ⟶ `addressSpelling`'s import is DELETED 2026-11-01 with its last two readers (`B-6`'s and `B-4`'s messages,
// which now name no address at all — `D-98` §3.4). The function keeps its home and its other readers in the
// entry's other parts.
// **⟶ AND TWO NAMES JOIN THESE LISTS, 2026-11-17 — `U-STOREROOM-06 DELIVERY-SETTLE`.** **`settledAnswer` IS THE
// UNIT'S ONE SUSPENSION POINT** and this file's `delete` is one of the two arms that answer through it
// (`contract.md §3`: *"`index.mjs`'s `delete` — `:912` becomes the branch on the settle"*); **`defineBodyFailures` is
// the receipt's third accessor**, installed at the delete's build beside `discarded` and at the rollback's record
// beside `log` (`PIN-10`'s census: six own names, `Object.keys` unmoved). **NO OTHER NAME OF EITHER LINE MOVES.**
import { FORGET_PAIR, INSTANCES, STORE_INDEX, STORE_RETIREMENT, TERMINAL_ARM, appendRepairLeg, carryRefusal, closeCommit, crossTriggered, currentWindow, entryOf, installAttemptSeam, isStoreReceiver, openCommit, writeRefusal, openConstructionFileGuard} from './state.mjs';
import { commitPositionRefusal, constraintOverwrittenByListen, deliver, installListenRoute, installRegistrationDelivery, installRegistrationSave, installRegistrationSeam, listenerStandingAt, listenOn, registerOn, settledAnswer, settledAnswerSync, isSynchronousSettle, terminalArm } from './delivery.mjs';
import { ARGUMENT_POSITION_FIRST, addressSetKey, carryConstraint, constraintDetached, constraintPairKey, constraintRefuse, constraintSite, constraintUncarried, constraintDelete, constraintWrite, constraintsKernel, currentRaise, defineBodyFailures, defineDiscardWitness, defineReturnedValues, defineResolutionLog, enumerateConstraints, judgeReversal, registrationCrossing, restoreHeldPair, reversalWatch, unionAddressSets, withEmptyLog, witnessDiscardedReversal, witnessRaise, withdrawStanding } from './constraints.mjs';

// ---------------------------------------------------------------------------------------------
// THE SURFACE — `surface.md §2.9` item 1: the EIGHT verbs, and NOTHING else. `findAddress` is NOT exposed
// (`A63`), no `exists` verb exists (`docs/specs/storeroom-js/surface.md §2.9` item 3) and no release verb is declared (`A74`).
// ---------------------------------------------------------------------------------------------

/// **ONE MEMBER OF A HANDED VALUE, READ AS AN OWN DATA PROPERTY OR NOT AT ALL** — `[[GetOwnProperty]]`'s answer,
/// which consults no prototype chain (`D-35`'s read half, the reading `refusal.mjs` and the kernel take). Used by
/// the sweep's guard and by its refusal conversion, where the values read are a caller's own returned outcome and
/// a refusal this package threw.
function ownValue(value, name) {
  if (value === null || typeof value !== 'object') return undefined;
  const descriptor = Object.getOwnPropertyDescriptor(value, name);
  if (descriptor === undefined || !Object.hasOwn(descriptor, 'value')) return undefined;
  return descriptor.value;
}

/// **THE ACT'S CONVERSION OF A FIRED BODY'S THROWABLE — `PIN-10`, `Q-13`, AND IT IS TAKEN BEFORE THE ANSWER.**
/// **THE DELIVER PRECEDES THE ANSWER AT THIS INSTANT** (`PIN-2`: SAVE → DELIVER → THE ANSWER), so a body that
/// threw PRE-EMPTS it: the caller receives rank `21` `ListenerBodyThrew` and never the identity or the
/// `undefined` it would have had. **NOTHING IS UNDONE** (`Q-13`: *"the pair stands registered, its save stands,
/// and no withdrawal arm is declared"*) and **no rollback composes** — the composition was this registration's
/// own and it was spent before the delivery ran.
///
/// **THE SLOT IS CONSUMED HERE AND ITS ABSENCE IS THE ORDINARY ARM**: the act reads it once, at its own answer,
/// and nothing else in the package can see it — a value of the package's own state, exactly as `legDelivery` is.
function raiseListenerFailure(state) {
  const failure = state.listenerFailure;
  state.listenerFailure = null;
  if (failure === null || typeof failure !== 'object') return undefined;
  const at = ownValue(failure, 'address');
  listenerBodyRefused(Array.isArray(at) ? at : []);
  return undefined;
}

/// **THE SWEEP'S GUARD — ONE APPLIED-REPAIR BIT, CONSULTED AT THE ASK AND SET AT THE REPAIR — AND ITS SCOPE IS
/// THE SWEEP'S AND NOTHING ELSE'S** (`PIN-4` (i), (ii); `D-124` item 1; `D-125` item 4). It wraps a carried
/// pair's own body and answers EXACTLY what that body answered, except in one state:
///
///   * **THE SWEEP IS NOT THE ACT IN HAND** (`sweep.live !== true`) — **THE WRAPPER IS INERT**: the body is
///     invoked, its answer is handed back AS THE BODY MADE IT, and **no bit is read, no member is read and no
///     object is rebuilt.** **⟶ AND THIS IS THE STATE A PAIR IS LEFT IN WHEN THE CONSTRUCTION ANSWERS — THE
///     GATE 4 DEFECT THIS CLAUSE CLOSES.** The wrapper the sweep installs is registered with the kernel and
///     stored as the entry's element (`constraints.mjs`'s `carryConstraint`, `entry.fn = constraint`;
///     `kernel-attempt.mjs`'s `pair.constraint`), so **it outlives the sweep by construction and cannot be
///     un-installed by this frame**: re-registering the original body would ASK THE BODY AGAIN (and could land a
///     second repair), which is a second act and not a restoration. **SO THE SCOPE IS THE DEVICE**: `sweep` is
///     one object local to the construction, it is cleared the instant its last round ends, and from that byte on
///     the wrapper is a transparent identity over the caller's body — **the pair's every later refusal keeps its
///     `repair` and runs it**, which is what *"local to this construction and gone when it answers"* has to mean
///     where the body it wraps cannot be swapped back.
///
///   * **THE BIT IS UNSET** — the outcome crosses as the body made it, with its `repair` member wrapped by the one
///     wrapper that SETS the bit when the kernel invokes it. **The bit is set at the INVOCATION and not at the
///     credit**, which is the rule the act needs: a repair that ran and was then refused refuses the act, so no
///     later instant can read the bit as a repair that stood.
///   * **THE BIT IS SET AND THIS ASK IS A LATER ROUND'S (`suppress`)** — the pair would repair a SECOND time, and
///     **the repair is NOT handed over**: the outcome crosses with its message and without its `repair`, so the
///     kernel sees a violation with no repair registered, refuses the registration, and **no write of the second
///     repair is ever performed** (`PIN-4` (i): *"A pair may land AT MOST ONE REPAIR in a construction"*). The
///     `cycled` mark records that the refusal was a CYCLE, and the sweep converts it to rank `20`.
///   * **THE BIT IS SET AND THIS ASK IS INSIDE THE SAME REGISTRATION CALL** (`suppress` false, which is the
///     carry's own round) — the outcome crosses whole: **the re-run's cycle arm is the KERNEL's**
///     (`kernel-registration.mjs`'s `CYCLE_ARM`), so the within-call cycle refuses at rank `20` from the frame
///     that owns the attempt, and the shipped `KC` reading of every other refusing arm is unmoved.
///
/// **AND A PAIR ASKED AGAIN THAT PASSES IS NOT A CYCLE** (`D-125` item 4: *"asking is not repairing"*): an outcome
/// that is `true` carries no `repair` and crosses untouched, which is what makes an inconsistent result
/// decidable at all.
///
/// **⟶ AND THE TRANSFORM IS TAKEN ONLY WHERE THE KERNEL READS THE OUTCOME AS ITS MESSAGE ARM — THE GATE 4 DEFECT
/// THIS CLAUSE CLOSES.** The kernel takes an outcome's `repair` ONLY where `message` is an OWN member
/// (`kernel-registration.mjs`'s `Object.hasOwn(outcome, 'message')` guard; `kernel-attempt.mjs`'s three-arm read),
/// and **every other object is the corpus's own `VA-11` arm — a value outside the three declared arms, read as the
/// `{message}` arm and never as one of its own** (`PAR-C-5`). So a body that answers `{ repair }` and no `message`
/// registers NO repair at any instant the shipped tree asks it. **THE REBUILT OUTCOME INVENTED THAT MEMBER**: it
/// handed the kernel `{ message: undefined, repair }`, which is an OWN-message outcome carrying a repair, so **one
/// body's one outcome read one way at a creation and the other way at `addConstraint` — the pair repaired at the
/// creation and ran nothing at the registration, on the same bytes.** **THE FIX IS THE TEST THE KERNEL MAKES**: the
/// own `message` is read FIRST, and where it is absent the outcome crosses UNTOUCHED — **no member the body did not
/// return is added, no marker is set (a repair that is never handed over is never invoked), and the suppression
/// below is reachable only on an outcome that carries a repair the kernel would actually run.** That is what makes
/// the guard's own claim — *it answers EXACTLY what that body answered* — true at every instant.
///
/// **NO MEMBER IS MINTED AND NO STATE IS MINTED BEYOND THE BIT**: the marker is a local row, the scope object is
/// the construction's own, and **the outcome crossing the transforming arm carries EXACTLY the body's own `message`
/// and its wrapped `repair` — the two members the kernel reads, and never a third it would have to ignore.**
function sweepGuarded(body, marker, sweep, suppress) {
  return function sweepGuardedBody(context) {
    const outcome = body(context);
    // **THE SCOPE IS THE SWEEP'S: ONCE IT ANSWERS, THE CALLER'S BODY HAS THE INSTANT TO ITSELF** (the defect
    // closed at the head of this block).
    if (sweep.live !== true) return outcome;
    if (outcome === null || typeof outcome !== 'object') return outcome;
    // **THE KERNEL'S OWN ARM TEST, TAKEN HERE SO THE GUARD CANNOT WIDEN IT** (`VA-11`; see the clause above).
    if (Object.hasOwn(outcome, 'message') !== true) return outcome;
    const repair = ownValue(outcome, 'repair');
    if (typeof repair !== 'function') return outcome;
    if (suppress === true) {
      marker.cycled = true;
      return { message: ownValue(outcome, 'message') };
    }
    return {
      message: ownValue(outcome, 'message'),
      repair: function guardedRepair(record) {
        marker.applied = true;
        return repair(record);
      },
    };
  };
}

/// **WHETHER TWO ADDRESSES ARE THE SAME ADDRESS** — segment for segment, by value, with no join and no spelling.
/// The creation's delivery groups the adopted elements BY ADDRESS (`PIN-6` (i)), so the grouping's equality is
/// taken here once rather than re-derived per comparison.
function sameSegments(first, second) {
  if (!Array.isArray(first) || !Array.isArray(second)) return false;
  if (first.length !== second.length) return false;
  for (let i = 0; i < first.length; i += 1) {
    if (first[i] !== second[i]) return false;
  }
  return true;
}

/// **AN ADDRESS'S OWN BARE SPELLING — segments joined by `/`, no quoting** — the `<SEGMENT>` slot the store's
/// generator takes (`§8.2`, and `kernel-registration.mjs`'s `registrationRefusal` spells the same way). The
/// generator quotes the subject it is handed, so a quoted spelling here would render `''a''`.
function spellAddressBare(address) {
  let spelled = '';
  for (let i = 0; i < address.length; i += 1) {
    spelled += i === 0 ? String(address[i]) : `/${String(address[i])}`;
  }
  return spelled;
}

/// **WHETHER AN ADDRESS RESOLVES IN THE REGISTER** — `PIN-7`'s qualifier, read at the store's own `read`.
///
/// **ABSENCE IS THE WALK'S ABSENCE CLASSES, AND THERE ARE TWO OF THEM — `AddressNotFound` AND
/// `LeafHasNoDownstream`** (`D-198` item 2, repairing `D-197` item 3). **`D-123` item 3** is the first ruling this
/// carries: *"No listener is asked to fire for a node that is not there"* — and a `leaf` with segments remaining is
/// a node that is not there: the walk fails `leaf_has_no_downstream` (`src/store.rs:1424`–`:1430`) and `read`
/// propagates that status **unconverted** (`:2755`–`:2762`), so `read(['a','b'])` where `["a"]` stands at a scalar
/// answers `LeafHasNoDownstream` and NOT `AddressNotFound`. **`PIN-7`** is the second: *"a listener whose watched
/// address does not resolve is not fired, and that is not a refusal"* — **and it does not say WHICH status spells
/// "does not resolve", so the pin's subject is the walk's own classes and not one of them.**
///
/// **PRESENCE IS `ReadTargetIsBranch` AND A VALUE** — the store's own answer for an address a CONTAINER stands at,
/// which is present and is exactly what `PIN-7` distinguishes from absent, and any value the walk answers.
/// **IT IS NOT WIDENED TO *"any other code means present"***: that sentence was the defect (a walk class read as a
/// value), and it is not its shape — **a third absent class a later store adds is a THIRD NAME HERE, never a
/// default.** **NOTHING IS MINTED, NO LOG ENTRY IS APPENDED AND NOTHING IS THROWN**; the read is the
/// construction's own act and opens no commit.
function registerHolds(state, address) {
  try {
    state.receiver.read(address);
    return true;
  } catch (refused) {
    const status = ownValue(refused, 'status');
    // THE TWO ABSENT CLASSES, NAMED AT THE BYTE: `AddressNotFound` (`D-123` item 3) and `LeafHasNoDownstream`
    // (`D-198` item 2; `PIN-7`). Everything else — `ReadTargetIsBranch` included — is present.
    return status !== 'AddressNotFound' && status !== 'LeafHasNoDownstream';
  }
}

/// **A LISTENER BODY'S THROW AT A REGISTRATION INSTANT, REFUSED AT RANK `21` `ListenerBodyThrew`** (`PIN-10`;
/// `D-124` item 2, the minted member). **THE SENTENCE IS THE STORE'S GENERATOR'S** (`§8.2`'s row for the member)
/// **AND THE CLAUSE IS THIS PACKAGE'S**, appended as every boundary refusal appends one: **the body's own
/// throwable is the caller's and is never rendered as this package's text.** **NO ROLLBACK COMPOSES AND NOTHING
/// IS WITHDRAWN** (`PIN-10`: the delivery sits after the saves), and the member this refusal crosses with is the
/// store's own closed set's — the package carries it and mints nothing (`DD-40`).
function listenerBodyRefused(address) {
  boundaryReject(
    'ListenerBodyThrew',
    spellAddressBare(address),
    'the listener body threw at the registration instant, and the throwable it raised is its own and refuses the act instead of crossing as itself',
    'listeners',
  );
}

/// **THE CREATION'S AND THE BOOT'S DELIVER — THE ADOPTED SET ∩ THE ADDRESSES THAT RESOLVE** (`PIN-6` (i), (iii),
/// (iv); `PIN-2`; `D-123` item 2; `D-125` item 1).
///
/// **ONE `deliver` CALL PER ADDRESS, IN CREATION ORDER, WITH THE RUNNING HANDLE LIST HELD ACROSS THE CALLS** — the
/// reversal's own mechanism, spelled here as it stands at `constraints.mjs:3009`–`:3037` — so **an identity two
/// addresses would fire fires ONCE, at the first address that names it** (`PIN-6` (iii); `surface.md §2.4` rule
/// 3), and `deliver`'s own snapshot, dedupe and one-invocation rules are unmoved.
///
/// **THE ONE ARGUMENT IS THE LISTENER'S OWN WATCHED ADDRESS** (`PIN-6` (iv); `Q-3`'s default) — the address the
/// call is made for — and **an address that does not resolve is SILENT** (`PIN-7`): no invocation, no code, no log
/// entry and no throw, with the construction returning its instance.
///
/// **A FIRED BODY'S THROWABLE REFUSES THE CONSTRUCTION AT RANK `21`** (`PIN-10`; `D-124` item 2): the instance
/// does not exist, **no rollback composes** (the saves the registrations' own closes made already stand —
/// `PIN-12`), and the refusal crosses through `listenerBodyRefused` above. **AN EMPTY SET IS A COUNT OF ZERO AND
/// NOT SILENCE** (`PIN-6` (v)): a construction that adopted nothing, or whose adopted addresses all fail to
/// resolve, delivers nothing and answers its instance.
function deliverAtTheCreation(state, adopted) {
  const delivered = [];
  for (let position = 0; position < adopted.length; position += 1) {
    const watched = adopted[position].address;
    let named = false;
    for (let earlier = 0; earlier < position; earlier += 1) {
      if (sameSegments(adopted[earlier].address, watched)) {
        named = true;
        break;
      }
    }
    // ONE CALL PER ADDRESS: the FIRST adopted element that watches it is the call's own position.
    if (named === true) continue;
    if (registerHolds(state, watched) !== true) continue;
    const owed = [];
    for (let each = position; each < adopted.length; each += 1) {
      if (sameSegments(adopted[each].address, watched) !== true) continue;
      const handle = adopted[each].handle;
      let seen = false;
      for (let matched = 0; matched < delivered.length; matched += 1) {
        if (delivered[matched] === handle) {
          seen = true;
          break;
        }
      }
      if (seen === true) continue;
      appendOwn(delivered, handle);
      // **THE ELEMENT `deliver` READS**: the identity it resolves and the watched address it is handed, and no
      // address of the store's own — a bare `{address, handle}` record, which is the store's own set's shape.
      appendOwn(owed, { address: watched, handle });
    }
    if (owed.length === 0) continue;
    try {
      deliver(state, owed, watched);
    } catch (thrown) {
      listenerBodyRefused(watched);
    }
  }
  return undefined;
}

/// `docs/specs/storeroom-js/surface.md §2.1`: `storeCreate(cfg)` takes ONE plain object carrying the store's FOUR declared keys, passes them
/// through WITHOUT adding a default, a rename or a fifth key (`DD-36`) — **the as-filed *"THREE declared
/// keys … a fourth key"* is read THROUGH this re-spelling, at `docs/specs/storeroom-js/surface.md §2.1`'s `cfg` block dated 2026-10-15 and its
/// dated clause of 2026-10-16, and a CALLER-SUPPLIED key beyond the four is IGNORED, never refused
/// (`contract.md §7.1`; `§8.1`'s complement)** — and **never returns a partial instance** — it throws the
/// single failure form instead. **⟶ `docs/specs/storeroom-js/surface.md §2.1`'s dated clause (a), LANDED 2026-10-11
/// BY THE `Q1` CONTRACT AMENDMENT, RE-DERIVES THE MEMBER FIGURE THIS SENTENCE CARRIED: *"the object it
/// returns carries EXACTLY the one own member `surface.md §2.4` item 5 (a) declares, and not one member
/// beside it"* STANDS BYTE-FOR-BYTE ABOVE AND IS READ THROUGH THIS CLAUSE — from this date the member set
/// is `{ register, on, off }`, THREE OWN MEMBERS AND NOTHING ELSE — **⟶ AND THAT FIGURE IS RE-SPELLED IN PLACE, 2026-10-16 BY THE FILE-TIER-SAVE COMMENT PASS: *"THREE OWN MEMBERS"* IS THE 2026-10-11 FIGURE OF THE CLAUSE ABOVE AND NOT THE OPERATIVE ONE, WHICH IS `{ register, on, off, settle }`, FOUR OWN MEMBERS AND NOTHING ELSE** — the fourth being the `A116` ORDERING SEAM, the ONE member the KERNEL calls and the entry implements (`docs/decisions.md` `A116` (D1): the set *"opens by ONE clause"* to carry it; (D3): the lift is NARROW, so NO FIFTH member; its own home is `surface.md §2.4` item 9, and a CALLER's addressable sub-surface stays the three there declared), the count read at `surface.md §2.7` item 8 AS AMENDED (the as-filed `{register, on, off}` there is *"SUPERSEDED AS FIGURES"* and reads `{register, on, off, settle}`), at `§2.11` clause 7, and by the live battery's `FTS-12.1`, whose members are exactly those four. And `docs/specs/storeroom-js/surface.md §2.4` item 5 (a)'s *"one own
/// member"* is superseded AS A MEMBER-SET FIGURE at its own `§` by the same amendment (`surface.md §2.11` clause 7: *"the instance's member set stays `{ register, on, off, settle }`"*).** **THE MODULE
/// NAMESPACE IS UNMOVED at the eight declared verbs: neither new member is a named export, because both
/// are reached through THIS factory's own product and through nothing else** (`surface.md §2.1`'s dated
/// clauses (a)–(b); `A79`).
///
/// **⟶ AND THE FILE RULE IS ONE RULE, KEPT AT THIS FRAME — 2026-11-17** (`D-198` item 1; `A55`'s *"every
/// construction that fails leaves nothing behind"*; `D-197` item 2's three dispositions).
///
/// **THE STATE IT ENDS, AT THE BYTES.** `D-173`'s guard was opened before the one filesystem act and undone at
/// ONE place inside the registration sweep's `catch`, so ONE STATE had THREE DISPOSITIONS: a **post-round
/// rank-`19`** refusal called `boundaryReject` — which THROWS — from a line ABOVE that `undo()`, so the `undo()`
/// was **dead code on that arm** and the file the construction created **STOOD** (`CSW-20`, `CSW-19`); every
/// other refusal fell through to it and the file **was removed**; and a **rank-`21`** delivery refusal reached
/// **no guard at all** and the file **STOOD** (`CSW-10`). **So `A55` was true on one arm of three, and the line
/// between two of them was a status comparison inside a refusal conversion — which is nobody's decision.**
///
/// **THE FORM CHOSEN — THE WHOLE CONSTRUCTION IN ONE `try`, RE-THROWN — AND WHY `undo()` AT EACH ARM WAS
/// REFUSED.** The rule is *"the file the construction CREATED is removed on EVERY refusal the construction
/// reaches after the create, and ONLY that file"*, so the frame that owns the file's whole lifetime states it
/// once. **Every refusal this construction can reach is a THROWABLE out of `constructStore` below**: the
/// store's own `storeCreate` refusal, the sweep's carry, its converted post-round verdict, a constraint or
/// repair body that threw, a store code, a refusal met in the listeners' arming walk, and the rank-`21`
/// delivery seat. **So no arm is enumerated, no arm can be forgotten, and a later pass that adds one is
/// covered by construction rather than by a second visit to this file.** **A `return` cannot bypass it** — the
/// passing path leaves by `return instance` and this `catch` is reached only by a throwable, so the undo cannot
/// run on a construction that answered. **A `finally` with a flag was refused for the opposite reason**: it runs
/// on the passing arm too, and a flag consulted there is the second place a later arm could disagree with.
///
/// **AND THE GUARD'S OWN BOUND IS UNTOUCHED, WHICH IS THE HALF THAT PROTECTS THE CALLER** (`state.mjs:1053`–`:1072`,
/// where the `existed` rule is stated and `openConstructionFileGuard` is the one opener; the test is
/// `bindings/js/index.mjs:163`–`:172`, the node arm's one installation): `undo()` removes a file **only where THIS
/// CONSTRUCTION made it**, so a file that was there before the call is never touched (`CAW-3`; `CFG-2`). **THE SLOT IS
/// A VARIABLE OF THIS FRAME AND MINTS NO MEMBER** on any record, attempt, op, instance or declared shape (`A117` (D6)):
/// the body writes it at the instant the guard opens, which is before the construction's one filesystem act.
export function storeCreate(cfg) {
  const fileGuardSlot = { guard: null };
  try {
    return constructStore(cfg, fileGuardSlot);
  } catch (refusal) {
    // **ONE REFUSAL LEFT THE CONSTRUCTION'S FRAME — AND ONLY A REFUSAL DOES.** The file, where this call made
    // one, is this call's to remove; **the refusal then crosses UNCHANGED**, because `fail`'s and
    // `registrationCrossing`'s forms are the caller's own and this frame converts nothing.
    if (fileGuardSlot.guard !== null) fileGuardSlot.guard.undo();
    throw refusal;
  }
}

/// **THE CONSTRUCTION'S OWN BODY — EVERY STEP, EVERY REFUSAL AND THE ARMS IT HANDS BACK — INSIDE THE ONE FRAME
/// `storeCreate` ABOVE WRAPS** (`D-198` item 1). **THE FILE GUARD IS OPENED WHERE IT ALWAYS WAS**, before
/// `addon_.storeCreate` — the construction's one filesystem act — and it is published into the frame's own slot
/// so that the wrapper's `catch` is the ONE place a post-create refusal removes the file. **Nothing else about
/// this body's order moves**: the build, the sweep-with-its-saves, the listeners' arming, the one delivery seat
/// and the answer stand where `D-191`'s four steps and `PIN-2`'s order left them.
function constructStore(cfg, fileGuardSlot) {
  const addon_ = withAddon();
  // **⟶ THE CONSTRUCTION'S OWN READ OF THE CALLER'S `cfg` STANDS OUTSIDE THE BOUNDARY'S CATCH — CORRECTED
  // 2026-10-17 (`A64`'s one form read with `surface.md §2.5` item 5 (e); the ruling *"catch a throw from a
  // repair and encapsulate the message to distinguish forgeries"*).**
  //
  // **THE DEFECT IT CLOSES, NAMED AT ITS BYTES: the walk below READS THE CALLER'S OWN PROPERTIES — `cfg`'s
  // four declared keys by `Object.hasOwn` and by the member reads `encodeConfig` performs — so a `cfg`
  // carrying an own ACCESSOR is a caller's own body, and a `get` that THROWS is a CALLER'S OWN THROWABLE.
  // While this read stood INSIDE the `try`, that throwable reached `fail`, which constructs THE STORE'S
  // SINGLE FORM out of whatever it is handed: `storeCreate({ journalLength: 64, listeners: [],
  // get constraints() { throw { status: 'AddressMalformed', message: 'FORGED BY THE CALLER' } } })` answered
  // `{"status":"AddressMalformed","message":"FORGED BY THE CALLER"}` — A CALLER-CHOSEN STATUS CARRIED AS
  // THIS STORE'S OWN REFUSAL — a thrown `TypeError` answered `{status: undefined, message: '…'}`, a thrown
  // bare string lost its message entirely, and a thrown `undefined` or `null` made the read itself fault on
  // `refusal.status`. **THE DEFECT WAS NEVER *"a caller can forge a status"* BUT *"A CALLER'S OWN EXCEPTION
  // IS CAUGHT AND RE-SHAPED BY A PATH THAT ASSUMES IT IS THE STORE'S."**
  //
  // **THE FIX IS THE SCOPE AND NOT A NEW FORM: the walk that READS THE CALLER'S OWN VALUES stands outside
  // the catch, so the caller's own body's throwable PROPAGATES AS ITSELF — the same value, wearing no member
  // this unit minted and no status of the store's closed set — while `fail` is reached on this path by THE
  // ADDON'S OWN REFUSAL ALONE, which is the ONE provenance `docs/specs/storeroom-js/surface.md §2.5`'s two-member form belongs to.** **AND THE
  // CLAUSE THIS IMPLEMENTS IS `surface.md §2.5` ITEM 5 (e)'s OWN RULE CARRIED TO THIS SITE** — *"a rejection
  // is NEVER A RAW HOST ERROR — a `TypeError` … a string thrown, or any host object escaping from the
  // boundary's own frame is a FINDING at whatever site produced it, not a rejection"* — read with
  // `kernel-surface.md §2.3` item 1's body-throw clause, which fixes the SAME disposition for the two
  // caller-side functions this unit registers: **a caller's body's throwable is *"NOT a kernel state and NOT
  // a store state"* and reaches the caller UNCHANGED.** **NO CODE, NO MEMBER AND NO MESSAGE MOVES ON ANY ARM
  // THE CALLER'S `cfg` IS LAWFUL: where `encodeConfig` RETURNS, this function's boundary call, its catch and
  // `fail` are the bytes they were.**
  const encoded = encodeConfig(cfg);
  // **⟶ THE WIRE'S ONE MORE FACT, SET HERE AND NOWHERE ELSE, 2026-11-17 — `D-137` ITEM 3, VERBATIM: *"the PACKAGE sets
  // it when `saveCall` is present and `filePath` is absent"*** (`D-132` item 1's third `file` entry condition, carried to
  // the store as `durable_without_path`). **It is not a `cfg` key and the caller spells nothing**, so `cfg` keeps its key
  // set and `DD-36`'s refusal of a key the package injects is not engaged. **The instant is the hand-on and it is the only
  // one where both facts are known**: `encodeConfig` has already refused the pair that carries both keys (`D-144` item 7),
  // so `saveCall` present implies `filePath` absent — and the second test is still spelled, because the wire fact means
  // exactly the conjunction. **The member is defined and not assigned** (`[[Set]]` walks the chain and a caller's accessor
  // at this name would turn a lawful construction into a raw host `TypeError`).
  if (Object.hasOwn(cfg, 'saveCall') && !Object.hasOwn(cfg, 'filePath')) {
    Object.defineProperty(encoded, 'durable_without_path', {
      value: true,
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  // **⟶ STEP 2 OF THE CONSTRUCTION'S ACT ORDER — THE BATCH'S MEMBER CHECKS, ADDED 2026-10-24 (`D-26`, `D-27`;
  // `docs/L1/surface-deltas.md` §3.1).** (`B-1` the function check, `B-2` the within-batch uniqueness check,
  // `B-3` the cross-kind check against the construction's adopted listeners, per element and ascending.)
  //
  // **WHERE IT SITS, AND WHY THE POSITION IS THE RULING'S AND NOT A PREFERENCE.** Every check **precedes any
  // filesystem act**, and **the construction's FIRST filesystem act is inside `addon_.storeCreate(encoded)`**
  // — `encodeFilePath` class-tests the value and the path probe is the store's. **So this is the last instant
  // at which a refusal can leave nothing behind**, which §10.4 part 5 requires (*"every construction that
  // fails leaves nothing behind"*), and a check placed in the arming loop below would refuse AFTER the
  // exclusive create had left the store's own zero-length file on disk.
  //
  // **AND IT IS WHY STEPS 5 AND 6 COMMUTE.** Under `D-22`/`D-24` the pair's home entry is created under the
  // caller's own `id`, and `listen`'s purge is total over the entries the handle names — so a batch `id` equal
  // to an adopted listener's `handle` would have made the order of step 5 and step 6 a correctness matter,
  // whichever ran second purging the first. **Step 2 removes the colliding state before either act runs, so
  // that order becomes unobservable and stays as filed** (`D-26`'s open question, answered by `D-27` as *"an
  // information dependency"* rather than as a sequence).
  //
  // **THE VALUE IT ANSWERS IS THE ADMITTED LIST — ONE ENTRY PER ELEMENT THE STORE WOULD ADMIT, CARRYING THE
  // FORWARDED `constraint` MEMBER — AND IT IS WHAT STEP 5 ARMS.** `D-26` item 3: *"the boundary carries the
  // PAIR and the package arms the SUBSTANCE"*; `D-27` item 1: *"Functions are armed"*.
  const batch = admittedConstraintBatch(cfg);
  // **⟶ AND STEP `2`'S SECOND WALK, BESIDE IT AND FOR THE SAME REASON — `PIN-8`, `PIN-9`, `D-123` item `2`,
  // 2026-11-06.** **A `cfg.listeners[]` ENTRY THAT CARRIES NO FUNCTION IS REFUSED HERE, BEFORE ANY FILESYSTEM
  // ACT** — so no file is ever created for it (`contract.md §10.4` part `5`) — in the form this position already
  // answers with (`AddressMalformed` naming `listeners`, `frame.mjs`'s own `boundaryReject`, and NO CODE IS
  // MINTED FOR IT). **THE VALUE IT ANSWERS IS THE ADOPTED LIST — ONE ENTRY PER ELEMENT THE STORE WOULD ADMIT,
  // CARRYING THE FORWARDED `listener` MEMBER — AND IT IS WHAT THE ARMING WALK BELOW ARMS**: the element's third
  // member never crosses (`frame.mjs`'s projection strips it) and **THE PACKAGE ARMS THE SUBSTANCE**, so the
  // adopted handle holds a body from the instant the instance exists.
  const adopted = admittedListenerBatch(cfg);
  // **⟶ AND THE CONSTRUCTION'S FILE GUARD OPENS HERE, BEFORE THE ONE FILESYSTEM ACT — 2026-11-17** (`SS-9`; `A55`'s
  // *"leaves nothing behind"*). **The store's exclusive create at step 4b makes its zero-length file, and the registration
  // sweep BELOW is the FIRST refuser that runs AFTER it**: a constraint body that throws at its own registration answers
  // `ConstraintBodyThrew` and, without this guard, left that file on disk. **`openConstructionFileGuard` answers `null` on a
  // realm with no filesystem and on a construction with no path**, so the injected arm and every `mem`/`saveCall` store
  // reach none of this.** **⟶ AND *"THE FIRST"* IS THE CORRECTION, 2026-11-17: it is not the only one** — the listeners'
  // arming walk and the rank-`21` delivery seat run after it too, and the sweep's own conversion throws from above the
  // `undo()` this guard once had, **which is why the removal now belongs to the frame and not to that `catch`**
  // (`D-198` item 1; `D-197` item 2; `CSW-10`).
  //
  // **⟶ AND IT IS PUBLISHED INTO THE FRAME'S OWN SLOT AND NOT UNDONE HERE — 2026-11-17** (`D-198` item 1). The
  // slot is written BEFORE the one filesystem act and read by `storeCreate`'s `catch` alone, which is reached
  // only by a refusal that leaves this frame: **so the removal is stated once, at the frame that owns the file's
  // lifetime, and no arm of the sweep, the arming walk or the delivery seat has to remember it.**
  fileGuardSlot.guard = openConstructionFileGuard(
    cfg !== null && typeof cfg === 'object' && Object.hasOwn(cfg, 'filePath') ? cfg.filePath : undefined,
  );
  let id;
  try {
    id = addon_.storeCreate(encoded);
  } catch (refusal) {
    // **`D-77`'s `null` ARM**: the construction's own refusal is about a `cfg`, an artefact or a store path
    // and never about an act at an address, so the member is present and names nothing.
    fail(refusal);
  }
  // **ONE HANDLE PER TOKEN PER INSTANCE**: the map is read in BOTH directions, so a token the store
  // returns twice (a lawful duplicate, `docs/specs/storeroom-js/surface.md §2.4` rule 3) reaches the caller as the SAME opaque value.
  // **THE PACKAGE'S OWN REGISTRY, ONE PER INSTANCE** (`surface.md §2.4`): the opaque handle -> the
  // caller's FUNCTION. **`unlisten` withdraws the store-side home entry and NEVER the function** (`docs/specs/storeroom-js/surface.md §2.4`
  // rule 4, `DD-15`), so `unlisten` removes no entry, and a re-registration of a handle REPLACES its entry
  // (rule 2, never a fan-out). **⟶ AND `off` — the ONE declared member that DOES remove an entry —
  // removes THE ONE THE HANDLE NAMES** (`docs/specs/storeroom-js/surface.md §2.4` item 7 (b); `DD-53`), while the instance's own state is
  // still released with the instance and by nothing else (`DD-17`; `A74`: `off` is not a release verb).
  // **⟶ AND `withheld` IS GONE WITH THE ADOPTION MACHINERY, 2026-10-18** (`docs/specs/storeroom-js/surface.md §2.4` item 9's
  // adoption-machinery clause, whose item `(i)` disposes of this very name: *"the WITHHOLD as a declared
  // STATE is WITHDRAWN WITH THE MEMBER THAT HELD IT"*). **NO WRITE-IN-FLIGHT SET, NO LEDGER AND NO DELIVERED
  // MARK STANDS ON THIS INSTANCE**: the kernel drives every write and its terminal arm is the delivery's one
  // instant, so the entry has nothing to withhold.
  // **`constraints` IS THE ENTRY'S OWN REGISTRY OF THE PAIRS IT CARRIES** (`surface.md §2.12` item 1's
  // preamble clause (a)–(b)): keyed by `(address, id)`, holding the pair's element and ITS address's own
  // spelling. **⟶ FROM 2026-10-18 IT IS A READ MODEL AND NOTHING MORE** (`docs/specs/storeroom-js/surface.md §2.12` item 1's amended clause
  // (iii)): the write path reads the STORE'S OWN `triggered` set and the KERNEL'S registry, and **NO
  // WRITE-PATH BRANCH OF THIS FILE IS TAKEN ON THIS MAP'S CONTENTS** — its one reader is `a.constraints()`.
  // **IT IS POPULATED BY THE ONE ACT BOTH ROUTES REACH AND BY NOTHING ELSE** (`carryConstraint` below), and
  // **`leg` IS THE SLOT THE NESTED FOUR-POSITION CALL THE KERNEL'S STORE LEG MAKES LEAVES ITS OWN RETURNED
  // RECORD IN**, so that a kernel-driven write answers the record its own write returned rather than a copy
  // of it (`docs/specs/storeroom-js/surface.md §2.12` item 1's stage 2).
  //
  // **⟶ AND THE ADOPTION MACHINERY IS REMOVED WHOLE, 2026-10-18** (`docs/specs/storeroom-js/surface.md §2.4` item 9's adoption-machinery
  // clause, the three architect's rulings of that date): **`withheld`, `adopted`, `answered` and `delivered`
  // are GONE WITH `settle`**, because they existed only to marshal ONE delivery BETWEEN TWO ACTORS — a
  // caller who made a bare write and a kernel which drove the other. **RULINGS `(2)` AND `(3)` LEAVE ONE
  // ACTOR**: the kernel drives every write, so there is nothing to marshal and the machinery has no state to
  // hold. **THIS IS WHERE THE DOWNSTREAM `DEF-D` DEFECT LIVED** — an abandoned adoption consumed by the next
  // unrelated write — and its SUBSTRATE, not its symptom, is what this removal takes.
  // **⟶ `state.tokens` IS DELETED AND `state.registry` TAKES THE ONE MAP'S SHAPE — `U-STOREROOM-HELD-LISTENER-IDENTITY`.**
  // **THE ONE MAP IS `Map<handle, {fn, off}>`, KEYED BY THE HANDLE STRING** (`identity-and-domain.md §4` item
  // 5; `P: docs/pending.md · P-6`, fork (d): *"the map becomes `Map<handle, {fn, off}>`, keyed by the identity
  // the addon also holds"*; `P: docs/pending.md · (AD-1)`: the value record is `{ fn, off }` *"and nothing
  // else. There is no `token` property"*). **`state.home` SURVIVES AS THE MIRROR** — its column is now the
  // CALLER'S OWN HANDLE and not a token (`identity-and-domain.md §1` item 2 (ii)) — **and `state.constraints`
  // stays the read model.**
  // **⟶ AND `establishing` IS DELETED 2026-11-01 (`D-99`'s ANSWERED clause; `C-18`, §9.3), SO THIS MEMBER'S
  // OWN SEVEN-OCCURRENCE CENSUS CLOSES AT ZERO.** The clause that stood here declared a marker — *"the `id` of
  // the pair the kernel is right now registering, and nothing else"* — and named its purpose as *"how `B-6`'s
  // cross-kind test still knows the act is a CONSTRAINT's own registration and not a listener's"*. **BOTH
  // SENTENCES ARE WITHDRAWN, AND THEY STAND AS TEXT READ THROUGH THIS ONE:** the act that needed the exemption
  // **does not pass the test at all** any more, because the kernel's registration reaches the store through its
  // OWN ROUTE (`LISTEN_ROUTE`, `delivery.mjs`'s `listenOn`) and the cross-kind test lives on the CALLER's
  // members and nowhere else. **SO: NO MARKER LANDS, NO BRACKET LANDS AT ANY OF THE FOUR SITES, AND `Q-1`'S
  // RESIDUAL (`docs/L1/cross-kind-handle-only.md` §7) DISAPPEARS WITH THE MARKER RATHER THAN BEING ACCEPTED OR
  // TIGHTENED** — a constraint body that calls `listen('<its own pair id>', …)` during its own registration is
  // now refused at `B-6` exactly as any caller's act is.
  const state = {
    home: [], registry: new Map(), constraints: new Map(), leg: null, receiver: null,
    // **⟶ AND THE LEG'S SETTLE, ADDED 2026-11-17 — THE EIGHTH SLOT, BESIDE `leg` AND FOR ITS OWN REASON**
    // (`U-STOREROOM-06 DELIVERY-SETTLE`; `contract.md §3`'s `state` literal row: *"the **eighth** slot: `legSettle:
    // null`, beside `leg: null`"*; `design.md §2` row `3`: *"the one place the *leg's* settle can live, exactly as
    // `leg` holds the leg's record"*).
    //
    // **THE RULING IT CARRIES, `PIN-8`, VERBATIM: *"`state.legSettle` has exactly **one writer** (`terminalArm:987`)
    // and **one reader-and-clearer** (`constraintWrite`'s tail, synchronously, before `settledAnswer` is invoked);
    // its value is `null` at every microtask boundary; and a nested write's own tail clears its own value before the
    // enclosing assignment is made."***
    //
    // **IT IS A VALUE OF THE PACKAGE'S OWN STATE AND NOT A MEMBER OF ANY RECORD** (`surface.md §2.1` (e) item 1),
    // exactly as `leg` and `legDelivery` beside it are: `null` on every path that delivered nothing that suspended,
    // and `null | Promise<readonly BodyFailure[]>` for the one synchronous span between `terminalArm`'s assignment
    // and `constraintWrite`'s read. **IT MINTS NO COUNTER, NO MAP, NO RECORD, NO COMMIT AND NO WINDOW** — the started
    // count lives in `deliver`'s own local and its settlement in `deliver`'s own answer (`contract.md §3`), so this
    // slot is a CARRIER across one frame boundary and never a second source of the same fact.
    legSettle: null,
    // **⟶ AND THE CALLER'S SAVER IS HELD HERE — THE NINTH SLOT, ADDED 2026-11-17** (`U-STOREROOM-04 SAVE-CALL`).
    //
    // **A JAVASCRIPT FUNCTION CANNOT CROSS INTO RUST AT ANY DEPTH**, so the caller's function is **THE PACKAGE'S TO HOLD**:
    // `encodeConfig` tests its class and projects nothing, and this slot is where the substance lives — **armed once at
    // the construction and read once at the terminal arm**, exactly as `state.registry` holds a listener's function for the
    // delivery. **It is a value of the package's own state and not a member of any record**, **`null` where the caller
    // supplied none** — the absent form the terminal arm tests, so the `file` arm and the `saveCall` arm are told apart by
    // one value and by nothing else. **No member is added to the instance**: fifteen stays fifteen.
    saveCall: Object.hasOwn(cfg, 'saveCall') ? cfg.saveCall : null,
    // **⟶ AND THE RESIDUE'S DELIVERER, ADDED 2026-10-29 — A PRIVATE FACT ABOUT WHICH ACT OWNS A LEG'S
    // DELIVERY.** The terminal arm performs `surface.md §2.7` item 7's delivery for a kernel-driven WRITE
    // (`delivery.mjs`'s `terminalArm`), and it is the delete's OWN member that performs it (`D-49` declared that
    // delivery the window whose check never ran, and this build does not move it). **IT IS A VALUE OF THE
    // PACKAGE'S OWN STATE AND NOT A MEMBER OF ANY RECORD** (`surface.md §2.1` (e) item 1: a record, a commit
    // and a Map are never own members of the product): `'arm'` on every path that does not say otherwise, and
    // `'member'` for the instant a `delete` stands in, restored in the same `finally` as the leg itself.
    legDelivery: 'arm',
    // **⟶ AND THE TWO VALUES THE REGISTRATION INSTANTS' DELIVERY OWES — `D-125` ITEM `1`, 2026-11-06.**
    // **`registrationDelivery` SAYS WHICH SET THE INSTANT IN HAND DELIVERS**: `'adopted'` for the construction
    // and a boot — `PIN-6` (i)'s adopted ∩ existing, delivered by `storeCreate`'s own seat below — and
    // `'triggered'` for `addConstraint` and a re-arm, where `PIN-6` (ii) makes the set *"THE STORE'S OWN
    // `triggered`"* and `delivery.mjs`'s registration-delivery channel delivers it from the registration's own
    // passing close. **A VALUE OF THE PACKAGE'S OWN STATE AND NOT A MEMBER OF ANY RECORD**, exactly as
    // `legDelivery` above is.
    registrationDelivery: 'adopted',
    // **AND THE SLOT A FIRED BODY'S THROWABLE WAITS IN** (`PIN-10`, `Q-13`): the channel catches it rather than
    // raising it through the kernel's frames, and the ACT that called the registration converts it into rank
    // `21` `ListenerBodyThrew` before it answers. `null` on every arm that delivered cleanly.
    listenerFailure: null,
  };
  // **⟶ THE RECEIVER IS THE STORE OBJECT ITSELF, AND THE INTEGER THE PACKAGE USED TO HAND ACROSS IS NOT
  // HANDED AT ALL** (`receiver-and-refusal.md §1`; `js-unwrap.md §4`). The addon resolves its store from the
  // receiver, reading the index the package published as the object's own NON-ENUMERABLE row (`STORE_INDEX`
  // below) — so **`state.id` HAS NO SITE LEFT IN THIS FILE**, and the object IS the carrier.
  //
  // **AND THE ARGUMENT THAT USED TO BE THE INTEGER IS NOT REPLACED BY A DIFFERENT ONE ON A DIFFERENT
  // CHANNEL:** the addon's per-verb entries read the store from position `0` of the call array, and position
  // `0` is this object. **NO ENTRY CARRIES A LEADING INSTANCE POSITION** (`export-set-and-dispatch.md §4`).
  const instance = {
    /// **`surface.md §2.4` item 9 (f)'s clause of 2026-10-18 — THE PRODUCT'S DECLARED MEMBER SET IS FIFTEEN
    /// OWN MEMBERS, `10 + 1 + 1 + 2 + 1 = 15` ✓: THE TEN METHODS, `register`, `constraints`, THE TWO REMOVAL MEMBERS AND `readTiered`.** **`settle` IS
    /// REMOVED WHOLE** (`REMOVED-WHOLE`, item 9's pointer of that date): the member set moved `13 → 12`, and
    /// **THE TWO REMAINING SINGLES ARE NAMED** because *"a lone `+1` would not compute"* — the first `1` is
    /// `register` and the second is `constraints`, the registered-constraint read. Each is reached through
    /// THIS factory's own product alone (`package.md §1.3` item 3): the module namespace carries ONE name,
    /// `storeCreate` (`docs/specs/storeroom-js/surface.md §2.9` item 1's `A127` clause; `11 → 1` ✓, and *"a deprecation window"* is declared
    /// away at that clause on `A128`'s fiat), so NO member below is a named export and the ten
    /// store-reaching names have no second spelling at any layer.
    /// **THE STATE STAYS PRIVATE** (`docs/specs/storeroom-js/surface.md §2.1` (e) item 1): `state` below is this factory's own closure and is
    /// keyed in `INSTANCES` — NO own member is store data, a record, a Map, a Set, a tier, an address, a
    /// handle or a commit, and the fifteen members above are the whole of what a caller sees. **⟶ CORRECTED 2026-11-06: this clause printed `twelve`, `10 + 1 + 1 = 12`, and was stale twice over at that print — the held-listener-identity unit's `12 → 14` move of 2026-10-19 added `removeListener` and `removeConstraint`, and `U-STOREROOM-TIER-READOUT`'s `readTiered` takes the set `14 → 15`; the operative figures are `index.d.ts`'s `StoreInstance` and `surface.md §2.4` item 9 (f), and NO CODE LINE MOVES WITH THIS CORRECTION.**
    /// **`on` AND `off` ARE MERGED AWAY AND ARE NOT MEMBERS** (`A127`): the listener registration route is
    /// `listen` + `register` and its withdrawal is `unlisten`, exactly as the seven store-reaching methods
    /// and `register` below spell them.
    // ⟶ MOVED 2026-10-18 (`RCA-8(g)`, gate-4 finding F-1): the `A127` region header stood here, above the free-function list `P-8` deleted, and its second half — the call-arity sentence that named the receiver's argument count `n`, and the arity-fold sentence that read the `n`-as-written folds against that count minus one — is falsified by that merge: no such `n` binding exists on this object and no function stands below. Bytes: archive/p8-merge/2026-10-18/post-gate4/region-header-live.md (pre-move copy: archive/p8-merge/2026-10-18/blocks/region-header.md). The `A127` rule it stated stands at this factory's own member doc above.
    /** `docs/specs/storeroom-js/surface.md §2.2`: `read` — a leaf's literal, a branch's assembled value, the empty address's whole register. */
    read(address, tier) {
      // A position the call supplied no value for is handed as the runtime's own `undefined` — NEVER as an
      // absent array slot — so the facade can tell an unsupplied position from a supplied `undefined` and the
      // core is never reached with a null pointer (`crossing.md §1.3`'s absent-versus-`undefined` rule).
      const args = arguments.length >= 1 ? [encodeAddress(address, undefined, 'first argument')] : [];
      // `PAR-JS-6`: a SUPPLIED `undefined` at this position is PRESENT and takes the row's own
      // `AddressMalformed`; the NO-ARGUMENT call is the one that folds to the ABSENT row.
      // **⟶ AND THE ARGUMENT LIST IS EXTENDED BY INDEX, NOT BY `Array.prototype.push`** (`contract.md §2.1`'s
      // clause of 2026-10-24 on `F7-1`, item `(1b)`, and the battery's row `(g)`): the as-built `args.push`
      // was a member of a MUTABLE PROTOTYPE read by every verb, and a caller's `push` answering `0` without
      // copying EMPTIED the carrier list before any verb was reached — so an admitted write answered
      // `AddressMalformed: 'tier' requires a tier argument`. **⟶ AND THE APPEND IS AN OWN-PROPERTY DEFINE AND
      // NOT AN INDEX WRITE, 2026-10-25:** `args[args.length] = …` performs `[[Set]]`, which WALKS THE CHAIN, so
      // a caller's getter-only accessor at `Array.prototype[0]` turned this lawful verb's first append into a raw
      // host `TypeError` (`F8-2`'s write vector). `appendOwn` (`src/entry/refusal.mjs`) defines the own property.
      appendOwn(args, encodeTier(tier, arguments.length >= 2, false, 'first argument'));
      // **⟶ AND THE ENTRY IS INVOKED BY `Reflect.apply`, NEVER BY AN ARGUMENT SPREAD** (`contract.md §2.1`'s
      // clause of 2026-10-24 on `F8-1` and `F8-2`, items `(1b)`, `(1c)` and `(1d)`'s boundary; the cells
      // `JC-TC-64`, `JC-TC-65` and `JC-TC-66`): `…args` reads the local list through
      // `Array.prototype[Symbol.iterator]` BEFORE any verb is reached, so a forged iterator handed `undefined`
      // at every position and an admitted `write` was refused `AddressMalformed` (*"'tier' requires a tier
      // argument"*) — the argument list was the caller's answer. **`Reflect.apply` reads the list BY INDEX**
      // (`CreateListFromArrayLike`: the array's own `length` and its own indices), which is item `(1c)(v)`'s own
      // form, and `Reflect` is a GLOBAL BINDING whose `apply` is its own DATA property — not a prototype member,
      // which is exactly where item `(1d)`'s boundary stops a sweep. No position, no arity fold and no
      // absent-versus-`undefined` answer moves: the entry receives the same list it always received.
      return decodeValue(carryRefusal(() => Reflect.apply(entryOf().read, this, args), args));
    },
    /** `docs/specs/storeroom-js/surface.md §2.2` / `docs/specs/storeroom-js/surface.md §2.9` item 2: `readLiteral` narrows the read to a leaf and answers `ReadTargetIsBranch`. */
    readLiteral(address, tier) {
      const args = arguments.length >= 1 ? [encodeAddress(address, undefined, 'first argument')] : [];
      appendOwn(args, encodeTier(tier, arguments.length >= 2, false, 'first argument'));
      // THE ENTRY IS INVOKED BY `Reflect.apply`, NOT BY A SPREAD — see `read`'s clause of 2026-10-24 above.
      return decodeValue(carryRefusal(() => Reflect.apply(entryOf().readLiteral, this, args), args));
    },
    /** **`D-121-ter` item 5: `readTiered` — `read`'s OWN ARITY AND DECLARED WALK AND REFUSAL SET, WITH THE ANSWER COMPILED** (`U-STOREROOM-TIER-READOUT`, 2026-11-06; `contract.md`'s `PIN-2`). A MEMBER and NEVER a module export: the namespace stays ONE name, `storeCreate` (`PIN-2` (iv)). Its three devices are `read`'s own — the address encoded at the first position, the tier appended by `appendOwn` on the caller's own `arguments.length`, and the entry invoked by `Reflect.apply` — and no byte of `read` or `readLiteral` moves. */
    readTiered(address, tier) {
      // The FIRST device is `read`'s, verb for verb: a position the call supplied no value for is handed as
      // the runtime's own `undefined` — NEVER an absent array slot — and a SUPPLIED `undefined` at the tier
      // position is PRESENT and takes the row's own `AddressMalformed` (`crossing.md §1.3`; `PAR-JS-6`).
      const args = arguments.length >= 1 ? [encodeAddress(address, undefined, 'first argument')] : [];
      // The SECOND device is `read`'s too: the append is an own-property define and not an index write, so a
      // caller's getter on `Array.prototype` cannot turn the append into a raw host `TypeError` (`appendOwn`;
      // `F8-2`'s write vector).
      appendOwn(args, encodeTier(tier, arguments.length >= 2, false, 'first argument'));
      // THE THIRD DEVICE: the entry is invoked by `Reflect.apply`, never by an argument spread, so a forged
      // iterator cannot hand the entry a different list (`F8-1`/`F8-2`; see `read`'s clause).
      return decodeValue(carryRefusal(() => Reflect.apply(entryOf().readTiered, this, args), args));
    },
    write(address, tier, value, commit) {
      // **⟶ THE RECEIVER IS CHECKED HERE, BEFORE EITHER ROUTE IS CHOSEN — `write` IS THE ONE MEMBER WITH TWO
      // OF THEM.** Its three-position call reaches the STORE through the KERNEL (`constraintWrite`) rather
      // than through its own entry, so **a receiver check taken only at the entry would leave the kernel route
      // open to a DETACHED call — and a detached `write` that ANSWERS is exactly `receiver-and-refusal.md §7`'s
      // named regression read backwards** (*"`const { read } = layout; read(…)` IS LEGAL TODAY AND THROWS
      // AFTER THIS CHANGE"*), and `P-SAS-4`'s failure list names *"a success"* as its third term. **THE CHECK
      // IS `§3`'s ONE ARM AND ASKS ONLY WHETHER THE CALL SUPPLIED THE STORE OBJECT AS ITS RECEIVER**: the
      // kernel route is the package's own and still needs the same object, so the route is chosen only after
      // the receiver is known to be one. **NO TOKEN IS MINTED AND NO SECOND FORM IS BUILT** — the entry's own
      // refusal is what answers, reached by handing the receiver on.
      if (!isStoreReceiver(this)) return decodeValue(carryRefusal(() => entryOf().write.call(this), []));
      // **⟶ `§4.1`: `write` OPENS ONE — UNLESS THE CALL NAMES A COMMIT AT THIS METHOD'S FOURTH POSITION, WHICH
      // IS THE DISCRIMINATOR `D-46` SETS: A CALL THAT SUPPLIES IT JOINS THE COMMIT IT NAMES, AND A CALL THAT
      // SUPPLIES NONE OPENS A NEW ONE** (`strata/decisions.md` · `D-46`). **THE POSITION IS READ HERE AND
      // NOWHERE ELSE**, because this member is the one place a call's own entry names a commit: the kernel's
      // store leg is a FOUR-position call (`store.write(address, tier, value, record)`, `kernel-commit.mjs`) and
      // therefore JOINS the commit the caller's three-position write opened, while a caller's plain write, a
      // listener body's write and a constraint body's write all supply three positions and OPEN — the listener's
      // being `D-43` item `1`'s *"its own commit"*, reached by declaration rather than by an authorship the
      // package used to infer. **A SUPPLIED POSITION NAMES A COMMIT WHETHER OR NOT IT IS IN THE POSITION'S CLASS
      // DOMAIN**: the class test below refuses an outside value before any store act, and a refused write
      // releases the bracket in the `finally` below like every other arm.
      // **THE DECREMENT IS ON THE FINAL RETURN TO THE CLIENT** (`closeCommit`), taken in a `finally` so the
      // bracket is released on every arm — a count left standing after a return is on `§5`'s failure list.
      const opened = openCommit(instance, arguments.length >= 4 ? commit : undefined);
      try {
      // **⟶ `docs/specs/storeroom-js/surface.md §2.12` ITEM 1, STAGE 1, AMENDED 2026-10-18 — THE ENTRY→KERNEL EDGE IS UNCONDITIONAL: EVERY
      // FOUR-POSITION WRITE ENTERS THE KERNEL'S `K-2`, AND THE `carriesConstraintAt` GATE THIS VERB ONCE TOOK
      // BEFORE THE CALL IS REMOVED.** The architect's ruling, verbatim: *"Always route to the kernel, because the
      // JS code does not decide whether constraints trigger."* — and its sibling, *"The kernel is always
      // supposed to be in the middle. Any occasion where the write path is not governed by the kernel is a
      // hallucination."* **SO THE JS DECIDES NOTHING ABOUT WHETHER A CONSTRAINT TRIGGERS**: the STORE'S OWN
      // `triggered` SET and the KERNEL'S OWN PAIR-KEYED REGISTRY are the trigger authority (`docs/specs/storeroom-js/surface.md §2.12` item 1's
      // amended clause (iii)), and `state.constraints` is a READ MODEL for `a.constraints()` and for nothing on
      // this path. **AN INSTANCE THAT CARRIES NO PAIR AT THIS ADDRESS STILL ENTERS THE KERNEL**: the pass over an
      // address with no registered pair evaluates NOTHING and PASSES, and the write proceeds to the terminal arm's
      // delivery exactly as `docs/specs/storeroom-js/surface.md §2.7` items 6–7 declare (amended clause (ii)).
      //
      // **AND THE FIVE-POSITION CALL IS THE KERNEL'S OWN STORE LEG AND NEVER ENTERS `K-2`** — item 1's stage `4`
      // no-recursion clause, which this edit leaves UNMOVED: *"a five-position call can never start a second pass
      // — and the call that carries an ADOPTED identity is item 3's own, so there is no recursion and need not be
      // one"*. **THAT EXCLUSION IS THE CLAUSE'S AND NOT THIS TEST'S**: the gate removed above was an
      // ADDRESS-CARRYING test, and the position test below is the one stage `4` declares. `K-2` calls this very
      // `write` with FOUR positions (`src/constraint-kernel.mjs`'s `store.write(address, tier, value, record)` is
      // the method's own four, the `instance` receiver not being a position of it), so the kernel's leg reaches
      // `constraintWrite` NOT AT ALL: it reaches the store verb through the `n <= 3` arm below, and the recursion
      // stage `4` forbids is unreachable BY POSITION and not by a registry's contents.
      //
      // **⟶ AND THE FIFTH POSITION'S CLASS TEST IS TAKEN HERE, BEFORE THE ROUTE IS CHOSEN, BECAUSE IT IS THE
      // POSITION'S AND NOT THE ROUTE'S** (`docs/specs/storeroom-js/surface.md §2.4` item 9 (g) item 1; `§2.20`'s answer cell): **a SUPPLIED COMMIT
      // THAT IS NOT A RECORD POSITION IS REFUSED ON BOTH PATHS THE SAME WAY** — the routing amendment removed an
      // ADDRESS-CARRYING gate and touches no class test, and a drive that supplied an invalid commit to a
      // no-pair instance asserted the refusal before this date and asserts it after (`a127`'s two
      // fifth-position cells). **THE REFUSAL LEAVES NO LANDING AND NO ADOPTION TO RELEASE**: nothing is opened
      // and nothing is put in flight, which is the whole of what the machinery's release used to secure.
      if (arguments.length >= 4) {
        const refusal = commitPositionRefusal(commit);
        if (refusal !== null) throw refusal;
      }
      // **⟶ AND THE BOUNDARY'S OWN WALK IS TAKEN BEFORE THE ROUTE IS CHOSEN, WHICH IS THE ONE THING THE ROUTING
      // AMENDMENT MOVES OUT OF THE ORDER IT STOOD IN** (`§2.5` item 5 (a)–(c); `docs/specs/storeroom-js/surface.md §2.2` clause 3). **THE ENTRY'S OWN
      // POSITIONS ARE ENCODED HERE, ONCE, FOR BOTH PATHS**: the four-position call enters the kernel with values
      // THIS BOUNDARY HAS ALREADY ADMITTED, so an outside address still answers the store's `AddressMalformed`
      // with the FAILING TARGET and the ARGUMENT POSITION in it (`§2.5` item 5 (a)–(b); `convenience.test.mjs`'s
      // `AddressArg` rows drive exactly this), **and a route to the kernel can never be a route AROUND the
      // boundary's own class tests.** **NOTHING IS DECIDED TWICE: the encoders are total over the positions and
      // their answers are the store's own, so the kernel receives the same values the bare path always built.**
      // ⟶ `subject` is `contract.md §2.1`'s clause of 2026-10-24, item `(2)`'s slot: `null` means "render the
      // failing target" and any string means "the arm declared its own PART ONE subject" (`DEF-2026-10-24-D`).
      const fault = { found: null, value: undefined, path: [], subject: null, nodes: 0 };
      const args = arguments.length >= 1 ? [encodeAddress(address, undefined, 'first argument')] : [];
      // `PAR-JS-7`: `write`'s tier is REQUIRED — an ABSENT position and a SUPPLIED `undefined` both answer
      // `AddressMalformed`, and neither folds.
      appendOwn(args, encodeTier(tier, arguments.length >= 2, false, 'first argument'));
      // THE WALK'S OWN FAULT RECORD — see `refusedValue`: the walk CLASSIFIES and RECORDS, and the record is
      // read at the one site where the store answered `ValueNotAdmitted` for a value the walk refused.
      // **⟶ AND THIS EXTENSION IS THE SAME INDEX WRITE** (`F7-1`, item `(1b)`): a no-op `push` dropped the
      // VALUE position too, so the admitted drive lost its crossed member and not merely its tier.
      appendOwn(args, encodeValue(value, [], 0, [], fault));
      // **THE VALUE REFUSAL IS ANSWERED BEFORE ANY VERB** (`parameter-semantics.md §3`): the carrier positions
      // above have already answered in their own order, so this keeps `write(undefined, 'mem', null)` on the
      // carrier row and never lets a refused tree reach the store.
      if (fault.found !== null) valueReject(fault);
      if (arguments.length <= 3) {
        return constraintWrite(state, instance, address, tier, value);
      }
      let answer;
      try {
        // **`write`'S OWN ENTRY, CALLED DIRECTLY BY ITS OWN NAME** (`js-unwrap.md §5`) — the `writeCall`
        // wrapper that stood here is deleted (`§1`), **and its `ValueNotAdmitted` re-render moves into this
        // member's own body** (`§3`), which is where `P-SAS-8` drives it. **THE FIVE POSITIONS ARE THE VERB'S
        // OWN AND THE FIRST ARGUMENT IS THE STORE OBJECT THE PACKAGE RETURNED** (`receiver-and-refusal.md
        // §1`): no instance position stands among them (`export-set-and-dispatch.md §4`).
        // **THE ENTRY'S OWN POSITIONS ARE THE ENCODED ARRAY BUILT ABOVE, APPLIED BY INDEX** — the SAME values
        // both routes carry, so the entry receives exactly what the kernel leg receives and **nothing is
        // decided twice** (`§2.5` item 5 (a)-(c)). **A POSITION THE CALL DID NOT SUPPLY IS HANDED AS THE
        // RUNTIME'S OWN `undefined`**, which is this boundary's declared protocol for a short call. **AND THE
        // LIST IS APPLIED AND NOT SPREAD** (`Reflect.apply` — see the `read` member's clause of 2026-10-24):
        // a spread consumes the encoded array through `Array.prototype[Symbol.iterator]` BEFORE the store is
        // ever reached, so a forged iterator dropped the tier and refused an admitted write.
        answer = Reflect.apply(entryOf().write, this, args);
      } catch (refusal) {
        // **⟶ AND THE RELEASE AN ABANDONED ADOPTION ONCE NEEDED IS GONE WITH THE MACHINERY, 2026-10-18.** The
        // catch this replaces released *"the adoption it was taken for"* — an identity `settle` had put in
        // flight and this write then failed to claim. **WITH `settle` REMOVED THERE IS NO ADOPTION TO RELEASE**
        // (`docs/specs/storeroom-js/surface.md §2.4` item 9's adoption-machinery clause; the three architect's rulings of that date), so the store's
        // own refusal crosses back UNCHANGED AND UNCONVERTED and this frame adds nothing to it.
        // **AND THE ONE DECLARED EXCEPTION IS TAKEN HERE** — the `writeCall` arm, moved not dropped.
        // **⟶ AND THE COMMIT'S OWN LOG TRAVELS WITH IT — `D-53`, 2026-10-28.** The record at the method's FOURTH
        // position is the commit's record when the kernel's own store leg made this call, and the kernel defines
        // the commit's list on it under a symbol key; **so a store verb refusing this write tells the caller what
        // the commit's log already carries** instead of the declared `[]`. A caller's own five-position write (or
        // any record this package did not build) carries no such key and answers `undefined`, which is `fail`'s
        // declared `[]` arm — unchanged on every one of those paths.
        // **AND THE WRITE'S OWN ADDRESS IS THE FOURTH MEMBER'S SUBJECT — `D-77`.** A store verb refusing this
        // write is the act at the address the caller spelled, carried in the caller's own domain.
        writeRefusal(refusal, fault, arguments.length >= 4 ? commit : undefined, address);
        throw refusal;
      }
      const watched = [];
      // **⟶ AND THE WATCH SET IS DECODED BY INDEX, NOT BY `.map`** (`contract.md §1`'s clause of 2026-10-24 on
      // `F-RA-3`, item `(3)`; and `§2.5` item 5 (e), a rejection is never a raw host error): a caller-side
      // `delete Array.prototype.map` reached this read through the reply array's own chain and threw a raw
      // `TypeError` out of a write the walk had ADMITTED.
      // **⟶ AND THE APPEND IS AN INDEX WRITE, NOT `Array.prototype.push`** (`contract.md §2.1`'s clause of
      // 2026-10-24 on `F8-1`, items `(1c)(i)` and `(2b)`'s row `57`; arm `(xviii)`, cell `JC-TC-64`): the loop
      // enclosing it was already the lawful form and the append was not, so a no-op `push` silently emptied
      // the record's watch set while the write itself stayed admitted and durable.
      for (let i = 0; i < answer.watched.length; i += 1) {
        appendOwn(watched, decodeSegments(answer.watched[i]));
      }
      const record = {
        op: decodeJournalOp(answer.op),
        watched,
        triggered: crossTriggered(state, answer.triggered),
      };
      // **AND THE RECORD IS LEFT IN THE SLOT THE KERNEL'S STORE LEG READS** (`state.leg`; `docs/specs/storeroom-js/surface.md §2.12` item 1's
      // stage 2): a kernel-driven write takes the record THIS VERY WRITE returned and not a copy of it, and the
      // slot is read before the pass that may write again, so a repair's own write can never be mistaken for it.
      state.leg = record;
      // **⟶ AND THE SAME RECORD'S RETURNED ELEMENTS ARE HANDED TO THE INVOCATION'S OWN LEG LIST — `D-104`,
      // 2026-11-01** (`docs/L1/repair-listener-delivery.md` §3.2, §8's `js-surface` row;
      // `strata/decisions.md` · `D-104` item `3`'s mechanism `(a)`). **THE LEG SLOT IS UNTOUCHED**: its four
      // readers — `delivery.mjs`'s `answer`, the save's gate and the triggering address, and `constraints.mjs`'s
      // `answer` — take no byte, and this line adds no fifth. **AND THE HAND-OVER IS TAKEN AT THIS SEAT ONLY,
      // INSIDE THE `n >= 4` ARM AND NEVER AT THE `n <= 3` ROUTE**: the kernel's store leg is this arm, so a
      // repair's write and a CONSTRAINT body's write are told apart by the KERNEL and not here (§3.1 fact 3) —
      // each appends to the leg list of the invocation it was made inside, and the kernel's repair arm is what
      // reads the latter and not the former. **WITH NO INVOCATION BRACKET STANDING THE APPEND GOES NOWHERE**
      // (`state.mjs`'s `appendRepairLeg`), which is a caller's own write and a direct `K-2` drive's store leg.
      appendRepairLeg(record);
      // **THE INVOCATION WINDOW** (`docs/specs/storeroom-js/surface.md §2.7` item 2, `DD-22`): the record above is COMPLETE before the window
      // opens, the invocation is SYNCHRONOUS, it happens AFTER the addon's call returned, and **its ONE
      // argument is the TRIGGERING ADDRESS** (`PAR-JS-12`).
      //
      // **⟶ AND THE DELIVERY DOES NOT HAPPEN IN THIS FRAME FOR A KERNEL-DRIVEN WRITE, 2026-10-18 — IT HAPPENS AT
      // THE KERNEL'S TERMINAL ARM, WHICH IS `docs/specs/storeroom-js/surface.md §2.7` ITEM `7`'s ONE HOME** (`§2.4` item 9's adoption-machinery
      // clause; `docs/specs/storeroom-js/surface.md §2.7`'s clause of that date, item `3`: *"so the entry stops DECIDING whether to honour a
      // delivery and SIMPLY PERFORMS THE ONE THE KERNEL TRIGGERS"*).
      //
      // **THE RULE IS THE WINDOW'S AND NOT A FLAG'S:** every write this file performs is now KERNEL-DRIVEN
      // (`docs/specs/storeroom-js/surface.md §2.12` item 1's amended stage `1`), and the kernel reaches this verb as ITS OWN STORE LEG — the
      // `n >= 4` arm above, whose `commit` is the kernel's own record. **SO THIS FRAME IS THE LEG AND ITS DELIVERY
      // IS WITHHELD BY THE DECLARED INSTANT AND NOT BY A WITHHOLD SET**: `docs/specs/storeroom-js/surface.md §2.7` item 7 declares that for a record
      // carrying a kernel evaluation set the package's delivery *"does NOT occur inside the store verb's window:
      // it follows the pass"*. **THE LEG THEREFORE INVOKES NOTHING, AND `terminalArm` PERFORMS THE ONE DELIVERY
      // THE KERNEL TRIGGERS** — `record.pending`'s residue plus the checked-off identities — where the pass has
      // completed and the discard and the check-off have already decided what the set holds.
      //
      // **⟶ RE-DERIVED 2026-11-01 — `D-104`: THAT RESIDUE GAINS A THIRD SOURCE, AND THIS SENTENCE ABOVE STANDS
      // BYTE-FOR-BYTE AND IS READ THROUGH THIS CLAUSE** (`docs/L1/repair-listener-delivery.md` §4, §8's
      // `js-surface` row; `strata/decisions.md` · `D-104` item `2`). The sentence above names the residue and the
      // checked-off identities; **from this date a handle the commit's own write never returned may also stand in
      // `record.pending`** — one that a REPAIR's write returned — because the kernel's repair arm MERGES a
      // repair's write's triggered listeners into that member at its own seat, after the credit and before the
      // re-run (`kernel-attempt.mjs`), de-duplicated by `handle` and never a pair's. **`triggered` IS UNMOVED**
      // (it stays the store's own returned set for THIS write, VERBATIM) and **this frame moves no byte**: the one
      // delivery, its one recipient snapshot and its one address are what they were.
      //
      // **AND A WRITE WHOSE `commit` THE KERNEL DID NOT SUPPLY IS STILL DELIVERED HERE, AT ITS OWN POST-VERB
      // INSTANT** (`docs/specs/storeroom-js/surface.md §2.7` item 2): that is the `n <= 3` caller path never reaching this frame at all, so THIS
      // frame is reached only as the kernel's leg and its silence is total. **THE ONE INVOCATION PER DISTINCT
      // IDENTITY RULE `deliver` enforces is thus never asked to dedupe two windows, because only one window
      // exists** (`docs/specs/storeroom-js/surface.md §2.4` rule 3; `deliver` below).
      return record;
      } finally {
        closeCommit(instance, opened);
      }
    },
    /// `PAR-JS-16`: `{address, tiers, triggered}` — `address` VERBATIM, `tiers` in the store's canonical order,
    /// and the in-domain no-op arm a SUCCESS returning `tiers: []`. **Its declared NAME is `delete`, and it is
    /// published under that name ALONE** (`package.md §1.3` item 3): `deleteOp` is a reserved-word workaround
    /// for the declaration and never a member of the package's namespace.
    ///
    /// **⟶ AND IT CARRIES THE DELETE'S OWN `op` FROM 2026-10-27** (`D-43` item 3; `index.d.ts`
    /// `DeleteRecord.op`): the member `write`'s record carries, at the same name, so `rollback(record.op.opId)`
    /// reverses the delete. `null` is the `D-3` arm that removed nothing — it appended no entry, so it names
    /// no op — and it crosses unchanged rather than folding to `undefined` (`crossing.md §1.3`).
    ///
    /// **⟶ AND IT CARRIES THE DISCARD'S WITNESS FROM 2026-10-28 — `D-49`, `strata/decisions.md`, THE ARCHITECT,
    /// VERBATIM: *"Make discard observable"*** (`index.d.ts` `DeleteRecord.discarded`; the use case's own
    /// foundation is the prefix rule the delivery already obeys: **a listener at `window.tabs` FIRES for a
    /// delete at `window.tabs.landingPage`, and the check it runs there is exactly the kind of act the
    /// `delete`-delivery window throws away**).
    ///
    /// **⟶ AND IT RUNS A PASS FROM 2026-10-29 — `D-55` ITEM 3, `DEF-X`. THE RULING, THE ARCHITECT, VERBATIM:
    /// *"A delete is an editing verb and must pass constraints. This includes all of the relevant commit and
    /// message logic."*** **THE BYTES THIS PARAGRAPH REPLACES READ *"`delete` IS THE ONE ACT WHOSE DELIVERY RUNS
    /// NO PASS"*, AND THEY WERE TRUE OF `1.3.0` AND FALSE OF THIS TREE**: a delete opens its own commit, and
    /// **⟶ AND THE SET IT ASKS IS NOW THREE-PART, `D-66` (2026-10-28): every ANCESTOR of the delete's address (`D-56`), the
    /// address itself, and EVERY DESCENDANT THE DELETE TOUCHED — for a delete, the whole subtree, because removing it
    /// changes what a read there returns (absent where it stood). A pair at an address the act did NOT touch is still
    /// not asked, which is the criterion: TOUCHED, not descendant.** **the delete-shaped attempt
    /// `constraints.mjs`'s `constraintDelete` builds asks every pair standing at the
    /// delete's own address **⟶ AND AT EVERY ANCESTOR OF IT, `D-56` (2026-10-28): THE PAIR'S ADDRESS BEING A PREFIX OF
    /// THE ACT'S IS THE MEMBERSHIP TEST NOW, because the value read at a prefix CONTAINS its subtree and a change at a
    /// descendant changes what that read returns** — against THE STATE THE DELETE LEFT**, appends the attempt's terminal entry to the
    /// commit's one list, and — where a pair refuses — undoes the delete before it refuses (`D-55` item 5's safe
    /// state). **NO PROBE WRITE IS LANDED TO HAVE SOMETHING TO JUDGE**: the thing judged is the delete's own
    /// journal op, whose after-state is absence.
    ///
    /// **AND THE DELIVERY MOVED WITH IT — IT NOW SITS AFTER THE PASS.** At `1.3.0` the `deliver` call stood
    /// immediately after the addon's return, so a listener fired by a delete saw a state no constraint had
    /// approved and that a refusal was about to undo. **A LISTENER FIRED BY A DELETE NOW SEES A JUDGED STATE**,
    /// and a refused delete delivers nothing at all. **THE POSITION IS THE WRITE'S OWN** (`surface.md §2.7` item
    /// 6: *"the surface runs the write's TRIGGERED CONSTRAINTS FIRST, and THE OTHER LISTENERS ARE REACHED ONLY
    /// ONCE EVERY CONSTRAINT HAS PASSED"*), and the delivery still stands inside this act's commit window, so a
    /// listener body's own verbs open their own commits (`D-46`).
    ///
    /// **WHAT THE WITNESS STILL SPEAKS FOR, SAID NARROWLY.** The request a LISTENER BODY raises inside the
    /// delivery — a `rollback`, stamped with this commit's identity by `reversalWatch` — is raised AFTER the
    /// pass, so nothing in this act judges it: it is read at the end of the delivery and reported **BESIDE** the
    /// record's four members, by the one rule `D-49` sets (`D-43` item 2's second window is a registration, whose
    /// answer is an opaque identity and carries nothing). **A request a PAIR BODY raises INSIDE the pass is no
    /// longer discarded**: it is consumed by the pass's own restart drain and judged at the state the delete
    /// left (`D-42`; `D-54` (b)) — the third host `D-54` measured and named undeclared.
    ///
    /// **THE MEMBER IS A NON-ENUMERABLE OWN `data` PROPERTY, AND THE CHOICE IS DECLARED.** It is **visible to the
    /// caller by its name** (`record.discarded`) and declared in `index.d.ts`, while the record's **enumerable
    /// member set stays the four its declaration and its cells assert** — `Object.keys`, every deep-equality over
    /// a receipt and every census of a record's members read exactly what they read before. **A witness added by
    /// moving the record's own declared ENUMERABLE shape would make the cells that assert that set's readings
    /// false to buy nothing a caller needs**; a `Symbol.for` key would be the family's other device (`A117` (D6))
    /// but is not declarable as a member of `DeleteRecord`, and `D-49` asks for the member to be declared.
    ///
    /// **THE VALUE IS `[]` WHERE NOTHING WAS DISCARDED AND ONE `{ opId, addresses }` ENTRY WHERE A REQUEST WAS**
    /// — the id the reversal named (the store's own echo) and **the addresses the refused act MOVED**, measured
    /// at the reversal's own instant (`constraints.mjs`'s `movedStanding`), not the whole watched registry:
    /// **a witness names what moved, because what did not move was not the act's** (`DEF-AM`, 2026-10-28).
    /// **THE WITNESS RUNS NO PASS OF ITS OWN, INVOKES NO BODY AND TAKES NO JUDGEMENT**: the request is consumed
    /// (reported) and its effect still stands.
    delete(address, tier) {
      // **⟶ `§4.1`: `delete` OPENS ONE.**
      const opened = openCommit(instance);
      // **THE WINDOW THIS ACT OWNS, TAKEN AT ITS OPENING** — the identity `reversalWatch` stamps a request with,
      // so that what the witness reads is the request THIS delivery raised and never another window's.
      const window = currentWindow(instance);
      try {
        const args = arguments.length >= 1 ? [encodeAddress(address, undefined, 'first argument')] : [];
        // `delete`'s tier is read as a VALUE and not by an arity fold: an ABSENT position is the whole-target
        // removal, and a supplied `undefined` answers row 4's `AddressMalformed` (`crossing.md §1.3`).
        appendOwn(args, encodeTier(tier, arguments.length >= 2, false, 'first argument'));
        // **THE STORE'S OWN LEG, THE DELETE-SHAPED ATTEMPT AND THE PASS, IN ONE CALL** (`constraints.mjs`'s
        // `constraintDelete`): the attempt is opened with this commit's list in hand and the address held, the
        // thunk below is INVOKED AS ITS STORE LEG — the addon's own `delete`, crossed exactly as it always was —
        // and the pass that follows asks every pair standing at THE DELETE'S OWN ADDRESS against the state the
        // delete left. **NO PROBE WRITE PRECEDES THE JUDGEMENT** (`K-2`'s store leg is a `write` and this act's
        // is not). **A REFUSAL LEAVES BY THROW, FROM INSIDE THAT CALL**, with the store already back at the
        // state this commit opened at (`D-55` item 5) — so nothing below is reached and nothing is delivered.
        let answer;
        // **⟶ THE ADOPTION, 2026-10-29 — `K-2`'S OWN SEMANTICS REACHED BY THE DELETE'S OWN ROUTE.** A write's
        // record reaches the entry at `write`'s FOURTH POSITION and that member stands it in `state.leg`, the
        // slot the TERMINAL ARM reads for the triggering address and for the `file`-tier save's own op. **A
        // delete's arity is the declared `delete(address, tier)`, so it has no such position** — the adoption is
        // therefore taken HERE, at the instant the store's own verb returned and BEFORE the pass, which is the
        // same instant and the same slot: the delete's own returned receipt stands where a write's record
        // stands, so the terminal arm saves the DELETE's op and delivers at the DELETE's address.
        // **AND THE ENTRY'S OWN LEG IS PUT BACK, BESIDE `closeCommit` AND IN THE SAME `finally`**: a leg left
        // standing would be read by an ENCLOSING write's terminal arm (`state.leg` is one slot and a nested act
        // is reached from a body — `D-53`), and the delete's record must not become the enclosing commit's.
        const standing = state.leg;
        const standingDelivery = state.legDelivery;
        // THE LEG'S DELIVERY IS THIS MEMBER'S FOR THE DURATION (`D-49`'s window, unmoved): the arm saves the
        // delete's op and delivers nothing, so the residue reaches each listener ONCE — from `deliver` below.
        state.legDelivery = 'member';
        try {
          const receipt = constraintDelete(instance, address, arguments.length >= 2 ? tier : undefined, () => {
            // THE ENTRY IS INVOKED BY `Reflect.apply`, NOT BY A SPREAD — see `read`'s clause of 2026-10-24 above.
            answer = carryRefusal(() => Reflect.apply(entryOf().delete, this, args), args);
            const crossed = {
              address: decodeSegments(answer.address),
              tiers: answer.tiers,
              triggered: crossTriggered(state, answer.triggered),
              op: answer.op === null ? null : decodeJournalOp(answer.op),
            };
            // THE ADOPTION ITSELF — one assignment, at the verb's own return.
            state.leg = crossed;
            return crossed;
          });
          // **⟶ AND THE DELIVERY NOW READS THE RECORD'S `pending` RESIDUE, 2026-10-29 — THE FOURTH MEMBER'S
          // OWN ACT, `K-2`'s SEMANTICS REACHED BY THE DELETE'S OWN INSTANT.** The delivery's position is
          // UNMOVED (`D-55` item `3` put it after the pass, and `D-49` declares this delivery the window whose
          // check never ran — a request raised here is the witness's, not the drain's, and this build changes
          // neither). **WHAT MOVES IS WHAT IT DELIVERS**: before the record existed this call handed the
          // store's WHOLE returned set, and it now hands `record.pending` — that set MINUS the handles this
          // delete's own pass checked off as it passed (`releasePending`), which is the write's own delivered
          // set (`surface.md §2.7` item 7 (a)). **A `D-3` DELETE HAS NO RECORD**, so it falls back to the
          // receipt's own `triggered` — the arm's set, empty by the store's own declaration.
          const owed = receipt.commit === null || receipt.commit === undefined
            ? receipt.triggered
            : receipt.commit.pending;
          // **THE RULE IS THE WRITE'S OWN** (`surface.md §2.7` item 6): constraints first, then the other
          // listeners. `A43`: a delete FIRES its own triggered set, on the same window as a write.
          //
          // **⟶ AND THE DELETE'S ANSWER IS WITHHELD TOO — THE FOURTH POSITION, 2026-11-17** (`contract.md §3`'s
          // `delete` row: *"`:887` gains the fourth position (`true`); `:912` becomes the branch on the settle"*;
          // `PIN-2`: *"`settlement` is passed at `delivery.mjs:987` and `index.mjs:887` and nowhere else"*).
          // **THE SETTLE IS A LOCAL OF THIS MEMBER AND NOT `state.legSettle`, ON PURPOSE**: that slot has one writer
          // and one reader-and-clearer and both are the WRITE's (`PIN-8`) — a delete's own delivery is not a
          // `constraintWrite` frame and must not borrow its carrier. **THE CALL'S THREE POSITIONS DO NOT MOVE**:
          // the same set and the same triggering address, with the settle named beside them.
          const settle = deliver(state, owed, answer.triggeringAddress, true);
          // **⟶ `D-49`: THE WITNESS, READ AFTER THE DELIVERY AND REPORTED BESIDE THE RECORD** — the delivery is
          // the act's remaining body-invoking instant, so a request standing after it is one this window raised
          // from a LISTENER BODY. **A REQUEST A PAIR BODY RAISES INSIDE THE PASS IS NOT THIS WITNESS'S**: it is
          // consumed and judged by the pass's own restart drain (`D-42`; `D-54` (b)), and by the time this line
          // runs it has either passed or refused the delete outright.
          // **ONLY A DELETE THAT OPENED ITS OWN WINDOW REPORTS**: a call that joined an enclosing commit has no
          // window of its own to witness, and any request under that identity belongs to the act that opened it
          // (`witnessDiscardedReversal` clears a request of the window handed in and of no other). **A JOINED
          // DELETE THEREFORE ANSWERS `[]` AND MEANS IT ABOUT ITS OWN WINDOW — THE RAISES ITS DELIVERY MADE ARE IN
          // THE ENCLOSING WINDOW, AND THE ACT THAT OWNS THAT WINDOW IS THE ONE THAT REPORTS THEM** (`D-42` item
          // `3`; measured by `DW-09.2`).
          //
          // **⟶ AND THE LIST IS EVERY RAISE, AT ANY COUNT — `D-75`, 2026-10-29.** The bytes here read
          // `discarded === null ? [] : [discarded]`, which is the ONE-SLOT shape `D-49` declared and `D-75`
          // measures the cost of: two raises in one delivery answered `[]`. **`witnessDiscardedReversal` now
          // answers a LIST** — one entry per raise the delivery discarded, in raise order, each `{opId,
          // addresses}` — so this member IS that list and the length is the count.
          const discarded = opened === true ? witnessDiscardedReversal(instance, window) : [];
          Object.defineProperty(receipt, 'discarded', {
            value: discarded,
            enumerable: false,
            writable: false,
            configurable: true,
          });
          // **⟶ AND THE RECEIPT'S `bodyFailures` IS INSTALLED AT THE BUILD, BESIDE `discarded` — `PIN-10`, 2026-11-17.**
          // **THE ACCESSOR IS PRESENT ON EVERY ARM AND THE DATUM ONLY WHERE A BODY REJECTED**: this line defines the
          // non-enumerable, `configurable` own GETTER over `receipt[BODY_FAILURES]` (answering the frozen `{}` while
          // that key is absent), and `settledAnswer` — entered below — is its one writer (`contract.md §3`: *"the
          // **accessor's installation on every arm**, at the build; the **datum's installation by `settledAnswer`
          // only**"*). **`Object.keys` IS UNMOVED AND `Object.getOwnPropertyNames` GAINS ONE NAME**; `discarded`,
          // `commit` and `log` beside it take no byte.
          defineBodyFailures(receipt);
          // **⟶ AND THE FOURTH ACCESSOR IS INSTALLED BESIDE IT, AT THE SAME BUILD, 2026-11-17** (`D-149` item 2:
          // *"a `write`'s — and, on the same reasoning, a `delete`'s — answer gains a datum keyed by handle"*;
          // `D-150` items 1–2). **Present on every arm**; a delete whose delivered set returned nothing answers the
          // shared frozen `{}`. `Object.keys` unmoved; `Object.getOwnPropertyNames` gains one name.
          defineReturnedValues(receipt);
          // **⟶ AND THE ANSWER IS THE SETTLE'S OR THE RECEIPT'S — 2026-11-17.** **`PIN-6`'s CONTROL IS THE FIRST
          // ARM**: an all-synchronous delivered set answers the receipt it answered before, with no promise anywhere.
          // **AND `PIN-11`'S NO-RECEIPT INSTANTS ARE NOT THIS ONE**: a delete answers a receipt, so its set is
          // withheld (`contract.md §4`, `PIN-2`'s own scope sentence).
          // **THE `finally` BELOW STILL RUNS FIRST, AND THAT ORDERING IS THE UNIT'S WHOLE SAFETY ARGUMENT — IT IS
          // NOT MOVED.** `state.leg` and `state.legDelivery` are restored **BEFORE** the wait resumes
          // (`design.md §4`, slot `state.legDelivery`: *"the design's rule puts **the wait outside that `finally`**,
          // so the `'arm'`/`'member'` window covers only the synchronous act"*), so a body suspended inside this
          // delete cannot make an interleaved write's terminal arm skip its delivery (`S-SLOTS-2`).
          // **⟶ AND THE ALL-SYNCHRONOUS DELETE INSTALLS ITS VALUES WITHOUT A PROMISE FROM 2026-11-30 — `D-208` /
          // `AN-1`.** The same three-way branch the write's tail takes: no settle keeps the receipt, a synchronous
          // settle installs the value map synchronously, and the awaited settle keeps `settledAnswer`.
          return settle === null
            ? receipt
            : (isSynchronousSettle(settle) ? settledAnswerSync(settle, receipt) : settledAnswer(settle, receipt));
        } finally {
          state.leg = standing;
          state.legDelivery = standingDelivery;
        }
      } finally {
        closeCommit(instance, opened);
      }
    },
    /// `PAR-JS-9`: `{opId, undoneOps, restoredTo}` — the constraint pattern's reverse step (`docs/specs/storeroom-js/contract.md §2.6`).
    ///
    /// **⟶ AND THE REVERSAL IS JUDGED FROM 2026-10-26 — `DEF-W` OF `strata/decisions.md` · `D-38`, THE
    /// ARCHITECT, VERBATIM: *"Assert the constraints on rollback"*** (`docs/specs/storeroom-js/contract.md §2.6`'s
    /// clause of this date is the declaration; `surface.md §2.12`'s clause (D) and `package-use.md §5.4` name
    /// the same member). **THE TWO CALLS BELOW ARE THE WHOLE OF IT AND NEITHER IS A WALK:**
    ///   * **`reversalWatch` TAKES THE PRE-REVERSAL STANDING** of every enabled pair's every address BEFORE
    ///     the addon's entry is reached, and it answers `[]` where the entry carries no pair — so a store that
    ///     registered no constraint reaches no read at all and this member is byte-for-byte what it was;
    ///   * **`judgeReversal` ASKS THE STATE THE REVERSAL LEFT** (`D-38`: the TERMINAL state, never a per-step
    ///     check — an unwinding composition passes through intermediate states no constraint would approve)
    ///     and throws the surface's one plain form, `{status: 'ConstraintPassRefused', message, log}` at the
    ///     set's rank `20`, where a pair the reversal TOUCHED refuses that state.
    /// **A LAWFUL REVERSAL IS UNCHANGED — same record, same three members, no throw** — **and `D-40`'s floor
    /// law is not re-walked: this member still performs the store's own calls, and the judgement is a judgement
    /// of the state those calls left and not a sequence of per-op approvals.** **THE SHAPE IS `(a)` AND IT WAS
    /// MEASURED: the refusal comes AFTER the reversal**, because `(b)` — computing the terminal state without
    /// applying it — is not computable from the thirteen names the artefact publishes (there is no journal read
    /// and no candidate-set query among them) and a JS guess at the store's temporally floored, all-or-nothing
    /// rollback scope (`src/store.rs:2374–2430`) is the one thing this pass refused to write. **⟶ AND ITS SECOND
    /// HALF — *"the reversal's effect STANDS"* — IS SUPERSEDED 2026-10-26 (`DEF-W`'s `(a)` discharged;
    /// `contract.md §2.6`'s second annotate-beside of that date): a refusal that reports the violation while
    /// leaving it is not a discharge, so `judgeReversal` RESTORES the pre-reversal standing of every address the
    /// reversal moved before it throws the one plain form, and the log says the reversal was undone.** **THE
    /// RESTORE IS NOT A JUDGED WRITE AND RECURSES INTO NOTHING**: it is the refusal's own compensating act,
    /// taken at the store's entry with no `K-2`, no pass, no listener delivery and no second judgement
    /// (`constraints.mjs`'s `restoreReversal`).
    rollback(opId) {
      const args = arguments.length >= 1 ? [encodeOpId(opId)] : [];
      // THE WATCH COMES FIRST, ON THIS SIDE OF THE STORE CALL: the standing it takes is the one the reversal
      // is about to move, and it is what makes "the address the reversal touched" MEASURED.
      const watched = reversalWatch(state, instance);
      // **AND THE RAISE THIS CALL MADE IS TAKEN HERE, BEFORE THE JUDGEMENT CONSUMES ITS MEASUREMENT — `D-75`.**
      // It is `null` on every arm that raises nothing (an at-rest judgement, the kernel's own compensation, a
      // store carrying no pair), and on a raise it is the record the witness speaks for: it names the id the
      // reversal answered, the addresses the reversal MOVED, and — once the window has decided — whether this
      // raise was DISCARDED or JUDGED.
      const raise = currentRaise(instance);
      // THE ENTRY IS INVOKED BY `Reflect.apply`, NOT BY A SPREAD — see `read`'s clause of 2026-10-24 above.
      const answer = carryRefusal(() => Reflect.apply(entryOf().rollback, this, args), args);
      // AND THE JUDGEMENT AFTER IT, keyed to the store's own echo of the id the reversal named.
      // **⟶ AND IT IS HANDED THIS INSTANCE'S OWN STATE FROM 2026-11-02 — `D-117` ITEM 2's DELIVERY**, whose one
      // recipient set is the caller's registry and whose receiver is this member's own: `deliver` is the
      // `surface.md §2.4` loop, so it takes the state that holds both (`§2.7` (iii) (a)). **NOTHING ELSE IN THIS
      // MEMBER MOVES** — not its record (`:702`–`:706`), not `carryRefusal`, not the witness — **and the
      // position is a private frame's fourth, not a member, an arity or a declared surface.**
      //
      // **⟶ AND FROM 2026-11-02 IT ANSWERS THE JUDGEMENT'S OWN LIST — `D-119`.** `judgeReversal` answers the
      // array its judgement appended to, frozen in place at that frame's end (`constraints.mjs`'s
      // `defineResolutionLog` clause), **and that list is what this record carries at `record.log`, installed at
      // the record's return below**: a reversal's judgement runs your pairs' repairs (`D-113` item 3) and
      // delivers the listeners those repairs fire (`D-117` item 1), so the `repair-run` entry a repair left is
      // the downstream edit this ruling exists to make readable. **EVERY ARM THAT ANSWERS `undefined` EARNS THE
      // FROZEN EMPTY LIST** — the compensating composition, the deferred arm and the at-rest judgement over an
      // empty watch own no list of their own — and `[]` means *this act appended nothing it can report*
      // (`resolution-log.md` §3.3, §4.3).
      const judgedLog = judgeReversal(instance, watched, answer.opId, state);
      const record = {
        opId: answer.opId,
        undoneOps: answer.undoneOps,
        restoredTo: decodeBaseState(answer.restoredTo),
      };
      // **⟶ AND THE RAISE'S OWN ANSWER CARRIES THE WITNESS FROM 2026-10-29 — `D-75`: *"on every path"*.** The bytes
      // this record answered with had **no `discarded` member**, so a body — a constraint body, a listener body —
      // that issued this call could not learn what became of it: **measured, absent on the raise's own answer and
      // absent on the triggering write's, at one raise and at two.** **WHAT IT ANSWERS, IN THE THREE ARMS ITS OWN
      // SENTENCE HAS**: an entry — `{opId, addresses}` — where this act's window has DISCARDED this raise; and
      // `[]` where the raise was CONSUMED and judged by a pass's own drain (`D-42`: nothing was discarded), where
      // no request was raised at all (an at-rest judgement is judged at its own instant), and while the raise still
      // stands and its window has not ended — at that instant nothing has been discarded YET. **IT IS A LIVE VIEW
      // AND NOT A SNAPSHOT**: the pass that judges a body's raise runs after the body returned, so a datum captured
      // here would answer `[]` about a window that then discards it. Read it once the act whose window it stands in
      // has returned and it is the settled answer.
      //
      // **AND THE RECORD'S THREE DECLARED MEMBERS ARE UNMOVED**: `discarded` is a NON-ENUMERABLE own accessor
      // (`index.d.ts`'s `RollbackRecord` clause; `defineDiscardWitness`), so `Object.keys`, every deep-equality
      // over the record and every census of its members read the three they read before.
      //
      // **⟶ AND `record.log` IS THE JUDGEMENT'S LIST, INSTALLED THE SAME WAY AND BESIDE IT — `D-119`.** The same
      // device, the same name the failure form uses, `enumerable: false`, `configurable: true`, and **the read
      // answers one captured reference** — the array the judgement's frame froze — where `discarded` beside it
      // is a live read by necessity (§5.4's own note: the two members share a SHAPE and not a REASON). **THE
      // FROZEN EMPTY LIST IS THE ANSWER ON EVERY ARM THE JUDGEMENT DID NOT JUDGE**, and the member is present on
      // every passing answer, `[]` included.
      //
      // **⟶ AND THE REVERSAL'S RECORD CARRIES `bodyFailures` TOO, 2026-11-17 — THE THIRD ACCESSOR OF THE FAMILY,
      // BESIDE THE TWO ABOVE** (`PIN-10`'s *"present always, never absent and never `undefined`"*, read for the third
      // record a caller holds; `contract.md §3`'s receipt-building-frames row: *"the accessor's installation on every
      // arm, at the build"*). **IT IS PRESENT AND IT IS EMPTY AND BOTH ARE DECLARED**: a judgement delivers through
      // `D-117` item 1's legs, whose `deliver` calls pass NO settlement (`design.md §13` item 2, *"no settle at a
      // reversal's legs"*), so **no datum is ever installed on this record and the getter answers the frozen `{}`** —
      // `Object.keys` stays the three `PAR-JS-9` declares and the own-name census reads one name further.
      defineBodyFailures(record);
      // **⟶ AND THE REVERSAL'S RECORD CARRIES `returnedValues` TOO, 2026-11-17 — THE FOURTH ACCESSOR, BESIDE THE THREE
      // ABOVE** (`D-150` item 2's *"present always"*, read for the third record a caller holds; `D-149` item 2's
      // unsettled item named the reversal as the design's to price, and the price is this line). **Present and empty and
      // both declared**: a judgement's legs pass no settlement, so no datum is installed and the getter answers `{}`.
      defineReturnedValues(record);
      return defineResolutionLog(defineDiscardWitness(record, () => witnessRaise(raise)), judgedLog);
    },
    /// **⟶ `listen(handle, addresses) -> undefined` — arity `2`, position `1` a caller-spelled string and
    /// position `2` a SET of addresses** (`contract.md §2.2`; `listen-verb.md §1` item 1; `PAR-HL-1`,
    /// `PAR-HL-2`, `PAR-HL-3`).
    /// **⟶ `listen(handle, addresses) -> undefined` — `U-STOREROOM-HELD-LISTENER-IDENTITY` (`D-GP-SHLI`),
    /// `contract.md §2.2` (`HL-2`).** **THE ARITY FIGURE MOVES `1 → 2`**: position `1` is `handle`, a non-empty
    /// `string` in `HL-1`'s domain; position `2` is `addresses`, a SET of addresses. **THE RETURN IS `undefined`**
    /// — *"the caller supplied the handle, so returning it would be a second spelling of the caller's own
    /// datum"* (`contract.md §2.2` item 10; `PAR-HL-3`).
    ///
    /// **THE TWO CLASS TESTS PRECEDE EVERY STORE ACT** (`listen-verb.md §2.2` item 3: *"a refused `listen`
    /// changes nothing: no entry, no mirror row, no purge"*), and **the order is PURGE THEN INSTALL, inside the
    /// store's own verb** — so no observable instant holds both (`contract.md §2.2` item 4).
    ///
    /// **⟶ AMENDED 2026-10-24 (`D-29`, verbatim: *"Listen cannot overwrite constraint, only other listeners"*):
    /// THE SENTENCE ABOVE IS NARROWED, NOT WITHDRAWN, AND IT IS STILL PRINTED — *"`listen` GAINS NO CONFLICT TEST
    /// AT ALL"* READS **`listen` GAINS NO CONFLICT TEST AGAINST ANOTHER LISTENER, AND GAINS ONE AGAINST A
    /// CONSTRAINT** (`docs/specs/storeroom-held-listener-identity/contract.md §2.2` item 7 stands as text read
    /// THROUGH this clause). **Overwriting a listener with a listener stays LAWFUL** — that is `D-24`'s
    /// same-kind rule — **and overwriting a constraint with a listener is REJECTED** (`B-6`; §2.2 item 7's
    /// *"GAINS NO CONFLICT TEST AT ALL"* was written while a reserved `constraint@` namespace made `listen`'s
    /// reach look anonymous; `D-23` makes the occupancy the caller's own word, so the residual `Q-1` named is
    /// closed here rather than left legible).
    ///
    /// **AND `listen` ANSWERS THE HANDLE IT WATCHES UNDER ON SUCCESS** (`D-22`): the return moves `void →
    /// `Handle`, a success signal that CARRIES the identity, and failure stays the one thrown form.
    listen(handle, addresses) {
      // **⟶ `§4.1`: `listen` OPENS ONE.**
      const opened = openCommit(instance);
      try {
      // ── POSITION 1: THE HANDLE'S CLASS TEST ───────────────────────────────────────────────────────────────
      // **`F-1`: the surface's ONE thrown form with `status` the store's `AddressMalformed`, and NO STATE
      // CHANGED** (`contract.md §4` `F-1`; `§2.1` items 5–6). The predicate is a `typeof` read and a length read
      // and nothing more — no object inspection and no trap (`identity-and-domain.md §2` item 1).
      if (arguments.length < 1 || !inDomainHandle(handle)) {
        boundaryReject(
          'AddressMalformed',
          targetSpelling(handle),
          `listen's first argument is ${classSpelling(handle)}, and a listener's handle is a non-empty string `
            + 'this caller spells',
        );
      }
      // ── POSITION 2: THE SET-POSITION CLASS TEST — A NEW DECLARED FORM ─────────────────────────────────────
      // **`addresses` IS AN ARRAY WHOSE EVERY MEMBER IS AN ADDRESS IN THE STORE'S OWN DOMAIN; THE EMPTY ARRAY IS
      // IN THE DOMAIN** (`listen-verb.md §2.2` item 1; `PAR-HL-2`). **THE DISCRIMINATOR IS THE MEMBER'S CLASS,
      // READ ONCE PER MEMBER — never a length heuristic and never a coercion** (`listen-verb.md §2.2` item 4).
      if (arguments.length < 2 || !isAdmittedArray(addresses)) {
        boundaryReject(
          'AddressMalformed',
          targetSpelling(addresses),
          `listen's second argument is ${classSpelling(addresses)}, and this position is a SET of addresses — `
            + 'an array of addresses, the empty array included',
        );
      }
      for (let i = 0; i < addresses.length; i += 1) {
        // **A BARE SEGMENT LIST IS OUTSIDE THE DOMAIN** — *"the position is a set and a segment list is a
        // different shape"* (`P: docs/pending.md · P-7`'s set ruling, consequence (ii); `listen-verb.md §2.2`
        // item 2, class (vi)). **THE MEMBER'S CLASS IS WHAT DECIDES IT AND NOT ITS LENGTH.**
        if (!isAdmittedArray(addresses[i])) {
          boundaryReject(
            'AddressMalformed',
            targetSpelling(addresses[i]),
            `listen's second argument carries ${classSpelling(addresses[i])} at member ${i}, and a set's member `
              + 'is an address — an array of segments',
          );
        }
        if (!inDomainAddress(addresses[i])) {
          boundaryReject(
            'AddressMalformed',
            targetSpelling(addresses[i]),
            `listen's second argument carries an address outside the store's domain at member ${i}`,
          );
        }
      }
      // ── `B-6` — THE CROSS-KIND REJECTION: THE HANDLE, AND NOTHING ELSE (`D-98`) ──────────────────────────
      // **⟶ RE-DERIVED 2026-11-01 (`D-98`, verbatim: *"A constraint and a listener can share an address … The
      // restriction is that a listener and a constraint cannot have the same *handle*"*).** **THE ADDRESS-SET
      // DIMENSION IS DELETED**: its ground — `D-29`'s *"the address dimension is NECESSARY, because the purge is
      // address-reaching"* — is FALSE at this build and `D-98` item 3 withdraws it: the purge is BY HANDLE
      // (`src/store.rs:476`–`:494`, `:2594`) and the mirror's is too (this file's own purge, in
      // `delivery.mjs`'s `listenOn`), so an act under a different handle cannot reach a pair's rows. **What the
      // dimension admitted was the defect.**
      // **THE HANDLE DIMENSION IS THE WHOLE TEST**, and it is the SAME read `B-5` takes — one helper, one rule
      // (§1.1). **NO STATE MOVES**: no store act, no mirror row, no registry write.
      //
      // **AND THE ONE ACT THE OLD TEST ALLOWED WENT WITH ITS INSTRUMENT** (`D-99`'s ANSWERED clause, `C-18`):
      // the kernel's own re-listing is not exempted here — **it does not pass this test at all**, because `K-1`
      // reaches the store through its own route (`LISTEN_ROUTE`, `delivery.mjs`'s `listenOn`) and this member is
      // a CALLER's door. **THERE IS NO MARKER, NO BRACKET AND NO `state.establishing` LEFT TO READ**; a
      // constraint body that calls `listen('<its own pair id>', …)` during its own registration is refused here
      // exactly as any caller's act is.
      //
      // **AND THE MESSAGE'S GENERATED HALF IS THE STORE'S OWN QUALIFIED ARM, NOT THE SEGMENT TEMPLATE**
      // (`D-98` item 4; `C-7`–`C-11`, §3.3 and §3.6): the `'handle'` arm token is supplied at
      // `boundaryReject`'s appended FIFTH position and reaches the generator's fourth — so the sentence reads
      // *"'<id>' is already a handle this instance carries, a listener's handle and a constraint's id are one
      // string and one string only"* and **names no address and no placeholder container at all** (the
      // fourth position is `undefined` ON PURPOSE: this arm passes NO container, §3.4).
      const overwritten = constraintOverwrittenByListen(state, handle);
      if (overwritten !== null) {
        boundaryReject(
          'AddressMalformed',
          overwritten.id,
          `listen refuses: the constraint pair '${overwritten.id}' keeps that handle, and a listener and a `
            + 'constraint do not share one handle',
          undefined,
          'handle',
        );
      }
      // ── THE POST-TEST BODY, EXTRACTED BY NAME — `D-99`'S ANSWERED CLAUSE, 2026-11-01 ──────────────────────
      // **⟶ THE BYTES ABOVE ARE A CALL NOW** (`C-17`, §9.2): the address encode, the ONE store act, the home
      // mirror's purge-and-install, the entry's registry reservation and the returned handle all moved
      // BYTE-FOR-BYTE into `delivery.mjs`'s `listenOn`, which the kernel's own registration calls too. **THE
      // MEMBER KEEPS WHAT IS THE MEMBER'S**: the commit bracket (`openCommit`/`closeCommit`), the two position
      // class tests and `B-6` above — **so `listen` is a CALLER's door and the kernel's act is the kernel's own**,
      // which is the whole of `D-99`'s route reading. **NO ANSWER MOVES**: the same handle, the same store act,
      // the same mirror rows and the same registry entry, because it is the same function.
      return listenOn(this, state, handle, addresses);
      } finally {
        closeCommit(instance, opened);
      }
    },
    /// `docs/specs/storeroom-js/surface.md §2.3` item 4 / `PAR-JS-8`: **`unlisten` over ANY value outside the domain is a NO-OP SUCCESS** — a
    /// foreign instance's value, a prior session's value, a fabricated value, a blank string, a non-string and
    /// an absent handle are EACH a no-op success, no code is produced, and NO OTHER REGISTRATION IS REMOVED.
    ///
    /// **⟶ AND THE SAME VALUE THAT IS A SILENT SUCCESS HERE IS A THROWN FAILURE AT `removeListener` — TWO
    /// DISPOSITIONS FOR ONE ARGUMENT IN ONE PRODUCT, and that reversal is RULED, not accidental**
    /// (`P: docs/pending.md · P-5`'s `(R2)`, verbatim; `contract.md §2.1` item 5's closing clause).
    ///
    /// **THE WITHDRAWAL'S OWN MODEL, IN THIS CHANGE'S TERMS** (`P: docs/pending.md · P-5`'s A4 ruling, verbatim:
    /// *"`unlisten` sets `off` only when the identity no longer stands anywhere, exactly as `:2320`'s survivor
    /// re-scan decides today"*): **the store's entry is withdrawn and the MAP ENTRY IS KEPT with `off` set — a
    /// reservation, not a deletion** (`identity-and-domain.md §3` item 2 (i); `listen-verb.md §4` state `1`).
    unlisten(handle) {
      // ═════════════════════════════════════════════════════════════════════════════════════════════════════
      // **⟶ THE RECEIVER IS CONSULTED FIRST, BEFORE EITHER DOMAIN DISJUNCT — THIS IS `§3`'s ONE ARM AND IT IS
      // THE ORDER ITS SEVEN SIBLINGS ALREADY KEEP** (`docs/specs/storeroom-addon-surface/receiver-and-refusal.md
      // §3`: *"A CALL WHOSE RECEIVER NAMES NO LIVE STORE REFUSES, IN THE ONE DECLARED FORM."*; `§5`: *"The
      // refusal fires only when the receiver names nothing at all."*).
      //
      // **THE DEFECT THIS ORDER CLOSES, NAMED AT ITS OWN MECHANISM:** the domain short-circuit below answers
      // `undefined` on EITHER disjunct — a non-string/blank handle, or a well-formed string `state.registry`
      // does not carry — and it did so BEFORE `carryRefusal` could hand the receiver to the entry. **SO A CALL
      // WHOSE RECEIVER NAMES NO STORE ANSWERED INSTEAD OF REFUSING** whenever its handle was outside this
      // instance's own map, which is the DETACHED CALL `§7` NAMES AS THIS UNIT'S ONE DECLARED COST (*"`const {
      // read } = layout; read(…)` IS LEGAL TODAY AND THROWS AFTER THIS CHANGE"*) and is `P-SAS-4`'s failure
      // list's third term, *"a success"*. **A CALLER WHO HAS LOST ITS OBJECT HAS NO WAY TO KNOW WHICH STORE'S
      // HANDLE IT IS HOLDING**, so the fabricated-handle row is exactly the value a detached call carries —
      // which is why the two clauses collided here and at no sibling.
      //
      // **AND `§2.3` ITEM 4 IS NOT OVERRIDDEN BY THIS ORDER — IT IS SERVED BY IT** (`docs/specs/storeroom-js/surface.md
      // §2.3` item 4: *"`unlisten` OVER ANY VALUE OUTSIDE THE DOMAIN IS A NO-OP SUCCESS … no code is produced
      // and NO OTHER REGISTRATION IS REMOVED"*). **Its subject is the HANDLE ARGUMENT and its effect clause
      // PRESUPPOSES a live store whose registrations could be removed** — with no receiver there is no store to
      // be a no-op *against*. **SO THE RECEIVER DECIDES THE STORE AND THE HANDLE'S DOMAIN DECIDES THE REST**,
      // which is the one reading that keeps both clauses whole; no amendment is owed and NONE IS MADE HERE.
      //
      // **THE CHECK IS `§3`'s ONE ARM AND MINTS NO TOKEN AND NO SECOND FORM** — it is the same predicate
      // `write` takes at its own first line for the same reason, and a receiver that is not the published one
      // is handed on to the entry, which answers `§3`'s single observable.
      // ═════════════════════════════════════════════════════════════════════════════════════════════════════
      if (!isStoreReceiver(this)) return carryRefusal(() => entryOf().unlisten.call(this, handleWire(handle)), [handleWire(handle)]);
      // **THE DOMAIN TEST IS A DIRECT MAP KEY CHECK** (`P: docs/pending.md · P-6`, fork (g), verbatim: *"the
      // function lookup is now a direct map key check"*): a non-string, a blank string and a string the map does
      // not carry are each the no-op success, and NO OTHER REGISTRATION IS REMOVED (`identity-and-domain.md §6`
      // `O-3`). **IT STANDS BELOW THE RECEIVER CHECK AND NOT ABOVE IT** — a live receiver has established the
      // store by this line, so the no-op success is answered over the HANDLE, exactly as item 4 declares.
      if (!inDomainHandle(handle) || !state.registry.has(handle)) return undefined;
      carryRefusal(() => entryOf().unlisten.call(this, handleWire(handle)), [handleWire(handle)]);
      // THE STORE'S OWN FIRST-MATCH WITHDRAWAL, MIRRORED ENTRY FOR ENTRY (the home holds one row per store
      // entry, so the mirror's own answer is the store's).
      const mirror = state.home.findIndex((row) => row.handle === handle);
      if (mirror === -1) return undefined;
      state.home.splice(mirror, 1);
      // **⟶ AND THE TWO STRUCTURES ARE RECONCILED ON THE MIRROR'S SURVIVORS, WHICH IS THE CLAUSE'S OWN GROUND**
      // (`P: docs/pending.md · P-5`'s A4 ruling, verbatim: *"`unlisten` sets `off` only when the identity no
      // longer stands anywhere, exactly as the survivor re-scan decides today. The flag is per-handle AND
      // per-standing, **which is what the home mirror already computes**"*; `identity-and-domain.md §4` item 4).
      //
      // **THE STORE'S OWN WITHDRAWAL DROPS **ONE** ENTRY AND THE MIRROR DROPS **ONE** ROW** — the two agree
      // entry for entry (`docs/specs/storeroom-native/write-and-read.md §6.5` item 12, cited: *"it drops ONE
      // home-map entry"*; `identity-and-domain.md §6` `O-3`: *"`unlisten`'s no-op success removes no other
      // registration"*). **WHERE SURVIVORS REMAIN, THE ENTRY'S STANDING IS THEREFORE THE SURVIVORS** — so
      // `register`'s re-arm re-installs the addresses the handle STILL stands at and RESURRECTS NONE the caller
      // withdrew. **WHERE NONE SURVIVES, THE ENTRY IS THE RESERVATION `S-6` DECLARES** — *"the entry EXISTS with
      // `off` set; `register(h, fn)` SUCCEEDS and re-arms it"* — so its declared set stands whole and the re-arm
      // re-installs it (`identity-and-domain.md §3` item 2 (i); `contract.md §3` `S-6`; `listen-verb.md §4`'s
      // transition `1 → 2`).
      const survivors = state.home.filter((row) => row.handle === handle);
      // ⟶ REPOINTED 2026-10-18 (`RCA-8(g)`, gate-4 finding F-3): the line anchor `unlisten`'s own doc block carried the pre-merge number the merge left stale — a number that named the survivor re-scan in the pre-`P-8` file and names nothing of the kind after the merge. THE SUPERSEDED NUMBER ITSELF IS NOT RE-EMITTED HERE, and its exact bytes are recorded at archive/p8-merge/2026-10-18/post-gate4/README.md, because a re-emitted stale anchor is a citation a later sweep re-reads as live. It now carries the live line of that site, printed at the last line of this note, and the site is named in prose as well as by number so a future move cannot silently re-break it: THE SURVIVOR RE-SCAN IS THE LINE IMMEDIATELY ABOVE THIS NOTE — `const survivors = state.home.filter((row) => row.handle === handle);`, inside `unlisten`'s own body. Its live line number as this pass leaves the file is `:2320`.
      const entry = state.registry.get(handle);
      if (survivors.length > 0) {
        if (entry !== undefined) entry.addresses = survivors.map((row) => row.address.slice());
        return undefined;
      }
      if (entry !== undefined) entry.off = true;
      return undefined;
    },
    /// `surface.md §2.12` item 2 (a): **`a.addConstraint(pair, constraint) -> constraint identity`** — the
    /// ADD route, which carries the function and OVERWRITES at a pair the entry already holds.
    /**
     * **`docs/specs/storeroom-js/surface.md §2.12` ITEM 2 (a): `addConstraint(pair, constraint) -> constraint identity` — THE ADD ROUTE, WHICH
     * CARRIES THE FUNCTION.**
     *
     * **ITS TARGET STATE AT THE PAIR IS *"the pair's element IS the supplied `constraint`, whether the pair was
     * HELD or NOT"*, AND THE HELD ARM IS AN OVERWRITE AND NOT A THROW**: *"where the pair was already held, the
     * supplied constraint OVERWRITES the held one … and the call REFUSES NOTHING and THROWS NOTHING for the mere
     * fact that the pair was held"* — the SAME identity the pair was already added under is returned, and it is
     * THE IDENTITY AND NOT THE ENTRY RECORD (`PAR-JS-25`'s opacity, `carryConstraint` above).
     */
    addConstraint(pair, constraint) {
      // ═════════════════════════════════════════════════════════════════════════════════════════════════
      // **⟶ THE RECEIVER IS CONSULTED FIRST — BEFORE ANY READ, BEFORE ANY EDIT, AND BEFORE THE COMMIT
      // BRACKET.** This member reached every one of its arms off this factory's closure and never asked
      // whether the CALL had a receiver, so a detached `addConstraint` ANSWERED and edited the real pair
      // registry (measured 2026-10-26; `docs/guides/package-use.md §12.2`). **THE GUARD IS THE SEVEN
      // STORE-REACHING VERBS' OWN, ITS FORM IS THEIRS BYTE FOR BYTE, and `constraintDetached` states both
      // and why no constraint clause names a different arm** (`src/entry/constraints.mjs`; the architect's
      // ruling: *"Run the fix by rejecting the detached functions."*). **NO STATE MOVES ON A REFUSED CALL:
      // no `openCommit`, no `constraintSite`, no registry read, no `K-1`, no store act.**
      // ═════════════════════════════════════════════════════════════════════════════════════════════════
      constraintDetached(this);
      // **⟶ AND THE DELIVERY'S SET AT THIS INSTANT IS THE REPAIR'S OWN `triggered` — `PIN-6` (ii), `D-125`
      // item `1`.** The registration's passing close hands `delivery.mjs`'s channel the watched sets its repair's
      // writes fired, and the channel reads this value to know which instant is speaking: **the creation's and the
      // boot's set is `PIN-6` (i)'s and `storeCreate` delivers it at its own seat**, so the channel is silent
      // there and speaks here. **IT IS A VALUE OF THE PACKAGE'S STATE AND NOT A MEMBER** (`A117` (D6)), restored
      // on every arm by the `finally` below, and no code, record or attempt is minted with it.
      const priorDelivery = state.registrationDelivery;
      state.registrationDelivery = 'triggered';
      state.listenerFailure = null;
      // **⟶ `§4.1`: `addConstraint` OPENS ONE.**
      const opened = openCommit(instance);
      try {
      const site = constraintSite(state, 'addConstraint', arguments.length, pair, constraint);
      // ── `B-4` — `D-25`'S *"VICE VERSA"*: A PAIR WHOSE `id` EQUALS A LIVE LISTENER'S HANDLE ────────────────
      // **⟶ THE FOURTH REFUSAL ARM, ADDED 2026-10-24 — A DIRECTION WITH NO TEST AT ALL UNTIL NOW.** The built
      // surface tested one direction only (`register(handle, listener)` refuses where a constraint stands);
      // `D-25`'s *"or vice versa"* requires the other. **THE INSTANT IS DECLARED AND LOAD-BEARING: AFTER
      // `constraintSite`'s two position class tests have passed and BEFORE the held-pair branch — therefore
      // before `withdrawStanding`'s purge, before `K-1` and before any store call.** **The seam is named
      // because a purge that ran before a cross-kind refusal would destroy a standing registration and then
      // refuse — *"a purge with no add"*, the state `(O-4)`'s ground exists to prevent.**
      //
      // **ITS MEMBER IS `AddressMalformed`**, on this surface's own reading of that member — *"the instance's
      // domain is the domain"* (`R-B4`) — read with `D-24`'s instance-scoped handle: **an `id` that names a live
      // listener is outside this instance's handle domain for a constraint.** It is also the status the
      // register-side sibling answers for the adjacent fact, **so one namespace question does not print two
      // codes.** **NO STATE MOVES.**
      //
      // **⟶ AND ITS MESSAGE RE-DERIVES 2026-11-01 (`D-98` item 4; `C-9`, `C-11`; §3.4, §3.6), WHILE ITS
      // CONDITION, ITS STATUS AND ITS INSTANT ARE UNMOVED.** **`listenerStandingAt` ANSWERS `true`/`false` NOW**
      // (its address loop existed for the message alone and the message names no address — §2's one deletion),
      // and the refusal's subject is the HANDLE: the generated half is the store's own QUALIFIED
      // `AddressMalformed` arm under the appended `'handle'` token, and the clause names the listener and the
      // rule's re-spelt sentence. **NO ADDRESS APPEARS ANYWHERE IN IT** — the pair's own address belongs to the
      // caller, and a listener's mirror address asserted which of its N rows "kept" the identity (§3.4) — so the
      // refusal's `address` member stays `null` by construction. **The rule's sentence moves by ONE WORD, and its
      // spelling is the anchor `bindings/js/README.md:233` already carries: *"a listener and a constraint do not
      // share one HANDLE"*.**
      const collided = listenerStandingAt(site.state, site.id);
      if (collided === true) {
        boundaryReject(
          'AddressMalformed',
          site.id,
          `addConstraint refuses: the listener '${site.id}' keeps that handle, and a listener and a `
            + 'constraint do not share one handle',
          undefined,
          'handle',
        );
      }
      const held = site.state.constraints.get(constraintPairKey(site.addresses, site.id));
      if (held === undefined) {
        const carried = carryConstraint(site.state, instance, site.addresses, site.id, constraint);
        // **DELIVER → THE ANSWER** (`PIN-2`): the registration's own passing close has already delivered, so a
        // fired body's throwable refuses the act here and the identity is never returned (`PIN-10`; `Q-13`).
        raiseListenerFailure(site.state);
        return carried.identity;
      }
      // ═══════════════════════════════════════════════════════════════════════════════════════════════════
      // **⟶ THE HELD-PAIR ARM IS `CHECK → PURGE → ADD`, AND IT IS THE ONE ORDER THE RULING GIVES**
      // (`P: docs/pending.md · (O-3)`, verbatim: *"Writing a constraint to an existing handle purges everything
      // of the old handle, then adds the new one. Everything, no exceptions, stop inventing ones. Override all
      // conflicting decisions."*; `(O-4)`, verbatim: *"THAT THE ORDER IS CHECK → PURGE → ADD at every site that
      // reaches `K-1` from a held pair"*; `contract.md §2.3` items 1–3).
      //
      // **STEP 1 — CHECK.** **A PURGE THAT RUNS BEFORE THE NEW ELEMENT IS KNOWN-GOOD DESTROYS THE OLD LISTENER AND
      // THEN FAILS TO INSTALL, LEAVING THE ADDRESS BARE — *a purge with no add*** (`(O-4)`, its own ground;
      // `A76`). **THE FOUR PRE-CHECKABLE CLASSES ARE ALREADY PASSED**, because `constraintSite` ran first and
      // refused every outside pair, every out-of-domain address and every non-function (`contract.md §2.3`
      // item 4's four classes; `constraint-sites.md §2` item 1). **THE CHECK'S FAILURE LEAVES THE OLD HANDLE WHOLE,
      // AND THAT IS NOT AN EXCEPTION — it is the ABSENCE of a purge, since nothing was ever purged**
      // (`(O-4)` item (ii), verbatim).
      //
      // **STEP 2 — PURGE.** **EVERYTHING OF THE OLD HANDLE, AT EVERY ADDRESS IT STOOD AT, ACROSS EVERY
      // STRUCTURE.** **THE KERNEL'S OWN ADDRESS ROWS ARE PURGED WITH THE HANDLE** — which is what falsifies
      // `surface.md:872`'s second sentence outright (`(O-3)` item (v): *"AND IT REPLACES NOTHING IN THE KERNEL'S
      // OWN STRUCTURE"* — BOTH SENTENCES GO).
      // **⟶ AND THE CALL CARRIES `K-6`'S DECLARED TWO POSITIONS AND NO THIRD** (`contract.md §2.9` item 3;
      // `remove-member.md §3` item 2's two priced alternatives, both refused): **the former fourth position that
      // suppressed the read-model delete is DROPPED**, because the re-add below writes the same pair identity
      // back through `K-1` and `carryConstraint` (`P: docs/pending.md · (O-3)` item (iv)'s obligation; `(AA-2)`;
      // `contract.md §2.6` item 2).
      // **⟶ AMENDED 2026-10-22 (`DEF-2026-10-20-F` landed; the architect's ruling) — `K-6` IS CALLED WHERE A
      // REGISTRATION STANDS, AND A DISABLED PAIR STANDS NONE.** **The disable arm is `remove`-only now, so a pair
      // whose `entry.enabled` is `false` has NO kernel row for `K-6` to find — and `K-6` REFUSES `KC-2` (*"no
      // constraint pair answers to …"*) rather than answering a no-op** (`contract.md §4` `F-12`). **So this
      // overwrite arm purges the pair's OLD registration only where the pair was ENABLED and stands one**
      // (`withdrawStanding` below, which states the rule once for every held-pair purge site). **NOTHING IS LEFT
      // UNPURGED BY THE GUARD:** where the pair is disabled there is nothing to withdraw, and the ADD below lands
      // the supplied element under the same identity either way — `K-1`'s own idempotence arm answers a row that
      // survives a refused registration's wake (`kernel-surface.md §2.1` item 1; `CC-7`). **A DISABLED PAIR IS
      // STILL A HELD PAIR, so this arm is still the overwrite arm and still answers the pair's own identity.**
      withdrawStanding(instance, held);
      // ═══════════════════════════════════════════════════════════════════════════════════════════════════
      // **⟶ STEP 3 IS AN *EXTENSION PLUS AN OVERWRITE*, 2026-10-24 — AND THE EXTENSION HALF IS THE DEFECT
      // THIS ARM SHIPPED WITHOUT.** The declaration is `docs/L1/surface-deltas.md` `Q-2`'s repair `(i)`, landed
      // by `D-29`'s pair-key ruling (*"the pair's identity key becomes the `id` alone … it makes a second
      // `addConstraint` at a new address an **extension plus an overwrite**"*), over
      // `docs/specs/storeroom-held-listener-identity/contract.md §2.6` item 4 (*"one pair, N registry rows,
      // removal clears all N"*). **ONLY THE OVERWRITE SHIPPED**: the bytes below replaced the pair's address set
      // with the CALL's set (`held.addresses = site.addresses`), so a pair extended from `['a']` to `['b']`
      // stopped existing at `['a']` — **its function was replaced, as `D-24` declares, and its ADDRESSES WERE
      // DESTROYED, which no clause declares.** **AND THE TWO SIDES OF THAT ONE BUG ARE NAMED HERE BECAUSE THEY
      // ARE ONE CHANGE:** the kernel's row and the store's home entry lost `['a']` (the pair no longer evaluated
      // there), **and `constraints()` answered `address: [["b"]]` because it reads this very entry's
      // `addresses`** — the read and the behaviour disagreed, and the read is the surface's own enumeration.
      //
      // **THE MECHANISM IS THE UNION, AND IT IS FORCED BY THE STORE'S OWN SET POSITION.**
      // `docs/specs/storeroom-held-listener-identity/contract.md §2.2` item 3 makes `listen(h, S2)` after
      // `listen(h, S1)` an ASSIGNMENT that *"destroys `S1` wholly and installs `S2`"*, **so the kernel cannot
      // get an extension by passing only the new set — the set that must reach `store.listen(id, ·)` is
      // `oldSet ∪ newSet`, and the store's assignment then installs exactly that** (`unionAddressSets` above,
      // which states the rule once). **THE PURGE, ITS ORDER AND ITS GUARD ARE UNMOVED** — `CHECK → PURGE → ADD`
      // stands, the purge is still `K-6` at every address the old pair stood at, and the pair's FUNCTION is
      // still OVERWRITTEN and not merged (`D-24`). **WHAT MOVES IS WHICH MEMBERS THE ADD WALKS: the merged set,
      // at the old set's order first**, so `K-1`'s own accumulated-set answer at its last call is the union and
      // the store's assignment installs it whole.
      const extended = unionAddressSets(held.addresses, site.addresses);
      // **STEP 3 — ADD.** The supplied element is installed under **THE SAME IDENTITY**, because the identity now
      // lives in the STORE and is returned with the pair, so the mechanism's change does not move the observable
      // (`(O-3)` item (iv)'s obligation; `(AA-2)`; `contract.md §2.6` item 2).
      // **⟶ AND A REFUSAL HERE HAS ALREADY TAKEN THE PAIR'S TWO ROWS WITH THE PURGE** — `constraintSite`'s check
      // cannot reach the registration-time evaluation, so this is `docs/specs/storeroom-held-listener-identity/contract.md §2.3` item 4's own declared split — **and both
      // are put back BEFORE the refusal crosses, because the second of that clause's two facts is the kernel's to
      // keep: the pair still evaluates and `constraints()` is unmoved** (`restoreHeldPair` above;
      // `constraint-sites.md §4` item 2; `§2.1` item 1). **`restoreHeldPair` READS `held`, WHICH IS UNMOVED ON
      // EVERY REFUSING ARM**: the extension below is written to the entry only after this loop has passed.
      let refusedAt = null;
      try {
        for (let position = 0; position < extended.length; position += 1) {
          // **THE ADDRESS THIS REGISTRATION IS BEING MADE AT IS KEPT FOR THE REFUSAL'S FOURTH MEMBER —
          // `D-77`.** The loop's own index is out of scope in the `catch` below (it is the `for` statement's),
          // so the datum is taken where it stands rather than re-derived there.
          refusedAt = extended[position];
          constraintsKernel().register(instance, extended[position], site.id, constraint);
        }
      } catch (refusal) {
        restoreHeldPair(site.state, instance, held);
        // **`D-77`: the act refused is the registration at THIS address of the pair's own set.**
        registrationCrossing(refusal, refusedAt);
      }
      // **AND THE READ MODEL CARRIES THE UNION, NOT THE CALL'S SET** — this is defect 2's whole fix and it is
      // the other side of the same change: `enumerateConstraints` answers one row per carried pair with this
      // entry's `addresses`, so a pair that evaluates at N addresses must be *reported* at N addresses
      // (`contract.md §2.6` item 5; `PAR-HL-13`). **NO ROW IS ADDED AND NONE IS REMOVED**: the count is still
      // one row per `id` (`D-29` item 2), and the member's type is unmoved.
      held.addresses = extended;
      held.addressKey = addressSetKey(extended);
      held.fn = constraint;
      held.enabled = true;
      // **⟶ AND STEP 3 IS THE RE-ADD: THE SAME PAIR IDENTITY IS WRITTEN BACK UNDER ITS OWN KEY** (`(O-3)`
      // item (iv)'s obligation; `(AA-2)`: *"Move the identity into the store"*). **THE PURGE DELETED THE
      // READ-MODEL ROW AND THE RE-ADD PUTS IT BACK**, so the identity the caller held before the cycle is the
      // identity after it, by VALUE, and the enumeration is unmoved (`contract.md §2.6` items 2–3;
      // `constraint-identity.md §5` `IF-1`).
      site.state.constraints.set(constraintPairKey(held.addresses, held.id), held);
      // **DELIVER → THE ANSWER** (`PIN-2`): the overwrite arm's re-registration delivered at its own passing
      // close, so a fired body's throwable refuses the act here (`PIN-10`; `Q-13`).
      raiseListenerFailure(site.state);
      return held.identity;
      } finally {
        state.registrationDelivery = priorDelivery;
        closeCommit(instance, opened);
      }
    },
    /// `surface.md §2.12` item 2 (a): **`a.constraintOn(pair, constraint) -> undefined`** — the ENABLE half.
    /**
     * **`docs/specs/storeroom-js/surface.md §2.12` ITEM 2 (a): `constraintOn(pair, constraint) -> undefined` / `constraintOff(pair, constraint) ->
     * undefined` — THE TWO HALVES OF THE ONE TOGGLE, AND NEITHER STANDS IN THE KERNEL.**
     *
     * **THEIR THREE ANSWERS, AND THE TWO SHARED CLAUSES:**
     *   * **IDEMPOTENT SUCCESS WHERE THE PAIR ALREADY STANDS IN THE STATE IT ASKS FOR** (item 3's first answered
     *     question): `undefined`, the pair and its element EXACTLY as they stood, and NOTHING THROWN.
     *   * **THE SECOND POSITION IS REQUIRED AND IS A NO-OP ON EVERY SUCCESS** (`item 3`'s `constraintOn` row;
     *     `docs/specs/storeroom-js/surface.md §2.4` item 9 (f)'s method table: *"the third position is REQUIRED and is a no-op on success"*): a
     *     FUNCTION there is never refused on the pair's ground, the entry NEVER SUBSTITUTES ONE, and it is
     *     `entry.fn` — the element the entry carried — that is evaluated at the next write. **CARRIAGE IS
     *     PAIR-KEYED AND THE TOGGLE'S OWN ARGUMENTS DO NOT DECIDE IT.**
     *   * **AN OUTSIDE `pair` OR A SHORT ARITY TAKES `constraintSite`'s ONE `TypeError`**, and a WELL-FORMED PAIR
     *     THE ENTRY DOES NOT CARRY takes `constraintUncarried`'s (`A126`).
     */
    constraintOn(pair, constraint) {
      // **⟶ THE RECEIVER, FIRST AND BEFORE ANY READ OR EDIT** — the guard `addConstraint` now takes, taken
      // here for the same reason and in the same form (`constraintDetached`, `src/entry/constraints.mjs`).
      // **A DETACHED TOGGLE THREW THE CONSTRAINT METHODS' `TypeError` BEFORE THIS LINE EXISTED**, which is
      // neither the surface's one form nor a store code; it now refuses in the seven's one plain form and
      // moves nothing — no `openCommit`, no pair read, no `K-1`.
      constraintDetached(this);
      // **⟶ AND THE DELIVERY'S SET AT THE RE-ARM IS THE REPAIR'S OWN `triggered` TOO — `PIN-6` (ii), `D-125`
      // item `1`.** The re-registration's `K-1` reaches the same registration route and the same passing close, so
      // the channel speaks here for the same reason and reads the same value; **the set is `PIN-6` (ii)'s
      // *"THE STORE'S OWN `triggered`"***, one invocation per distinct handle, after the save and before this
      // act's `undefined`.
      const priorDelivery = state.registrationDelivery;
      state.registrationDelivery = 'triggered';
      state.listenerFailure = null;
      // **⟶ `§4.1`: `constraintOn` OPENS ONE — ENABLING.**
      const opened = openCommit(instance);
      try {
      const verb = 'constraintOn';
      const site = constraintSite(state, verb, arguments.length, pair, constraint);
      const entry = site.state.constraints.get(constraintPairKey(site.addresses, site.id));
      if (entry === undefined) constraintUncarried(verb, pair);
      if (entry.enabled !== true) {
        // **⟶ AND THIS ARM ADDS — `entry.fn`, THE ELEMENT THE ENTRY CARRIED, WHICH IS BEING ENABLED.** **THE
        // RULING'S CLAUSE, AT ITS OWN SITE: *"THE PROPOSAL MUST STATE THAT A TOGGLE AT A PAIR PURGES THE PAIR'S
        // OLD STORE ENTRIES, because that is what `no exceptions` means at this site"*** (`P: docs/pending.md ·
        // (O-3)` item (v), verbatim; `contract.md §2.3` item 7; `constraint-sites.md §1` rows 2–3).
        //
        // **⟶ AMENDED 2026-10-22 (`DEF-2026-10-20-F` landed; the architect's ruling) — THE QUOTED *"it is the
        // same rule for `constraintOn`/`constraintOff`, which reach the same `K-1`: their re-registration is a
        // purge-then-add too, and `constraintParked` is the new element added"* IS NOT TO BE READ AS A RULE ABOUT
        // BOTH ARMS, AND THIS SITE NO LONGER READS IT AS ONE.** **`(O-3)` item (v)'s SUBJECT is *"a constraint
        // written to an existing handle"* — the OVERWRITE/WRITE path, where a body genuinely REPLACES a body.**
        // **THE ENABLE ARM WRITES A BODY AND THUS LEGITIMATELY ADDS ONE — `entry.fn`, because the pair is
        // ENABLED; THE DISABLE ARM WRITES NOTHING, SO IT PURGES ONLY (`remove`) AND ADDS NOTHING** (ground 4;
        // `constraintOff`'s own amended note below). **Item (v)'s shared-route observation is a fact about
        // REACHABILITY — both arms DO reach `K-1` — and not an instruction to add on both.** **AND THE RULED
        // ASYMMETRY AT `§4.1`: this arm brackets at entry (`:4034`) and is table `1`, while `constraintOff`
        // brackets nowhere and is table `2`, so an identical nested `listen` here JOINS an extant commit and
        // there OPENED one from zero — which is why only the disable arm's copy was the defect.** **`constraintParked`
        // IS NOT ADDED BY EITHER TOGGLE: it remains the element a *disabled* pair's registry record carries for
        // ENUMERATION purposes, at `restoreHeldPair`'s refusal wake (`:5597`).**
        //
        // **⟶ AND THE PURGE THIS ARM USED TO TAKE IS GONE WITH THE DISABLE ARM'S REGISTRATION — A CONSEQUENCE THE
        // RULING DID NOT NAME AND THAT IS RECORDED HERE RATHER THAN DISCOVERED LATER.** The `remove` that stood
        // below was `K-6` against the pair's OWN standing row — **the very row the disable arm's `register` used
        // to leave behind. With the register half removed, a DISABLED pair stands NO kernel row at all** (ground
        // 3: `remove` is already the complete act), **so `K-6` refuses `KC-2` — *"no constraint pair answers to
        // …"* — and a re-enable would throw where `surface.md §2.12` item 3's clause 5 declares a toggle. THE
        // PURGE-THEN-ADD SPANS THE TWO HALVES NOW AND NOT ONE ARM:** `constraintOff` purges (its `remove`), and
        // `constraintOn` adds (`entry.fn` through `K-1`), **which is literally *"the old handle's entries are
        // purged before the new one is added"* (`(O-3)` item (i))**. **NOTHING IS UNPURGED BY ITS ABSENCE:** a
        // pair reaching this arm stands no store-side listener, since the only act that could have left one is
        // the disable, which no longer performs it. **AND WHERE ONE DOES STAND — the declared residue of a
        // REFUSED registration, which `restoreHeldPair` below writes back — `K-1`'s own idempotence arm is what
        // answers it** (`kernel-surface.md §2.1` item 1; `CC-7`: *"a second registration under the SAME pair
        // keeps the replaced registration's PLACE and replaces only its function"*), **so the pair is re-added
        // under its own identity either way.**
        //
        // **THE CHECK PRECEDES ALL OF IT, AS AT EVERY HELD-PAIR SITE** (`constraintSite` has already run: the
        // pair's shape, the id, the addresses' domain and the element's class), **and a refusal therefore
        // changes nothing.** **AND THE IDENTITY STANDS THROUGH THE CYCLE — the toggle is a TOGGLE and not a
        // removal** (`constraint-identity.md §3` item 3; `contract.md §5.6`'s `S-ID` family; `IF-5`).
        // **⟶ AND THE REFUSAL WAKE BELOW IS THIS ARM'S AND STAYS: THIS ARM DOES RE-REGISTER A BODY THROUGH
        // `K-1`, so a registration-time refusal is reachable here and its residue is the declared one**
        // (`docs/specs/storeroom-held-listener-identity/contract.md §2.3` item 7; `constraint-sites.md §1` rows
        // 2–3; `§4` item 2; `§2.1` item 1). **⟶ AND IT IS REACHABLE ON THIS ARM AND ON NO ARM OF `constraintOff`**
        // (`DEF-2026-10-20-F` consequence (i): a `remove`-only arm cannot refuse a re-registration, so the disable
        // arm's `try`/`catch` went with its loop — `:4113` onwards).
        let refusedAt = null;
        try {
          for (const address of entry.addresses) {
            // **THE ADDRESS THIS RE-REGISTRATION IS BEING MADE AT, KEPT FOR THE REFUSAL'S FOURTH MEMBER —
            // `D-77`** (the loop's own binding is out of scope in the `catch`).
            refusedAt = address;
            constraintsKernel().register(instance, address, entry.id, entry.fn);
          }
        } catch (refusal) {
          restoreHeldPair(site.state, instance, entry);
          // **`D-77`: the act refused is the re-registration at THIS address.**
          registrationCrossing(refusal, refusedAt);
        }
        entry.enabled = true;
        // **⟶ AND THE PAIR'S STATE ROW STANDS UNDER THE SAME PAIR IDENTITY** (`P: docs/pending.md · (O-3)`
        // item (iv)'s obligation; `(AA-2)`: *"Move the identity into the store"*, preserved *"equal to itself on
        // a second `addConstraint` at the SAME pair"*). **THE TOGGLE IS NOT A REMOVAL, so the pair is carried
        // UNDER THE SAME IDENTITY and the enumeration is unmoved** (`constraint-identity.md §3` item 3;
        // `§5` `IF-5`; `removal-members.md §3` item 3): *"`constraintOff` is a TOGGLE and not a removal: a
        // disabled pair is STILL CARRIED and STILL ENUMERATED"*.
        // **⟶ AMENDED 2026-10-22 (same ruling): this row is not written back *after a purge* — this arm purges
        // nothing now** (see the note above). The pair's record stands as it stood, which is what ``(AA-2)``'s
        // *"equal to itself"* asks for at a re-enable, and the enumeration it feeds is unmoved either way.
        site.state.constraints.set(constraintPairKey(entry.addresses, entry.id), entry);
      }
      // **DELIVER → THE ANSWER** (`PIN-2`): the re-registration's `K-1` delivered at its own passing close, so a
      // fired body's throwable refuses the TOGGLE here and this act never answers (`PIN-10`; `Q-13`; `Q-15`'s
      // *"the toggle refuses; the instance and every other pair stand"*).
      raiseListenerFailure(site.state);
      return undefined;
      } finally {
        state.registrationDelivery = priorDelivery;
        closeCommit(instance, opened);
      }
    },
    /// `surface.md §2.12` item 2 (a): **`a.constraintOff(pair, constraint) -> undefined`** — the DISABLE half.
    constraintOff(pair, constraint) {
      // **⟶ THE RECEIVER, FIRST AND BEFORE ANY READ OR EDIT** — `constraintOn`'s guard beside it, and the
      // reason is the same one: this member reached `K-6` off this factory's closure, so a detached call
      // would purge the pair's store-side entry. **IT REFUSES IN THE SEVEN'S ONE PLAIN FORM AND MOVES
      // NOTHING** (`constraintDetached`, `src/entry/constraints.mjs`).
      constraintDetached(this);
      const verb = 'constraintOff';
      const site = constraintSite(state, verb, arguments.length, pair, constraint);
      const entry = site.state.constraints.get(constraintPairKey(site.addresses, site.id));
      if (entry === undefined) constraintUncarried(verb, pair);
      if (entry.enabled !== false) {
        // **THE CHECK PRECEDES IT, AS AT EVERY HELD-PAIR SITE** (`constraintSite` has already run: the pair's
        // shape, the id, the addresses' domain and the element's class), **and a refusal therefore purges
        // nothing.** **AND THE IDENTITY STANDS THROUGH THE CYCLE — `constraintOff` is a TOGGLE and not a
        // removal** (`constraint-identity.md §3` item 3; `contract.md §5.6`'s `S-ID` family; `IF-5`).
        //
        // **⟶ AMENDED 2026-10-22 (`DEF-2026-10-20-F` landed; the architect's ruling at the store/kernel code
        // review) — THE DISABLE ARM PURGES ONLY (`remove`), AND ADDS NOTHING.** This block read *"THE TOGGLE IS A
        // PURGE-THEN-ADD TOO"*, on the ground that `(O-3)` item (v) applies *"the same rule for
        // `constraintOn`/`constraintOff`, which reach the same `K-1`"*. **THAT READING IS SUPERSEDED BY THE
        // RULING, WHICH IS VERBATIM: *"Remove the register half, `constraintOff` removes the constraint."***
        // **`(O-3)` item (v)'s SUBJECT is *"a constraint written to an existing handle"* — the OVERWRITE/WRITE
        // path, where a body genuinely REPLACES a body — AND THE DISABLE ARM WRITES NOTHING**, so it has nothing
        // to add; item (v)'s shared-route observation is a fact about REACHABILITY and not an instruction to add
        // on both arms (`DEF-2026-10-20-F` ground 4; `docs/defects.md`).
        //
        // **SO THE RULED FORM IS ONE ACT: `remove` (`K-6`), WHICH IS ALREADY THE COMPLETE ACT** (ground 3;
        // `contract.md §2.9` items 2–3). **THE PAIR'S IDENTITY AND ITS ENUMERATION SURVIVE THROUGH
        // `entry.enabled = false` AND THE STATE ROW BELOW — NOT THROUGH A STORE-SIDE LISTENER.** **THE DELETED
        // `register` LOOP WAS A DEFECT AND NOT A MANDATED BEHAVIOUR, ON THE RULING'S OWN MEASUREMENT:**
        // `constraintParked` is a fresh `() => true` (`:5514`), so the arm stood a body that PASSES ALWAYS in
        // the store's address slot for a disabled pair — **the mask is a passing function rather than an absent
        // one** — and `K-1` calls `store.listen(home, set)` UNCONDITIONALLY (`constraint-kernel.mjs:561`), **so a
        // table-`1` BRACKETING act happened inside a table-`2` verb's window**, falsifying
        // `finalizer-and-teardown.md §4.1` table `2`'s *"disabling cannot fire — nothing runs"* at the mechanism
        // level (grounds 1–2). **THE ASYMMETRY THAT MADE IT BITE:** `constraintOn` brackets at entry (`:4034`),
        // so its identical nested `listen` FINDS AN EXTANT COMMIT AND JOINS IT, while `constraintOff` takes none
        // and the same call OPENED FROM ZERO. **THE WITNESS IS `addon-adoption.test.mjs`'s COUNT WALK OVER ALL
        // THIRTEEN VERBS** (`test-cases.md` `F-8`), which is GREEN after this note and was RED before it.
        //
        // **AND `DEF-2026-10-20-F`'S CONSEQUENCE (i) IS SETTLED HERE — THE `try`/`catch` GOES WITH THE LOOP, it
        // is not kept as declared silence.** `restoreHeldPair`'s refusal wake is UNREACHABLE on this arm, because
        // **a `remove`-only arm cannot refuse a re-registration**; a `catch` left standing over an act the arm no
        // longer performs would claim to guard a body nothing can reach. **The one act that remains opens no
        // commit and reaches no `K-1`**, so there is no residue for a wake to put back. **`constraintParked`
        // REMAINS (`:5514`) AS THE ELEMENT A *DISABLED* PAIR'S REGISTRY RECORD CARRIES FOR ENUMERATION PURPOSES
        // — its one remaining registration site is `restoreHeldPair`'s refusal wake (`:5597`) — AND IT IS NO
        // LONGER REGISTERED AS A STORE LISTENER BY THIS ARM, NOR BY ANY SUCCESSFUL DISABLE.**
        constraintsKernel().remove(instance, { address: entry.addresses, id: entry.id });
        entry.enabled = false;
        // **⟶ AND THE PAIR'S STATE ROW IS WRITTEN BACK UNDER THE SAME PAIR IDENTITY** (`P: docs/pending.md ·
        // (O-3)` item (iv)'s obligation; `(AA-2)`: *"Move the identity into the store"*, preserved *"equal to
        // itself on a second `addConstraint` at the SAME pair"*). **THE TOGGLE IS NOT A REMOVAL, so the row
        // `K-6`'s `FORGET_PAIR` took is restored UNDER THE SAME IDENTITY and the enumeration is unmoved**
        // (`constraint-identity.md §3` item 3; `§5` `IF-5`; `removal-members.md §3` item 3): *"`constraintOff` is
        // a TOGGLE and not a removal: a disabled pair is STILL CARRIED and STILL ENUMERATED"*.
        // **⟶ AMENDED 2026-10-22 (`DEF-2026-10-20-F` consequence (ii), same ruling): THIS WRITE-BACK IS THE
        // WHOLE OF WHAT IS RESTORED, AND IT IS A *REGISTRY* RESTORATION AND NOT A RE-ADD OF A BODY.** **What a
        // disabled pair must retain is its IDENTITY and its ENUMERATION — a registry fact — and this row beside
        // `entry.enabled = false` above satisfies exactly that** (ground 3). **`enumerateConstraints` does not
        // consult `enabled` at all**, so the pair keeps appearing in `constraints()` with no store-side listener
        // anywhere (`:5653`; `surface.md §2.12` item 3 clause 5).
        site.state.constraints.set(constraintPairKey(entry.addresses, entry.id), entry);
      }
      return undefined;
    },
    /// **`surface.md §2.4` item 9 (f)'s `constraints` clause of 2026-10-17: `a.constraints() -> Array<{ address,
    /// id }>` — THE REGISTERED-PAIR READ, the thirteenth own member (`10 + 1 + 1 + 1 = 13` ✓; `PAR-JS-27`;
    /// `docs/specs/storeroom-js/surface.md §2.12` item 2-bis).** **THE RECEIVER IS THE STORE, THE CALL TAKES NO ARGUMENT (arity `0`) AND IT
    /// THROWS NOTHING** — there is no outside argument for the class test to refuse, and the call makes no
    /// store call, mints no code, appends no journal entry and changes no node. **It is NOT a named export of
    /// the entry** (`package.md §1.3` item 3; `docs/specs/storeroom-js/surface.md §2.9` item 1's `A127` clause, `11 → 1` ✓): it is reached
    /// through the factory's own product alone.
    constraints() {
      return enumerateConstraints(state);
    },
    // ⟶ MOVED 2026-10-18 (`RCA-8(g)`, gate-4 finding F-2): the wrapper's duplicate `removeListener` header stood here, above the free function's own doc block that `P-8` moved in below. Bytes: archive/p8-merge/2026-10-18/post-gate4/removeListener-wrapper-header.md. `contract.md §2.7` item 9 is the operative member set.
    /// **⟶ `removeListener(handle) -> undefined` — THE FIRST OF THE TWO NEW MEMBERS**
    /// (`contract.md §2.7` items 1–2; `removal-members.md §2`; `P: docs/pending.md · P-5`'s explicit-delete ruling).
    ///
    /// **IT REMOVES THE ENTRY WHOLE AND WITHDRAWS THE STORE'S HOME ENTRIES THE HANDLE NAMED** — *"IT REMOVES THE
    /// ENTRY WHOLE AND WITHDRAWS THE STORE'S HOME ENTRIES THE HANDLE NAMED"* — and **it is the ONLY route that
    /// removes an entry** (`contract.md §2.2` item 5 (c)). **NO `unlisten` IS ISSUED AND NO SEPARATE WITHDRAWAL
    /// VERB IS REACHED: the removal IS the purge, and the map entry's deletion follows it** (`removal-members.md
    /// §2` item 3).
    ///
    /// **SUCCESS IS THE NORMAL RETURN (`undefined`) AND THE FAIL IS THE THROW** (`P: docs/pending.md · P-5`'s
    /// `(R3)`, verbatim) — **and the throw is the DECLARED REVERSAL of `unlisten`'s no-op-success set**: every arm
    /// that is not a real removal FAILS, with a verbose message (`(R2)`, verbatim; `contract.md §2.7` item 5).
    /// **A REFUSAL CHANGES NOTHING**: all four structures stand as they stood (`removal-members.md §5`
    /// obligation (iii)).
    ///
    /// **AND IT IS NOT A PUBLIC MEMBER YET** — the product's own member set is where it is declared
    /// (`contract.md §2.7` item 9); this is its body, and the member is added below with the surface.
    /// **⟶ CORRECTED 2026-10-18 (`P-8` landed): the sentence above is SUPERSEDED — `removeListener` IS a public member of this object as of this date (`bindings/js/index.mjs`'s member list; `contract.md §2.7` item 9: the set is `14`), so *"added below with the surface"* describes a state that no longer holds.** **The dissolved claim is recorded, not silently dropped, because it was theory-of-record when the free function's body was authored.**
    removeListener(handle) {
      // **THE CLASS TEST IS THE SURFACE'S ONE THROWN FORM WITH `status` THE STORE'S `AddressMalformed`**
      // (`removal-members.md §6` item 1; `R-B4`, verbatim: *"`AddressMalformed` — the instance's domain is the
      // domain"*, so *"a present argument outside its domain"* is read as *"outside THIS INSTANCE'S domain"*).
      // **A WELL-FORMED STRING THE MAP DOES NOT CARRY IS THAT SAME ARM — the fabricated row** — and so is an
      // already-deleted handle (`contract.md §2.1` item 5's fourth column).
      if (!inDomainHandle(handle)) {
        boundaryReject(
          'AddressMalformed',
          targetSpelling(handle),
          `removeListener's first argument is ${classSpelling(handle)}, and a listener's handle is a non-empty `
            + 'string this caller spells',
        );
      }
      if (!state.registry.has(handle)) {
        boundaryReject(
          'AddressMalformed',
          targetSpelling(handle),
          `removeListener's first argument is '${handle}', and this instance holds no listener entry for it`,
        );
      }
      // ── THE SUCCESS ARM: THE ENTRY GONE WHOLE AND THE STORE'S ENTRIES WITHDRAWN ────────────────────────────
      // **THE ORDER IS THE FOUR REMOVALS' (`removal-members.md §4` item 2's `HL-DD-4`), read for a listener:**
      // (1) validate — above; (2) withdraw the store's home entries the handle named — through the store's own
      // purge; (3) delete the JS entry; (4) return `undefined`.
      carryRefusal(() => entryOf().removeListener.call(this, handleWire(handle)), [handleWire(handle)]);
      state.registry.delete(handle);
      state.home = state.home.filter((row) => row.handle !== handle);
      return undefined;
    },
    /// **⟶ `removeConstraint(pair) -> undefined` — THE SECOND OF THE TWO NEW MEMBERS**
    /// (`contract.md §2.7` item 3; `removal-members.md §3`; `P: docs/pending.md · P-5`'s `(R4)`, verbatim:
    /// *"removeConstraint REMOVES EVERYTHING — THE PAIR, ALL N ADDRESS ROWS, THE KERNEL'S REGISTRATION, AND THE
    /// STORE-SIDE HOME ENTRY"*).
    ///
    /// **IT IS A THIRD AND STRONGER OPERATION**: neither `constraintOff` (a TOGGLE that PURGES ONLY and keeps the
    /// pair CARRIED and ENUMERATED through its state row and `entry.enabled = false`) nor the kernel's
    /// `withdrawRegistration` (which leaves the store's home entry standing). **AND IT IS THE ONE ACT THAT DELETES
    /// AN IDENTITY** (`contract.md §2.6` item 3; `P: docs/pending.md · (AA-2)`, closing sentence).
    /// **⟶ AMENDED 2026-10-22 (`DEF-2026-10-20-F` landed; the architect's ruling): the parenthetical above read
    /// *"a TOGGLE re-registering a parked stub and keeping the pair carried"*. THAT IS SUPERSEDED — the disable
    /// arm registers NOTHING** (a `remove`-only arm; `constraintOff`'s own amended note). **The DISTINCTION this
    /// clause draws is unmoved: `constraintOff` keeps the pair's IDENTITY and its ENUMERATION and `removeConstraint`
    /// DELETES them, and what the disable arm no longer does is stand a `constraintParked` body in the store's
    /// address slot — which was never what made the pair carried.**
    ///
    /// **THE ORDER OF THE FOUR REMOVALS IS THIS CONTRACT'S DECLARED `HL-DD-4`** (`removal-members.md §4` item 2):
    /// **(1) VALIDATE the pair and the call's class; (2) WITHDRAW the store's home entries the pair's addresses
    /// hold, through `K-6`'s route; (3) DELETE the kernel's `pairs` row and its N address rows; (4) DELETE the JS
    /// ENTRY — `state.constraints`'s value, its identity included; (5) RETURN `undefined`.**
    /// **NO INTERMEDIATE STATE IS OBSERVABLE**: after any thrown arm the four structures stand as they stood, and
    /// after the success return all four are gone (`removal-members.md §4` item 4).
    ///
    /// **AND THE TWO REFUSAL FORMS ARE TOLD APART BY `status`'s PRESENCE AND NOTHING ELSE**: a PAIR-SHAPED
    /// outside value takes the constraint methods' `TypeError` with `status` ABSENT (`removal-members.md §6`
    /// item 2; `contract.md §2.7` item 6), while a WELL-FORMED pair this instance holds no row for takes the
    /// remove member's own thrown form with a verbose message (`contract.md §2.7` item 5; `removal-members.md §5`
    /// row 1).
    removeConstraint(pair) {
      // ═════════════════════════════════════════════════════════════════════════════════════════════════
      // **⟶ THE RECEIVER IS CONSULTED FIRST — A DETACHED `removeConstraint` DELETED A STANDING PAIR BEFORE
      // THIS LINE EXISTED** (measured 2026-10-26; `docs/guides/package-use.md §12.2): the pair's row left
      // `state.constraints`, its store-side entry was purged through `K-6`, and the call answered
      // `undefined`. **THE GUARD IS THE SEVEN STORE-REACHING VERBS' OWN AND ITS FORM IS THEIRS BYTE FOR BYTE**
      // (`constraintDetached`, `src/entry/constraints.mjs`) — **and it is taken BEFORE step 1's position
      // tests, which is what makes the atomicity of a refused call its POSITION and not its care.**
      // ═════════════════════════════════════════════════════════════════════════════════════════════════
      constraintDetached(this);
      // ── STEP 1: VALIDATE. ────────────────────────────────────────────────────────────────────────────────
      // **⟶ THIS BLOCK IS `removeConstraint`'S OWN, AND THE SENTENCE BELOW IS A CONTINUATION OF ITS SUBJECT:
      // ONE POSITION, THE PAIR — ITS `address` READ AT THE TWO DECLARED SPELLINGS AND AT NO THIRD** (`contract.md
      // §2.7` item 3; `PAR-HL-16`; `constraint-identity.md §6`'s pair table).
      // **THE PAIR'S SHAPE TEST IS THE CONSTRAINT METHODS' OWN — ONE THROWN `TypeError`, `status` ABSENT, the
      // call changing nothing** (`surface.md:1063` rule (ii), which governs *"THE THREE CONSTRAINT METHODS' EVERY
      // OUTSIDE VALUE"*; `contract.md §2.7` item 6; `constraint-sites.md §6` item 2). **IT IS TAKEN HERE RATHER
      // THAN THROUGH `constraintSite` BECAUSE THIS MEMBER HAS NO `constraint` POSITION** — its arity is ONE
      // (`removal-members.md §3` item 1; `PAR-HL-16`).
      if (arguments.length < 1 || !isPlainObjectValue(pair) || !Object.hasOwn(pair, 'address') || pair.address === undefined) {
        constraintRefuse(`${ARGUMENT_POSITION_FIRST} of \`removeConstraint\``, pair);
      }
      // **THE PAIR'S `address` IS READ AT THE TWO SPELLINGS THE CONTRACT DECLARES FOR THE CONSTRAINT'S PAIR AND
      // AT NO THIRD** (`constraint-identity.md §6`'s pair table, verbatim: *"`address`: THE ADDRESS SET the pair
      // was created with (`§4` item 3) — and, at the REGISTRATION act, a single address"*; `PAR-HL-8`;
      // `PAR-HL-16`).
      //
      // **⟶ AND THE OUTSIDE SET THIS POSITION REFUSES IS `PAR-HL-8`'S OWN EIGHT ROWS AND NO NINTH**, because
      // `PAR-HL-16`'s outside cell is *"every shape row of `PAR-HL-8`'s outside list, PLUS a well-formed pair the
      // entry does not carry"*: a non-object · a `null` · an object carrying no `address` · **an `address` outside
      // the store's domain** · an object carrying no `id` · a non-string `id` · an empty-string `id` · an ABSENT
      // pair. **THE DISCRIMINATOR IS THE MEMBER'S CLASS, READ ONCE** — an array whose FIRST member is an array is
      // the pair's SET; an array whose members are segments is the REGISTRATION ACT'S OWN single address. **THE
      // SECOND IS NOT `listen`'S REFUSED SET-POSITION CLASS** (`listen-verb.md §2.2` item 2 (vi)) **BUT THE
      // REGISTRATION FORM THIS PAIR WAS CREATED WITH**: the pair the caller hands to `removeConstraint` is the
      // pair it handed to `addConstraint`, and `addConstraint` admits that spelling (`PAR-HL-8`'s domain read with
      // `constraint-identity.md §6`'s registration clause) — so refusing it here would make a pair the caller
      // added unremovable, which `contract.md §3` `S-12` forbids.
      //
      // **AND AN ADDRESS OUTSIDE THE STORE'S DOMAIN IS THIS POSITION'S OUTSIDE VALUE, ANSWERED BY RULE (ii)'s
      // `TypeError`** (`contract.md §4` `F-7`; `removal-members.md §6` item 2: *"the constraint methods' `TypeError`,
      // `status` ABSENT"* — never the store's form, and never a raw host value), which is the SAME class of answer
      // `constraintSite` gives that value at the three constraint methods.
      const addresses = [];
      if (!isAdmittedArray(pair.address)) {
        constraintRefuse(`${ARGUMENT_POSITION_FIRST} of \`removeConstraint\``, pair);
      }
      if (pair.address.length > 0 && Array.isArray(pair.address[0])) {
        for (let i = 0; i < pair.address.length; i += 1) {
          const each = isAdmittedArray(pair.address[i]) ? constraintAddress(pair.address[i]) : null;
          if (each === null || typeof each === 'string') {
            constraintRefuse(`${ARGUMENT_POSITION_FIRST} of \`removeConstraint\``, pair);
          }
          appendOwn(addresses, each.s);
        }
      } else {
        const each = constraintAddress(pair.address);
        if (typeof each === 'string') {
          constraintRefuse(`${ARGUMENT_POSITION_FIRST} of \`removeConstraint\``, pair);
        }
        appendOwn(addresses, each.s);
      }
      if (!Object.hasOwn(pair, 'id')
        || pair.id === undefined
        || typeof pair.id !== 'string'
        || pair.id === '') {
        constraintRefuse(`${ARGUMENT_POSITION_FIRST} of \`removeConstraint\``, pair);
      }
      const entry = state.constraints.get(constraintPairKey(addresses, pair.id));
      if (entry === undefined) {
        // **A WELL-FORMED PAIR THIS INSTANCE HOLDS NO ROW FOR IS A THROW WITH A VERBOSE MESSAGE — and NOT a class
        // refusal**, because the value is inside every class domain and it is the ROW that is absent
        // (`contract.md §4` `F-8`; `removal-members.md §5` row 1: *"names the value and the reason"*).
        throw withEmptyLog(new TypeError(
          `the pair at the ${ARGUMENT_POSITION_FIRST} of \`removeConstraint\` is '${pair.id}' at `
            + `${JSON.stringify(addresses)}, and this instance holds no constraint pair there`,
        ));
      }
      // ── STEP 2–3: THE KERNEL'S ROW, ITS N ADDRESS ROWS, AND THE STORE'S HOME ENTRIES, THROUGH `K-6`. ─────
      // **THE CHAIN IS `removeConstraint → K-6 → removeListener → the store's purge`, AND IT HAS NO CYCLE**
      // (`contract.md §2.9` item 6; `remove-member.md §6` item 1). **`K-6`'S STORE-SIDE REFUSAL CROSSES
      // UNCONVERTED** (`contract.md §4` `F-13`), so this frame converts nothing.
      // **⟶ AMENDED 2026-10-22 (`DEF-2026-10-20-F` landed; the architect's ruling) — THE WITHDRAWAL IS REACHED
      // WHERE A REGISTRATION STANDS, AND IT IS THIS ACT'S OWN TWO FACTS THAT MAKE THAT THE WHOLE OF THE DECLARED
      // ANSWER.** **A DISABLED PAIR IS STILL CARRIED and this member is *"THE ONE ACT THAT DELETES AN
      // IDENTITY"*** (`contract.md §2.6` item 3; `docs/specs/storeroom-js/surface.md §2.12` item 3 clause 5:
      // *"the toggle is NOT a removal"*) — **so it MUST still succeed at a pair the disable left standing, and
      // `K-6` CANNOT BE ITS ROUTE THERE: the disable arm purges only, so no kernel row survives it to be found,
      // and `K-6` refuses `KC-2` for a pair it holds no row for** (`contract.md §4` `F-12`). **THE PURGE IS
      // THEREFORE GUARDED BY THE PAIR'S OWN POLARITY** (`withdrawStanding` below: `enabled === true` is exactly
      // *"a registration stands to be withdrawn"*), **and steps 3–4 — the address rows and the JS entry, its
      // IDENTITY included — are taken exactly as declared**: with no row there is nothing for step 3 to delete,
      // and step 4 deletes the entry and its identity either way. **A DISABLED PAIR'S REMOVAL IS THEREFORE A
      // COMPLETE REMOVAL, and `removeConstraint` keeps its declared answer at every pair it can name.**
      withdrawStanding(instance, entry);
      // ── STEP 4: THE JS ENTRY, ITS IDENTITY INCLUDED. ─────────────────────────────────────────────────────
      state.constraints.delete(constraintPairKey(entry.addresses, entry.id));
      return undefined;
    },
    /// `surface.md §2.4` item 5 (b): `register(handle, listener) -> undefined` — the OPAQUE handle a verb
    /// returned or the construction adopted, and ANY JS function. **It is NOT a named export of the entry**
    /// (`package.md §1.3` item 3): it is reached through the factory's own product alone.
    register(handle, listener) {
      return registerOn(state, handle, listener);
    },
    /// **⟶ `settle` IS REMOVED FROM THIS PRODUCT, 2026-10-18 — THE MEMBER SET IS TWELVE, `10 + 1 + 1 = 12`
    /// ✓** (`surface.md §2.4` item 9's `REMOVED-WHOLE` pointer and item 9 (f)'s clause of that date). **THE
    /// ARCHITECT'S RULING, VERBATIM: *"Settle is redundant because the kernel is always in the loop."*** **NO
    /// DRIVE MAY ASSERT A CALL OF IT FROM THIS DATE, ON ANY INSTANCE, FOR ANY ARGUMENT**: the member is not a
    /// member of the product, so a call reaches a property no clause of this unit declares. **AND THE DELIVERY
    /// IT ONCE MARSHALLED IS NOT LOST WITH IT**: it was never `settle`'s — it is `docs/specs/storeroom-js/surface.md §2.7` item `7`'s
    /// terminal-arm act, taken inside the kernel's own act, and this entry PERFORMS the one the kernel
    /// triggers. **The one member this factory does NOT expose and the kernel does NOT call from here.**
    ///
    /// **⟶ AND THE CHANNEL THAT MEMBER WAS IS REPLACED BY A SYMBOL-KEYED PROPERTY, NOT BY A NAMED MEMBER**
    /// (`TERMINAL_ARM` above): the kernel still reaches this entry at its terminal arm, and **the product's
    /// declared fourteen own members are UNMOVED** (`⟶ CORRECTED 2026-10-26`: this line printed `twelve`, the
    /// figure the `12 → 14` move of the held-listener-identity unit superseded on 2026-10-19; the operative
    /// figure is `index.d.ts`'s `StoreInstance` and `surface.md §2.4` item 9 (f)) because a symbol key is
    /// invisible to `Object.keys` and to `Object.getOwnPropertyNames` — the precedent `A117` (D6) declares and `docs/specs/storeroom-js/surface.md §2.11` clause 9 prints
    /// (*"a symbol-keyed own property is invisible to both"*). **IT IS NOT A MEMBER OF THE PRODUCT IN THE
    /// SENSE `docs/specs/storeroom-js/surface.md §2.4` item 9 (f) COUNTS**, and no cell that counts members can see it.
    [TERMINAL_ARM](record) {
      return terminalArm(state, record);
    },
    /// **`K-6`'s READ-MODEL CHANNEL** (`FORGET_PAIR` above): the kernel's own removal drops the pair's row
    /// from `state.constraints` after its own rows and the store's entries are gone, so the success arm leaves
    /// the enumeration short by one (`contract.md §3` `S-19`; `docs/specs/storeroom-held-listener-identity/contract.md §2.7` item 8). **NO MEMBER IS ADDED** to the
    /// product's declared fourteen — a symbol key is invisible to both enumerations (`A117` (D6)).
    [FORGET_PAIR](id) {
      for (const [key, entry] of state.constraints) {
        if (entry.id === id) state.constraints.delete(key);
      }
      return undefined;
    },
  };
  INSTANCES.set(instance, state);
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  // THE RECEIVER'S OWN PUBLICATION — `receiver-and-refusal.md §1` AND THE TABLE'S RETIREMENT (`§6`; `OWED-2`)
  //
  // **THE STRUCTURE CHOSEN, AND WHY** (`contract.md §7` leaves the table's FORM and its RETIREMENT MECHANISM
  // `OWED`; the requirement is decided and `P-SAS-5` drives it). **TWO PIECES, EACH NAMED FOR THE JOB IT DOES:**
  //
  //   1. **`STORE_INDEX` — A NON-ENUMERABLE OWN PROPERTY CARRYING THE INTEGER `storeCreate` MINTED.** It is
  //      the row the addon's own `instance_of` reads: element `0` of the receiver, read as a number. **A
  //      NON-ENUMERABLE OWN PROPERTY IS THE FORM CHOSEN BECAUSE IT IS INVISIBLE TO `Object.keys` AND TO
  //      `Object.getOwnPropertyNames`** — the same precedent `A117` (D6) declares for the symbol-keyed
  //      channels above — **so the product's declared member set is UNMOVED at fourteen** (`surface.md §2.4`
  //      item 9 (f); `⟶ CORRECTED 2026-10-26`: this line printed `twelve`, superseded by the held-listener-
  //      identity unit's `12 → 14` move of 2026-10-19) and no member-counting cell can see it. **AND A CLONED
  //      STORE OBJECT DOES NOT CARRY THE ROW** (`⟶ CORRECTED 2026-10-26`: this clause opened *"AND IT IS THE
  //      ROW A CLONED STORE OBJECT CARRIES TOO"*, which contradicted its own ground and its own conclusion),
  //      because `Object.assign`/spread copy own ENUMERABLE properties only and this row is published at
  //      `enumerable: false`: **a clone carries NO index and therefore resolves NO store**, which is the SAME
  //      one observable the detached call gets.
  //
  //   2. **A `FinalizationRegistry` REGISTERED ON THE STORE OBJECT, WHOSE CALLBACK RETIRES EXACTLY THAT
  //      OBJECT'S OWN ROW.** `§6`: *"the retirement removes EXACTLY ONE ENTRY — the freed instance's own —
  //      and NEVER THE TABLE."* The held value is the index ALONE and never the object (a strong reference
  //      would be the collection this mechanism exists to observe), and the callback removes THE ONE ROW THAT
  //      INDEX NAMES — so **a second store's entry cannot be touched**, which is the failure `P-SAS-5` names.
  //      **IT IS `FinalizationRegistry` RATHER THAN A NODE-API FINALIZER** because the store object is the
  //      package's own and the teardown must not race the sibling unit's declared mechanism (`§5`'s
  //      withdrawal of a `WeakMap` is about the RESOLUTION ROUTE and forbids no table).
  //
  // **AND A CALL ON A COLLECTED STORE NEEDS NO SECOND ARM**: once the row is retired the addon's
  // `INSTANCE_IDS` no longer holds the index, so the call refuses in THE ONE DECLARED FORM — the same
  // observable a detached call gets (`§3`: *"There is no second arm and no second observable."*)
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  // **THE CARRIER IS A SYMBOL KEY AND NOTHING ELSE, AND THAT IS FORCED RATHER THAN PREFERRED.** The addon
  // reads this row through `Symbol.for('provident-storeroom.storeIndex')` (`receiver-and-refusal.md §1`),
  // and **a symbol key is the only form the clause's carrier may take**: the product's declared member set
  // is asserted at EXACTLY fourteen own members read through `Object.getOwnPropertyNames`
  // (`surface.md §2.4` item 9 (f)), and **that read COUNTS a string key AND a numeric index alike** — so
  // publishing the row at element `0` moved the set `14 → 15`, which is `convenience.test.mjs`'s cell and
  // is not this unit's to change. **A SYMBOL KEY IS INVISIBLE TO `Object.keys` AND TO
  // `Object.getOwnPropertyNames` BOTH**, the precedent `A117` (D6) already declares for this package's own
  // symbol-keyed channels, so the member set is unmoved and the cell is green on a correct landing.
  //
  // **AND IT IS `Symbol.for` RATHER THAN AN IDENTITY SYMBOL BECAUSE THE TWO SIDES NEVER SHARE AN OBJECT**:
  // this file writes the key and the Rust layer reads it, and a registered symbol is the only spelling both
  // can name without one holding the other's reference. **⟶ CORRECTED 2026-10-25 (`strata` L1 e2e pass,
  // `role_test_writer`): this sentence read *"a cloned store object STILL CARRIES IT (a symbol-keyed own
  // property survives `Object.assign` and spread), so a clone resolves the SAME store"* — AND IT IS FALSE OF
  // BOTH HALVES. The row is published by the `Object.defineProperty` below at `enumerable: false`, and
  // `Object.assign` and object spread copy OWN ENUMERABLE properties ONLY: SO A CLONE CARRIES NO INDEX AND
  // NO SLOT, AND A CLONE RESOLVES NO STORE.** **That is the SAME one observable a detached call gets, which
  // is what item 1 of this block already declares above (`:1233`).** **The reading this sentence cited
  // (`receiver-and-refusal.md §5` — *"a deliberately re-bound receiver is still a receiver"*) governs a
  // RE-BOUND receiver that still carries the row, and it never governed a CLONE, which carries nothing to
  // re-bind: the receiver names the store and rebinding is unsupported breaking behaviour the package owes
  // no guard for.**
  Object.defineProperty(instance, STORE_INDEX, { value: id, enumerable: false, writable: false, configurable: false });
  state.receiver = instance;
  // **THE ROW IS REGISTERED FOR RETIREMENT IN THE SAME ACT THAT PUBLISHES IT**, so a store cannot be
  // published without a retirement and the two cannot drift (`§6`: *"retired in the same act that frees the
  // store"*). **⟶ AND THE HELD VALUE IS NOW THE INTEGER ITSELF, NOT A CLOSURE — 2026-11-19.** **WHAT STOOD
  // HERE WAS `register(instance, () => { INSTANCES.delete(instance); })`, AND IT WAS WRONG TWICE AT ONCE**:
  // the held value CLOSED OVER `instance`, so it strongly referenced its own target and **the callback could
  // never fire** (the sentence beside it claimed *"NO REFERENCE TO THE STORE OBJECT IS HELD"* while the code
  // held one); **and what it did when it did fire was delete the package's own `WeakMap` row** — an entry that
  // a collected key has already left, since a `WeakMap`'s entry is not reachable once its key is collected.
  // **NOTHING WAS SAID TO THE ADDON, SO THE STORE STAYED IN ITS `INSTANCES` TABLE FOR THE PROCESS'S LIFE**
  // (`facade.rs`'s `storeRelease` docblock measures that at ~18–21 KB per construct-and-drop, linear).
  //
  // **SO THE HELD VALUE IS `id` — A NUMBER — AND THE CALLBACK IS `state.mjs`'s `STORE_RETIREMENT` ITSELF**,
  // which is where the release is applied and where the finalizer's guard already stood. **THE CALLBACK TAKES
  // NO SCAN, NAMES NO OTHER ROW AND CANNOT REACH THE TABLE AS A WHOLE** (the requirement `§6` states and the
  // failure `P-SAS-5` catches): it is handed one integer and releases that one row. **A `WeakMap` ENTRY NEEDS
  // NO DELETE FOR THE RETIREMENT'S OWN REASON** — the entry is gone with its key — so the package loses
  // nothing by not naming `INSTANCES` here, and **it gains the addon's row being emptied in the same act**.
  STORE_RETIREMENT.register(instance, id);
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  // **⟶ AND `D-99`'S INTERNAL ROUTE, INSTALLED HERE AND NOT WITH THE OTHER TWO CHANNELS — 2026-11-01
  // (`C-17` (iv), §9.2).** **THE INSTALL SITE IS `state.receiver = instance`'S NEIGHBOURHOOD AND NOT `:1693`'S,
  // AND THE REASON IS A BYTE: THE CONSTRUCTION'S BATCH ARMING WALK BELOW REACHES `K-1` BEFORE
  // `installRegistrationSeam` RUNS**, so a channel installed there would leave the construction's own arming walk
  // as **the one kernel registration still passing through the caller's wrapper** — i.e. still through `B-6`,
  // which is the test `D-99`'s ANSWERED clause says the kernel's act does not pass at all.
  //
  // **THE LATER SITE'S PRINTED REASON DOES NOT REACH THIS CHANNEL**: `installAttemptSeam` is installed after the
  // batch *"so a `listen` the construction itself performs is not counted as a commit the caller opened"* — **a
  // fact about the ATTEMPT COUNT, and this route opens no commit** (`C-17` (v)).
  //
  // **IT CHANGES NO ORDER OF ACTS**: the batch still arms `cfg.constraints` first and `cfg.listeners` are still
  // applied afterwards through `listen` (`C-15`, unmoved), because installing a channel is not an act. **AND THE
  // CHANNEL ADDS NO MEMBER** — `Symbol.for`-keyed and `enumerable: false`, so the product's declared FOURTEEN own
  // members are unmoved (`A117` (D6)), exactly as the channels beside it.
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  installListenRoute(instance, state);
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  // **⟶ AND THE REGISTRATION'S OWN SAVE CHANNEL, INSTALLED HERE FOR THE SAME MEASURED REASON — `D-106` ARM 1,
  // 2026-11-02.** **THE REGISTRATION'S CLOSE OWES A SAVE THE TERMINAL ARM NEVER PERFORMS**, and this is the
  // channel it names the last `file`-tier op its route landed to (`delivery.mjs`'s `installRegistrationSave`,
  // whose body is the SAME `commitFile` frame the terminal arm calls — one save path, two callers).
  //
  // **THE INSTALL SITE IS THIS NEIGHBOURHOOD AND NOT `:1709`/`:1715`'S, AND THE REASON IS THE SAME BYTE THE CLAUSE
  // ABOVE PRINTS**: the construction's batch arming walk below reaches `K-1` BEFORE either of those two seams
  // runs, so a save channel installed there would leave a `storeCreate` carrying `cfg.constraints` — and a boot
  // carrying them — with no route to the save at all. **IT CHANGES NO ORDER OF ACTS AND ADDS NO MEMBER**:
  // `Symbol.for`-keyed and `enumerable: false`, so the product's declared FOURTEEN own members are unmoved
  // (`A117` (D6)).
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  installRegistrationSave(instance, state);
  // **⟶ AND THE REGISTRATION INSTANT'S DELIVERY CHANNEL, INSTALLED HERE FOR THE SAME MEASURED REASON —
  // `D-125` item `1`, `PIN-2`, 2026-11-06.** It is the channel the registration's PASSING close reaches with the
  // watched sets its repair's writes fired (`delivery.mjs`'s `installRegistrationDelivery`, whose loop is
  // `deliver`'s own); **it is silent while the construction is the act in hand** — the creation and the boot
  // deliver `PIN-6` (i)'s own set at their own seat below — and it speaks at `addConstraint` and at a re-arm.
  // **IT CHANGES NO ORDER OF ACTS AND ADDS NO MEMBER**: `Symbol.for`-keyed and `enumerable: false`, so the
  // product's own members are unmoved (`A117` (D6)), exactly as the three channels beside it.
  installRegistrationDelivery(instance, state);
  // **⟶ `docs/specs/storeroom-js/surface.md §2.12` ITEM 1 CLAUSE (b): `storeCreate` REGISTERS EACH OF `cfg.constraints`' ELEMENTS THAT CARRIES
  // ITS OWN FUNCTION AT `K-1`, AT THE INSTANCE IT IS CONSTRUCTING** — the SAME call the ADD route makes, so
  // a batch-populated pair is a pair the entry carries on the same footing (`docs/specs/storeroom-js/surface.md §2.12` item 3's preamble clause
  // (a)). **⟶ AMENDED 2026-10-24 (`D-26` item 4; `D-27` item 1): EVERY BATCH ELEMENT IS CARRIED AND ITS
  // FUNCTION IS ARMED — the *"well-formed pair carrying no function"* state this loop once skipped with a
  // silent `continue` HAS NO PRODUCER ON THIS ROUTE, because step 2 refused it before the create.** **THE
  // SILENT DROP IS DELETED, NOT MOVED**: a caller who supplied a function and got an unarmed pair was told
  // nothing, which is the shape this project keeps filing (`D-26` item 1 calls it *"a DEFECT and not a
  // design"*).
  //
  // **AND THE LIST ARMED HERE IS `batch` — THE ONE STEP 2 ALREADY WALKED, CHECKED AND ANSWERED**, so no
  // element is re-read off the caller's array and no second validation decides a second time.
  //
  // **⟶ AND THIS SITE TAKES THE THREE-STATE REGISTRATION TOO** (`docs/specs/storeroom-js/surface.md §2.12` item 3's clause of 2026-10-16
  // at its `A135` (3) mark; `docs/specs/storeroom-native/contract.md §7.3` (b)). **THE BATCH ROUTE AND THE
  // ADD ROUTE REACH THE SAME `K-1`**, so a batch element the current state violates — with no repair
  // standing, or with one that does not resolve it — refuses the CONSTRUCTION in this surface's one
  // failure form, exactly as the ADD route refuses the call. **THE STATE 3 SUCCESS ARM IS THE ONE THAT
  // MOVES THE STORE**: the repair's edit stands, the registration stands, and the construction returns
  // its instance with no log crossing (`3-bis` (c)).
  //
  // **⟶ AND THE FIRST POSITION IS THE DECODED SEGMENT LIST AND NEVER THE ENCODER'S CARRIER — CORRECTED
  // 2026-10-18, AND THIS IS THE WHOLE OF THE DEFECT.** `constraintAddress` answers `{k:'L', s:[…]}` — a
  // CARRIER (`§1.5`'s segment array as `encodeAddress` declares it) — while `carryConstraint` hands its
  // `addresses` to `K-1`'s `inDomainAddress`, which admits A LIST OF SEGMENTS AND NOTHING ELSE. **SO THE
  // CARRIER IS READ BACK TO ITS SEGMENTS HERE** (`batch`'s `addresses` is already that list) and no new
  // position, no new code and no new failure form is minted: the pair is its ONE-member set
  // (`constraint-identity.md §6`'s pair table — a single address at the REGISTRATION act).
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  // **⟶ THE SWEEP — `D-123` ITEM `1`, `D-124` ITEM `1`, `D-125` ITEMS `3`–`4`; `PIN-3`, `PIN-4`, `PIN-5`.**
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  //
  // **THE CARRY, THEN THE ROUNDS: EVERY ADMITTED PAIR IS CARRIED ONCE AND THEN ASKED AGAIN, ROUND BY ROUND,
  // UNTIL A ROUND LANDS NO REPAIR** (`PIN-4` (i)–(iv)). **A round asks every admitted pair AT MOST ONCE**, and it
  // asks it **through the registration route's own `carryConstraint`** — the same act the carry takes, at the same
  // address, with the pair's own body — so **no attempt, no budget member and no `AttemptRef` is minted**: a
  // construction has no attempt to count restarts in (`D-124` item `1`: *"THE SWEEP INHERITS THE MARKER AND NOT
  // THE BUDGET"*).
  //
  // **THE SWEEP'S WHOLE NEW STATE IS ONE APPLIED-REPAIR BIT PER ADMITTED PAIR, AND IT IS THESE `markers` ROWS**
  // (`PIN-4`: *"the applied-repair bit per admitted pair is the sweep's whole new state"*; `PIN-14` (i)). It is
  // **NOT a member**: nothing is minted on the instance, on a record, on an op or on the kernel, and the bits are
  // local to this construction and gone when it answers.
  //
  // **⟶ AND `sweep` IS THE ONE OBJECT THAT MAKES *"GONE WHEN IT ANSWERS"* TRUE OF THE GUARD ITSELF — GATE 4's
  // DEFECT 1, CLOSED.** `sweepGuarded` installs a wrapper as the pair's element AND as the body the kernel's pass
  // asks (`carryConstraint`'s `entry.fn`, `kernel-attempt.mjs`'s `pair.constraint`), so **the wrapper cannot be
  // un-installed when the sweep ends**: re-registering the original body would ASK the body again at the state the
  // sweep left, which can land a second repair and is therefore a second act and not a restoration. **THE SCOPE IS
  // THEREFORE THE DEVICE**: this object is local to the construction, the wrapper consults it before it reads
  // anything of the outcome, and it is cleared the instant the sweep's last round ends (below) — so **from that
  // byte on the wrapper is a transparent identity over the caller's own body, and a pair that repaired inside the
  // construction keeps its `repair` on every later refusal for the life of the instance.** **NO MEMBER IS MINTED**:
  // it is a local row, exactly as the bits are.
  const sweep = { live: true };
  //
  // **THE TERMINATOR IS ARITHMETIC AND NOT BUDGETARY** (`D-124` item `1`): every round that continues the sweep
  // lands at least one repair, no pair repairs twice, so the repairs number at most the admitted pairs and the
  // first round that lands none ends the sweep. **NO ROUND CAP IS MINTED AND NO COUNT IS COUNTED** — `PIN-4`'s
  // `THREE` and `D-42`'s restart budget are RETIRED for this act, and no cell of this unit prints a round.
  //
  // **AND THE THREE REFUSING ARMS, EACH AT ITS OWN MEMBER:**
  //   * **THE CYCLE** (`D-125` item `4`; `PIN-4` (ii)) — a pair asked again that WOULD REPAIR AGAIN. Inside one
  //     registration call it is the re-run's own arm (`kernel-registration.mjs`'s `CYCLE_ARM`, rank `20`); across
  //     rounds it is `sweepGuarded`'s suppression below, whose rank `19` verdict this frame converts, because
  //     **`a pair's second repair attempt is an inconsistent result and refuses at rank `20`*** — the pair's
  //     repair is NOT performed a second time and no save reaches the bytes.
  //   * **THE POST-ROUND INCONSISTENCY** (`PIN-5`) — a pair that refuses in a round AFTER the first: the rounds
  //     have ended on a register that still violates a carried pair, and *"the construction **throws instead of
  //     returning an instance**"*. It crosses rank `20` `ConstraintPassRefused` and **no member is minted for
  //     it** (its trigger is arm-neutral by its own row, `contract.md:4652`).
  //   * **THE PAIR'S OWN FIRST VERDICT** — a refusal in the CARRY, or in the first round, is the registration
  //     instant's own and keeps rank `19` `ConstraintRefusedAtRegistration` (`PIN-11`: both ranks carry a
  //     constraints subject, and the shipped arm does not move).
  //
  // **A SKIPPED PAIR IS STILL SKIPPED** (`D-90`'s rule read THROUGH `D-123` item 1): `pairApplication` is asked
  // before the body at every one of these asks, so a pair whose parent does not resolve is passed over in the
  // carry and in every round, is not a refusal, and is still named by `constraints()` (`PIN-14` (ii) freezes
  // `kernel-registration.mjs`'s skip by name).
  //
  // **THE SWEEP IS THE CREATION'S AND THE BOOT'S ALONE** (`D-125` item 3): `addConstraint` and a re-arm keep the
  // registration instant's own single-pair scope, so no round runs at either of them.
  const markers = [];
  for (let i = 0; i < batch.length; i += 1) appendOwn(markers, { applied: false, cycled: false });
  let roundIndex = 0;
  let landedInRound = 0;
  do {
    landedInRound = 0;
    for (let i = 0; i < batch.length; i += 1) {
      const marker = markers[i];
      const appliedBefore = marker.applied;
      // **A PAIR THAT ALREADY LANDED ITS ONE REPAIR IS ASKED AGAIN AND ITS SECOND REPAIR IS NOT ATTEMPTED**
      // (`PIN-4` (i), (ii)): the guard suppresses it, the registration refuses without repairing, and the
      // conversion below makes that rank `20` — *"a cycle is an inconsistent result"* (`D-125` item 4).
      // **IN THE CARRY ITSELF THE GUARD NEVER SUPPRESSES** (`roundIndex` `0`), so the re-run's own cycle arm is
      // the kernel's and the shipped `KC` reading of every other refusing arm is unmoved.
      const guarded = sweepGuarded(batch[i].constraint, marker, sweep, roundIndex > 0 && appliedBefore === true);
      try {
        carryConstraint(state, instance, batch[i].addresses, batch[i].id, guarded);
      } catch (refusal) {
        // **A LATER ROUND'S RANK-`19` VERDICT IS THE SWEEP'S POST-ROUND INCONSISTENCY AND CROSSES AT RANK `20`**
        // (`PIN-5`); every other refusal — the carry's own, a body that threw (rank `18`), a store code — keeps
        // its own member and its own form.
        if (roundIndex > 0 && ownValue(refusal, 'status') === 'ConstraintRefusedAtRegistration') {
          boundaryReject(
            'ConstraintPassRefused',
            spellAddressBare(batch[i].addresses[0]),
            marker.cycled === true
              ? 'the pair had already landed its one repair and would repair a second time, and a pair may land AT MOST ONE REPAIR in a construction'
              : 'the sweep ended on a register that still violates a carried pair, and the construction may not return an instance whose register still violates one of them',
            'constraints',
          );
        }
        // **`D-77`: the batch element's own address — the construction's registration act is at it.**
        // **⟶ AND THE FILE THIS CONSTRUCTION CREATED IS REMOVED AT NO LINE HERE — MOVED 2026-11-17, NOT DROPPED**
        // (`D-198` item 1). An `undo()` at this byte stood AFTER the rank-`20` conversion above, **which throws,
        // so it was DEAD CODE on exactly the arm it most obviously should cover** (`CSW-20`/`CSW-19` measured
        // the created file standing), and it covered no arm outside this `catch` at all (the rank-`21` delivery
        // seat measured the same). **The removal is now `storeCreate`'s frame's**, reached by every refusal that
        // leaves the construction and by nothing else, and the guard's own `existed` bound is untouched there.
        registrationCrossing(refusal, batch[i].addresses[0]);
      }
      if (marker.applied === true && appliedBefore === false) landedInRound += 1;
    }
    roundIndex += 1;
  } while (landedInRound > 0);
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  // **⟶ AND THE SWEEP'S SCOPE ENDS HERE — ITS LAST ROUND HAS ANSWERED AND THE GUARD BECOMES THE CALLER'S
  // BODY — GATE 4's DEFECT 1, CLOSED AT ITS OWN BYTE.**
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  //
  // **WHY THIS LINE IS THE FIX AND NOT A TIDY-UP.** The wrapper this loop installed stands in the entry
  // (`entry.fn`) and in the kernel's pair row, so it is the body EVERY later instant asks — the pass over a
  // caller's `write`, a `delete`, a `rollback`'s judgement and a re-arm. **A wrapper left suppressing would strip
  // the `repair` from that pair's every later refusal, silently, for the life of the instance, and only a
  // re-`addConstraint` would restore it** — measured: a construction whose pair repaired, then an ordinary
  // `write` at its address, refused at rank `20` with the repair never run. **THE MARKER IS CONSTRUCTION-SCOPED
  // AND THIS IS WHERE THE CONSTRUCTION'S PART OF IT ENDS**: `sweep.live` is cleared the instant the sweep has
  // nothing left to ask — before the listeners are applied, before the delivery and before the answer — so the
  // suppression is consulted ONLY while the sweep is the act in hand, and the pair's every later refusal runs its
  // repair as its own body made it. **NO MEMBER MOVES AND NO ARM MOVES**: the bits, the three refusing arms and
  // every rank above are the bytes they were.
  sweep.live = false;
  // **⟶ AND THE CONSTRUCTION'S OWN ADOPTION ENTERS THE PACKAGE'S HOME MIRROR** (`docs/specs/storeroom-js/surface.md §2.4` item 7 (b)'s dated
  // narrowing reads TWO lawful duplicate states, and the ONE-ADDRESS one is `DD-39`'s CONSTRUCTION duplicate;
  // `src/store.rs`'s own `adopt` keeps BOTH entries under one address and pushes the token's index entry for
  // each). **THE MIRROR IS THE HOME'S OWN SHAPE AND NOT A SECOND DECISION**: an accepted entry's handle is
  // adopted VERBATIM, in the caller's own spelling order ACROSS addresses and the bucket's own order WITHIN
  // one — which is the order `DD-42` clause (2)'s *"FIRST match"* is defined by. **A REJECTED ARRAY ADMITS
  // NOTHING** (`src/args.rs`), so a listeners list the store refused never reaches `storeCreate`'s return and
  // no mirror entry is written for it.
  //
  // **⟶ AND ONE ENTRY IS PUSHED PER ADOPTED ELEMENT, WITH NO `some(key)` TEST HERE — CORRECTED 2026-10-17**
  // (`docs/specs/storeroom-js/surface.md §2.4` item 7 (a) item 3; rules 1, 3 and 4 with `DD-39`'s *"both entries are KEPT"*): the store's own
  // population calls `adopt` for EVERY admitted element, and two elements at ONE address stay TWO store
  // entries (`src/store.rs`'s bucket, whose `first_at` answers the bucket's FIRST). **SO A PER-KEY DEDUPE
  // HERE WOULD BE A SECOND DECISION THE STORE NEVER TAKES and the mirror would hold fewer entries than the
  // home** — the `-1` absence route below is what that divergence breaks. **THE PREDICATE IS THE ONE THE
  // STORE'S OWN ADMISSION AGREES WITH** (`isLawfulListenerElement`): a `cfg.listeners` array that reached
  // this line was admitted WHOLE by `encodeListeners`, the facade and `src/args.rs`, so a lawful element is
  // pushed and the two sides' element counts are the same number.
  //
  // **⟶ AND THE BOOT ROUTE GOES THROUGH THE SAME VERB — *"Boot goes through listen()"*** (`P: docs/pending.md ·
  // P-5`, the boot ruling, verbatim; `contract.md §2.2` item 8; `listen-verb.md §6`). **THE CONSTRUCTION'S
  // `listeners[]` ELEMENTS ARE APPLIED BY CALLING THE SAME `listen(handle, addresses)` THE CALLER WOULD CALL**,
  // so every adopted handle gets its map entry with `off` set exactly as a runtime `listen` does. **THAT
  // CLOSES THE REACHABLE STATE `(off=false, fn=—)` this block once produced by pushing into `state.home`
  // directly** (`P: docs/pending.md · P-5`, the boot ruling's own ground), and it REPLACES `DD-39`'s
  // verbatim-adoption rule rather than re-reading it (`(ii)`, verbatim).
  //
  // **WHAT SURVIVES, EACH NAMED SO IT IS NOT READ AS MOVING WITH `DD-39`:** the construction still admits
  // `listeners` WHOLE — a refused element refuses the construction, exactly as today (`encodListeners` and
  // `src/args.rs`, which this route does not reach); `surface.md:2118`'s *"A REJECTED ARRAY ADMITS NOTHING"*
  // survives; and **the mirror holds N rows `{key, handle}` when ONE handle arrives at N addresses** (`(iv)`,
  // verbatim) — which is why this loop calls the verb once per ELEMENT, an element carrying ONE address
  // (`(v)`: *"a `listeners[]` element carries ONE `address` and not a set"*).
  // **⟶ AND THE GATE IS THE CARRIER PREDICATE, NOT THE DATA ONE — `AN-52`, 2026-12-03 (`D-167`).** `cfg` is a
  // carrier: on the WASM arm `isPlainObjectValue` asks the `structuredClone` probe, which throws for every `cfg`
  // carrying a listener function, so that predicate skipped this walk whole and the adopted listeners were inert
  // (`triggered` named the handle and the registry had no body). `isPlainObjectCarrier` is the question this gate
  // is actually asking, exactly as `encodeConfig`'s own `cfg` gate asks it.
  if (isPlainObjectCarrier(cfg) && isAdmittedArray(cfg.listeners) && arrayClass(cfg.listeners) !== 'class') {
    // **⟶ AND THE SET IS ACCUMULATED PER HANDLE BEFORE THE VERB IS CALLED, WHICH IS WHAT MAKES THE BOOT
    // PRODUCE THE STATE THE RULING REQUIRES: *"the mirror holding N rows `{key, handle}` when one handle
    // arrives at N addresses"*** (`P: docs/pending.md · P-5`, the boot ruling's item (iv), verbatim;
    // `contract.md §2.2` item 8; `PAR-HL-24`'s observable).
    //
    // **THE REASON IT MUST ACCUMULATE AND NOT SIMPLY LOOP IS `(R1)`'S**: a `listen` is a SET ASSIGNMENT and
    // the second act PURGES the first (`P: docs/pending.md · (R1)`, verbatim: *"S1 gets purged wholesale"*),
    // so N successive one-address acts would leave the handle standing at the LAST address alone. **THE BOOT'S
    // ELEMENTS ARE NOT N SUCCESSIVE ACTS — they are the caller's ONE spelling of a handle at N addresses**, and
    // the verb they are applied through is the same verb the caller calls, with the whole set.
    //
    // **AND THE ORDER IS THE CALLER'S OWN**: the handles are taken in the order `listeners[]` first names them,
    // and each handle's addresses in the order the array names them — an order NO clause asserts and none is
    // claimed here (`DD-22`: a drive compares sets, never sequences).
    // **⟶ AND THE ACCUMULATION IS MADE OF LOCAL ARRAYS READ BY INDEX FROM 2026-10-24** (`contract.md §2.1`'s
    // clause of this date on `F8-2`, items `(2a)`, `(2b)` and `(2c)`, and item `(2b)`'s row `64`; arm `(xix)`,
    // cell `JC-TC-65`): the as-built seeding used `new Map()` — lawful to ALLOCATE by item `(1d)(iv)`, and its
    // `get`/`set` were not — `for (const entry of cfg.listeners)` and `for (const [handle, set] of byHandle)`,
    // whose pair destructuring is a third iterator, and `set.push(entry.address)`. **A skipping iterator made the
    // construction's DECLARED SEEDING silently register nothing while `storeCreate` returned an instance whose
    // mirror was empty, and a no-op `get`/`set`/`push` did the same with a success report.** The order is the one
    // the comment above declares and no clause asserts: the handles in the order `listeners[]` first names them,
    // and each handle's addresses in the order the array names them.
    //
    // **⟶ AND THE LIST IT WALKS IS `adopted` — STEP `2`'S OWN ANSWER — AND THE BODY IS ARMED BESIDE THE ADDRESSES,
    // `PIN-8`, 2026-11-06.** The bytes this replaced re-read `cfg.listeners` and re-took `isLawfulListenerElement`
    // per element; **the walk is now the one step 2 already took**, so no element is read off the caller's array
    // twice and no second admission decides a second time (the shape `admittedConstraintBatch`'s own arming walk
    // takes). **`listen` WRITES THE STORE-SIDE ENTRY AND THE RESERVATION, AND `register` ARMS THE FUNCTION INTO
    // THIS INSTANCE'S REGISTRY** — `docs/specs/storeroom-js/surface.md §2.4` rule 2's replacement rule, so an
    // element a later one supersedes under the same handle leaves the LAST body standing — **and it is the same
    // two acts a caller performs at the boot ruling's own command (*"Boot goes through listen()"*), in the same
    // order.** **NO MEMBER IS MINTED AND THE MIRROR'S ROWS ARE THE SAME ROWS**: `register` sets `off` false and
    // the function, and adds no row.
    const handles = [];
    const addressSets = [];
    for (let i = 0; i < adopted.length; i += 1) {
      const entry = adopted[i];
      let at = -1;
      for (let h = 0; h < handles.length; h += 1) {
        if (handles[h] === entry.handle) {
          at = h;
          break;
        }
      }
      if (at === -1) {
        appendOwn(handles, entry.handle);
        appendOwn(addressSets, [entry.address]);
      } else {
        appendOwn(addressSets[at], entry.address);
      }
    }
    for (let h = 0; h < handles.length; h += 1) {
      instance.listen(handles[h], addressSets[h]);
    }
    // **THE SUBSTANCE, ARMED FROM THE INSTANT THE INSTANCE EXISTS** (`PIN-8`; `D-123` item `2`: *"THE PACKAGE
    // ARMS THE SUBSTANCE"*). **ONE `register` PER ADOPTED HANDLE, AFTER ITS `listen`** — so the entry it replaces
    // is the reservation that `listen` just wrote, exactly as a caller's own two acts do. **WHERE ONE HANDLE IS
    // ADOPTED BY SEVERAL ELEMENTS THE LAST BODY WINS**, which is `register`'s own replacement rule (`§2.4` rule
    // 2: *"one handle, one function — the previous entry is REPLACED"*), and the walk that finds it is a local
    // index loop like every other read of this list.
    for (let h = 0; h < handles.length; h += 1) {
      let body;
      for (let i = 0; i < adopted.length; i += 1) {
        if (adopted[i].handle === handles[h]) body = adopted[i].listener;
      }
      if (typeof body === 'function') instance.register(handles[h], body);
    }
  }
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  // **⟶ AND THE CREATION'S DELIVER — `PIN-2`, `PIN-6` (i), (iii), (iv); `D-123` item `2`, `D-125` item `1`.**
  // ═════════════════════════════════════════════════════════════════════════════════════════════════════
  //
  // **THE SEAT IS AFTER EVERY REGISTRATION'S PASSING CLOSE — and therefore after their saves — AFTER THE
  // LISTENERS ARE ARMED, AND BEFORE THE ANSWER** (`PIN-2`'s redrawn order: ASK → REPAIRS LAND → RE-RUN → SAVE →
  // DELIVER → THE ANSWER). **IT IS REACHED ONLY WHERE THE SWEEP RETURNED AN INSTANCE**: a construction that
  // refused left this frame above, so *"no delivery on a refusing arm"* is structural here and not a test.
  //
  // **THE SET IS `PIN-6` (i)'S: THE ADOPTED SET ∩ THE ADDRESSES THAT RESOLVE IN THE REGISTER**, delivered *"by the
  // mechanism above"* — **one `deliver` call per address, in creation order, with the running handle list held
  // ACROSS the calls** (`constraints.mjs:3009`–`:3037`), so an identity adopted at two existing addresses fires
  // ONCE, at the first address that names it (`PIN-6` (iii)). **THE ONE ARGUMENT IS THAT ADDRESS** (`PIN-6` (iv);
  // `Q-3`'s default: the listener's own watched address at this instant).
  //
  // **AN ADDRESS THAT DOES NOT RESOLVE IS SILENT AND IS NOT A REFUSAL** (`PIN-7`; `D-123` item 3): no invocation,
  // no code, no log entry and no throw. **AND A FIRED BODY'S THROWABLE REFUSES THE CONSTRUCTION AT RANK `21`
  // `ListenerBodyThrew`** (`PIN-10`; `D-124` item 2) — **the instance does not exist, no rollback composes (the
  // saves above already stand, `PIN-12`), and the throwable itself is not rendered as a sentence of this
  // package's.**
  deliverAtTheCreation(state, adopted);
  // **⟶ AND THE CONSTRUCTION'S OWN DELIVERY IS THE `'adopted'` SET AND NOT THE REPAIR'S** — the flag the channel
  // reads is stated here as well as at the state's own declaration, because the two are one fact and this is the
  // seat that owns it.
  state.registrationDelivery = 'adopted';
  // **⟶ THE SEAM IS INSTALLED ON THE OBJECT THIS FACTORY RETURNS, ONCE** (`finalizer-and-teardown.md
  // `§4.2` item 4). **IT IS INSTALLED AFTER THE BATCH ROUTES ABOVE**, so a `listen` the construction itself
  // performs is not counted as a commit the caller opened and leaves the count at `0` on the return.
  installAttemptSeam(instance);
  // **⟶ AND `D-69`'S REGISTRATION CHANNEL, ONCE, BY THE SAME RULE — 2026-10-29.** The registration entry admits a
  // body of EITHER kind, and the kernel's `K-1` hands the pair's own constraint function through this channel after
  // `listen` has written the home entry. **IT IS INSTALLED HERE BECAUSE THE REGISTRY IT FILLS IS THIS FACTORY'S
  // `state`** (`delivery.mjs`'s `installRegistrationSeam` states the shape and the two places the kinds part
  // company), **and it is symbol-keyed, so the product's FOURTEEN own members are unmoved** (`A117` (D6)).
  installRegistrationSeam(instance, state);
  return instance;
}

// ⟶ MOVED 2026-10-18 (`RCA-8(g)`): the region header is moved — re-indented and otherwise unchanged —
// to sit above the member list it describes (P-8; archive/p8-merge/2026-10-18/blocks/region-header.md).

// ⟶ MOVED 2026-10-18 (`RCA-8(g)`): read is deleted; its doc block and body are now the
// `read` member's own (P-8; archive/p8-merge/2026-10-18/blocks/read.md).

// ⟶ MOVED 2026-10-18 (`RCA-8(g)`): readLiteral is deleted; its doc block and body are now the
// `readLiteral` member's own (P-8; archive/p8-merge/2026-10-18/blocks/readLiteral.md).

// **THE MODULE NAMESPACE CARRIES ONE NAME, `storeCreate` ALONE** (`surface.md §2.9` item 1's `A127` clause;
// `11 → 1` ✓): `delete`'s reserved-word spelling, the ten store-reaching names and the three constraint
// functions are the product's own members above and have no export and no second spelling at any layer.
