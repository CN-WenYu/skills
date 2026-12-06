# Establish and maintain DESIGN.md

## Choose the location and sources

- Create `DESIGN.md` at the project root when setting up documentation for an existing or confirmed graphical UI, including a web app, mobile or desktop app, or component library. For repositories with distinct UI projects, use the applicable project root and keep product-specific guidance with its owner. Service- or CLI-only projects and unapproved UI ideas can defer the design entrypoint until a graphical UI is in scope.
- Reuse an existing `DESIGN.md` at its maintained path. Link established design libraries, themes, token definitions, component code and guides from it. For an established interface, compare those sources with the relevant screens when accessible. Record specific gaps or conflicts and their sources. If the UI is planned and visual choices are pending, start with the confirmed scope, decisions and open questions. Add token values when there is evidence or approval for them.
- Link the design file from the effective agent instructions and the documentation index, if present. Use this wording with a link resolved from the file containing the rule. See the [worked project rule](../examples/translator-app/AGENTS.md).

  ```markdown
  Before designing or changing the graphical UI, read [DESIGN.md](DESIGN_PATH) and follow the applicable source links for the screen, component or interaction.
  ```

## Write the guidance

Use the [Google Labs DESIGN.md format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) for new files. Preserve an established format when adopting an existing file and confirm any conversion that would affect its consumers. Put usage and rationale in Markdown and exact, reusable values in YAML front matter or fenced YAML blocks in the corresponding sections. Give the design system a name. Use the official schema for token fields and `{path.to.token}` references. Keep the project's language for prose and the spec's recognized headings for tooling.

Use the sections that apply, in the order defined by the format. For each shared rule, explain when it applies, what to reuse and any exceptions. Capture confirmed direction and concrete usage such as semantic color roles, type hierarchy, spacing, component variants and interaction states. Include accessibility, responsive behavior or platform differences where they affect reuse. Link the actual component or design source when its details already have a maintained home. Keep feature behavior and acceptance in the feature spec and page-specific design decisions with the affected feature or design record.

When a theme or design library already owns a value, link its definition. If you include that same value as a portable token, derive it from the owner and check it for drift. When the project makes `DESIGN.md` its token source, use the project's established generation or synchronization workflow for consumers.

## Use, update and verify

For UI work, follow the applicable rules and use the linked tokens and components. Keep a local choice with the affected screen. When an approved shared choice changes, update its authoritative source and any affected `DESIGN.md` values, guidance or links in the same delivery. Keep design records, acceptance criteria and the handoff focused on adopted decisions and explicit constraints. Record consequential changes to earlier commitments and actual verification in the usual change record.

Start from the effective instructions and follow the design route to the source an ordinary UI task needs. Check links, compare recorded values and usage against their sources, and distinguish pending decisions from approved rules. For Google-format files, the [official CLI](https://github.com/google-labs-code/design.md#getting-started) provides `npx @google/design.md lint DESIGN.md` for structural and token checks when available. Report that result separately from any rendered UI or accessibility checks.
