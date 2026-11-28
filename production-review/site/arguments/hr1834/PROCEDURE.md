# Policy Stake Briefs guided review: procedure

This is the review procedure for the regenerated guided decision reviews of all eight bills: S.1582, S.J.Res.88, H.R.5408, H.R.131, H.R.4405, H.R.1834, H.R.28 and S.2. Each bill's package is built from a fresh inventory of what the bill would cause: four independent lists drawn from the bill's evidence base, merged, audited and cut to the claims that lists from both model families carried. Each package's `manifest.json` records its inputs. The readings were written from the documents and checked against them; reviewers still judge every claim and every value claim themselves.

This procedure applies to the regenerated guided reviews. The [Earlier guided reviews](/policy-briefs/arguments-2026-11/) contain the previous release and its saved sessions.

## What reviewers do

A new review opens with the bill's short description and a list of what the bill changes. Continue opens the review and its sign-in controls. A saved session resumes at its saved position.

Reviewers walk through one bill one decision at a time. Each decision shows its claim, the evidence, challenges and limits that bear on that exact claim, and one Yes/No question beside it. Bill provisions and sourced background facts are shown as context beside the decisions that use them; they are never asked as questions.

There are two kinds of decision.

**Causal claims.** A claim about what the bill would cause. The claim is shown at the top in a shaded box labeled CAUSAL CLAIM and again beside the question: “Does the evidence support this claim?” Yes means only that the evidence supports that exact claim, including its stated limits, probability wording and comparison date. It does not accept any later claim or value link. No means insufficient support, not proof that the claim is false.

**Value claims.** After a consequence is accepted, reviewers judge whether it gives a reason to support or to oppose the bill for one value. A value claim may also rest on a provision, something the bill's text itself changes; a provision is shown as background and is never asked. Each value claim is its own question: one consequence or provision, one value, one direction. The page begins with the paragraph that connects the consequence to the value, in a shaded box labeled VALUE CLAIM. A short statement of the consequence appears beside the question. The question is “Does this consequence help with any of these goals?” for a reason to support, or “Does this consequence work against any of these goals?” for a reason to oppose. Three concrete goals for the value are listed below the question. Where a value has a reference profile (an average American for Personal Security, the United States for Societal Security, a Christian traditionalist in the United States for Tradition), it is shown beside the decision. The exact value statements are shown with the final comparisons. No means the support for this reason is insufficient; it is never a reason in the other direction.

A value claim asks only about the link from an accepted consequence, or from a provision, to the value. Where the link also needs other consequences, each of them is a causal claim: the value claim is asked only after the reviewer has accepted all of them, and it is set aside when any of them is marked No. A value claim never rests on an effect of the bill that is not itself a causal claim.

Optional notes are entered below the Yes/No buttons.

## How the review prunes

- A decision is open when every causal claim it needs is Yes. A decision that needs no other claim is open from the start.
- A No sets aside every decision that needs that claim, directly or through another claim. Set-aside decisions are not asked and their evidence is not required reading; they can still be opened and read.
- There are no alternative routes: each decision has one fixed set of claims it needs. A claim that could come about in more than one way needs no other claim.
- A causal claim is judged once for the whole bill. Its answer applies wherever the reasoning needs it.
- Leaving a decision blank is not a No. A blank decision is unresolved: it sets nothing aside, but the decisions that need it wait until it is answered.

## Order

The next causal claim is the open one whose No would set aside the most remaining decisions; ties follow the authored order. Right after a causal Yes, the value claims that this Yes opens are asked, one at a time. Other ready value claims, including those that rest only on a bill provision, come after the open causal claims.

## Reading at each decision

Each causal claim shows its own explanation, evidence, challenges and limits. Challenges report what the documents say against the claim or in limitation of it; limits state what the documents leave open and how far the evidence reaches. The provisions a decision rests on are shown as background. A provision already shown at an earlier decision on the same path is linked instead of repeated, and a value claim does not repeat a provision already shown with a claim it rests on; limits are shown in full at every decision they apply to. A value claim lists the accepted claims it needs as plain statements with numbered links, using one number sequence with the source citations on that panel; a causal claim links to the titles of the claims it needs. Glossary terms have a dotted underline and show their definition on hover, focus or tap. Definitions are not written into the reading text: abbreviations, organizations and technical words are defined in the glossary. The text keeps definitions that decide what the bill covers, explanations of effects, an actor's role where the inference depends on it, and quotations as written.

## Results

Each value's result is derived from the reviewer's current Yes answers to that value's claims:

- Support or Oppose: Yes answers in one direction only.
- Both: Yes answers in both directions. The reviewer compares the accepted reasons and chooses the stronger direction, SUPPORT or OPPOSE.
- Neither: every value claim for that value is answered No or set aside.

The results page shows the accepted reasons and the exact value statements. It does not ask reviewers to judge each value again. No count of reasons decides a result. The comparison guide is unchanged: consider all of the consequences, including their size, timing and reach; count a consequence once; good evidence for an effect does not make the effect large; there is no formula and no winner by number of reasons.

## Changes

If a reviewer reopens an answer, later answers are kept. Any later answer or comparison whose basis changed is marked for another look and does not count until the reviewer answers it again. Nothing is deleted automatically.

This release starts with fresh sessions. Answers from the previous release do not carry over. Reviewers can sign in to the [Earlier guided reviews](/policy-briefs/arguments-2026-11/) to see them.

## Saving

Anyone can read a review. To answer, sign in with Google using an account with an active assignment. The session starts as Research if the assignment allows it. Reviewers assigned both types can switch between Research and Quality check. Each change is saved in the browser first. The page shows “Saved to your account” after the server confirms it. If the page says “Saved in this browser only,” choose Retry when you are online. If another tab or device changed the session, choose the server version or keep this browser’s version as a new session. The server keeps each revision. You can export a JSON backup or a CSV and import a JSON backup from this release as a new session. The Answer, Presence and Strength columns show what currently counts. The Status column identifies answers that need another look or no longer count. The CSV identifies the account and session type. Coordinators can export all reviewer sessions for the bill. The export marks each account’s latest research session. Exclude Quality check sessions from research data. See [README.md](README.md#saving) for storage paths.

## Sources

Every document a review cites is listed under “Sources”, with its name and, where available, its address. Reading them is optional and needs no answers.

## Package contract

Each bill's package folder contains:

- `decisions.json`: contexts (the bill's provisions), blocks, causal and value nodes, a glossary and the short consequence phrase shown beside each value question. Every node has exactly one route, and routes require causal claims only. Every source reference names a document and quotes it exactly.
- `manifest.json`: the SHA-256 of every input the package was built from: the four lists, the merge and its audit, the cuts, the value-link and prerequisite replies, the fixed structure, the readings and their check, and the prompts.
- Common interface text is `runtime/copy.json`, with overrides from `site-copy.json` and `copy_overrides.json`.
- `review_data.json`: the introduction shown when a review opens, the carried provisions, the exact value statements and the names and addresses of the cited documents.

**Evidence base.** Every quotation comes from the bill's frozen evidence package, whose version the manifest records. A defect in a claim's wording or anchors is corrected at the merge step as a versioned correction; the cut, and the value links and prerequisites of the changed claim, are then produced again.

## Build and publication

Run from this folder:

1. Follow [README.md](README.md) to install the pinned dependencies, validate each package, check its routes and build the reviews locally.
2. Run the runtime and Stage 6 fixture tests. Run `npm run test:rules` from `review/` for account saving and rules on the local Auth and Firestore emulators.

The build bundles the Firebase client and embeds the public project configuration. The rules in `backend/firestore.rules` add access for this release’s sessions. Building fails if a package has an unknown or cyclic prerequisite, more than one route on a decision, a route requiring a value claim, a quotation that differs from its source, or claim text that differs from the final inventory.

## Limits

The packages are built from a model-produced inventory. A claim is included only when lists from both model families carried it, and a value link or prerequisite only when both families proposed it; what only one family found is logged and not shown. The readings were written by one model and checked against the documents by another, with one correction round. These checks do not establish that any inference is valid or any prediction true. Every judgment remains human. Human comprehension, reading time and workload are untested.
