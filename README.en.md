# CN-WenYu Skills

[![skills.sh](https://skills.sh/b/CN-WenYu/skills)](https://skills.sh/CN-WenYu/skills)

English | [简体中文](README.md)

A collection of skills for AI coding agents, covering problem analysis, project documentation and rules, UI interactions, image conversion, and logo animation. Each skill provides workflows and reference material for a specific task and can be installed independently.

## Installation

Use the [Skills CLI](https://github.com/vercel-labs/skills) to select skills and target agents:

```bash
npx skills@latest add CN-WenYu/skills
```

Or specify a skill, for example to install the UI pattern advisor for Codex:

```bash
npx skills@latest add CN-WenYu/skills --skill ui-pattern-advisor --agent codex
```

Skills install into the current project by default. Add `--global` for a user-level installation. Use `--list` to see available skills, and see the [CLI documentation](https://github.com/vercel-labs/skills#readme) for more options.

## Skills

### Analysis and learning

| Skill | Purpose |
| --- | --- |
| [problem-framing](skills/problem-framing/SKILL.md) | Clarify goals, facts, assumptions, and constraints to identify the core problem |
| [decision-review](skills/decision-review/SKILL.md) | Compare architecture, product, or priority options and explain tradeoffs and recommendations |
| [learn-clearly](skills/learn-clearly/SKILL.md) | Explain concepts through intuition, technical mechanisms, and self-check questions |
| [deconstruct-examples](skills/deconstruct-examples/SKILL.md) | Analyze products, pages, workflows, or code to extract reusable methods |
| [evidence-research](skills/evidence-research/SKILL.md) | Verify facts and compare cases to reach evidence-supported conclusions |

### Project documentation and rules

| Skill | Purpose |
| --- | --- |
| [project-rules-progressive-disclosure](skills/project-rules-progressive-disclosure/SKILL.md) | Organize project rules into concise entrypoints and on-demand reference documents |
| [project-docs](skills/project-docs/SKILL.md) | Maintain and query requirements, architecture, plans, change records, design-system guidance, and project rules |

### UI and graphics

| Skill | Purpose |
| --- | --- |
| [ui-pattern-advisor](skills/ui-pattern-advisor/SKILL.md) | Identify, explain, and select UI components, interaction patterns, and motion |
| [ui-knowledge-curator](skills/ui-knowledge-curator/SKILL.md) | Deduplicate, classify, and collect UI material in the knowledge library |
| [image-to-svg](skills/image-to-svg/SKILL.md) | Convert PNG, JPEG, or WebP icons into editable SVG and check visual fidelity |
| [svg-logo-to-lottie](skills/svg-logo-to-lottie/SKILL.md) | Design startup animation from a logo and app name, exporting Lottie JSON and offline previews |

## Usage

After installation, describe the task using `$skill-name` in agents that support explicit invocation. For example:

```text
$decision-review Compare these two caching approaches, focusing on consistency and maintenance cost.
```

```text
$project-docs Adopt this project's docs and save history tag filtering as a future idea.
```

```text
$project-docs Which confirmed requirements are unfinished? Link their plans and show what remains to be verified on each platform.
```

```text
$ui-pattern-advisor What is the interaction called when dragging a card changes the list order, and when should I use it?
```

```text
$svg-logo-to-lottie Create a startup animation using this project's logo and app name, with Lottie JSON and a preview.
```

Agents with automatic discovery can also select skills from the task. Invocation syntax depends on the agent; each skill's `SKILL.md` contains its detailed workflow.

## Dependencies and combinations

- **Project docs** works with existing specs, trackers, OpenSpec changes, and design sources. In a Markdown project, the planning ledger links ideas and requirements to their plans and acceptance evidence. Use it to find pending work, then follow the feature spec or change record to understand current behavior or a past fix. Project documents follow the existing language and default to Chinese. See [project layout](skills/project-docs/references/project-layout.md) and [ledger states](skills/project-docs/references/planning-ledger.md).
- **Logo animation:** Supply a logo and app name, or use brand assets from an app project. Raster input requires both `image-to-svg` and `svg-logo-to-lottie`. See the [Lottie export reference](skills/svg-logo-to-lottie/references/lottie-export.md) for runtime setup and export steps.
- **Image conversion:** Requires Python, VTracer, and an SVG renderer. See the [conversion reference](skills/image-to-svg/references/conversion.md) for setup and supported inputs.
- **UI knowledge collection:** Use `ui-knowledge-curator` in this source repository to maintain the `ui-pattern-advisor` knowledge library.

## License

This repository uses the [MIT License](LICENSE).
