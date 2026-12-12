---
name: ui-pattern-advisor
description: Identify, explain, and recommend UI components, interaction patterns, and motion from terms, screenshots, recordings, or behavior. Use when choosing a pattern or diagnosing how visual hierarchy, grouping, or feedback affects a user task. Purely mechanical styling edits need no pattern advice.
---

# UI Pattern Advisor

Use the bundled knowledge base to turn UI intent into precise language and defensible design choices. The goal is not to add motion by default; it is to preserve semantics, orientation, feedback, accessibility, and consistency with the product already being built.

## Start With Local Evidence

When a repository or design is available, inspect its existing components, design tokens, navigation conventions, accessibility behavior, and platform before recommending anything. Explicit requirements and established product patterns take precedence over the bundled reference library.

A screenshot shows appearance in one state. A recording can reveal transitions and visible responses. Confirm the source class, framework component or implementation technique in the code when it matters.

## Choose One Mode

Use the requested outcome to choose a mode. Explain, identify, compare, recommend, or diagnose using this skill. Explicit requests to maintain the knowledge library belong to its curation workflow.

### Explain

Use when the user supplies a known term. Read [references/catalog.md](references/catalog.md), then the matching knowledge card and relevant platform note. Return:

- canonical English and Chinese names;
- term status and confidence;
- definition and problem solved;
- use and avoid conditions;
- the closest commonly confused concepts.

If the term describes a treatment found only in a guide, use the [scenario index](references/foundations/scenarios.md) and give a qualified descriptive name. For combined effects, trace the rule connecting the parts and identify what would change the outcome.

### Reverse Lookup

Use when the user supplies an image, recording, code behavior, or approximate language. Start with the action and the result it changes. Use the scenario index, then check recognition cues in the closest cards. Use material and motion words to choose a variant within the matching behavior. Return the best match first and name the observation that would distinguish any plausible alternative.

### Recommend

Use when the user is designing or implementing UI but has not selected a component, interaction, or motion pattern. Determine:

1. the user's task and the semantic role of the control;
2. the state transition, trigger, frequency, reversibility, and input methods;
3. whether the existing design system already supplies the behavior;
4. whether motion adds feedback, spatial continuity, state clarity, or explanation;
5. accessibility, reduced-motion, keyboard, pointer, and performance constraints.

Recommend one primary pattern and give a condition that would change the choice. Use a direct state change when movement has no functional purpose or would slow a frequent action.

For a request about feel or coordinated movement, use the [motion specification](references/foundations/motion-principles.md#turn-a-request-into-a-motion-specification). State the input, shared progress or data, target choice, interruption and a concrete check. Distinguish observed behavior, project values and proposed tuning.

### Diagnose

When a screen is hard to scan or use, identify the expected next action and compare it with what the screen actually emphasizes or allows. Locate the issue in a concrete state and use the [scenario index](references/foundations/scenarios.md) to find the applicable checks. For visual heuristics, state what the observation establishes and check reading order, control semantics, or the full task path when those are in question.

## Read References On Demand

- Start with [problem-based routing](references/foundations/scenarios.md) when the user describes a task or symptom rather than a term. Follow only the matching family guide and cards.
- Start with [references/catalog.md](references/catalog.md) for names, aliases, categories, and paths.
- Read [references/schema.md](references/schema.md) when interpreting term status, confidence, or taxonomy.
- Read [design context](references/foundations/design-context.md) when whole-surface context, reference interpretation, or responsive diagnosis affects the choice.
- Read `references/components/` for semantic controls and view structures.
- Read `references/interactions/` for gestures, selection, navigation, and action workflows.
- Read `references/motion/` for temporal behavior that can apply across components.
- Read [terminology](references/foundations/terminology.md), [motion principles](references/foundations/motion-principles.md), or [accessibility and performance](references/foundations/accessibility.md) when those constraints affect the choice.
- After the target platform is known, read only the relevant note: [iOS](references/platforms/ios.md), [Android](references/platforms/android.md), or [Web](references/platforms/web.md).

Do not load every reference file for a single question.

## Decision Boundary

Apply a low-risk recommendation directly only when the user has asked for implementation and the choice does not change product flow or information architecture. Explain and request confirmation before introducing a new navigation model, destructive gesture, hidden interaction, bulk-selection workflow, or other behavior with product consequences.

## Output

Keep naming questions concise. For design or implementation recommendations, provide:

1. **Selected pattern** — canonical name and semantic role.
2. **Why it fits** — evidence from the task, state, frequency, and existing UI.
3. **Behavior contract** — trigger, states, transition, interruption, and completion.
4. **Constraints** — platform, accessibility, reduced motion, and performance.
5. **Confidence** — high, medium, or low, with the unresolved ambiguity if any.
