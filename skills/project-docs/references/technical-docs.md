# Technology stack, dependencies and builds

## Technology stack and third-party dependencies

Use the project's existing stack document or clearly titled stack section. The default for a new standalone document is `docs/technology-stack.md`. Bring scattered choices together under a recognizable heading and link it from the project entrypoint. State the role, relevant version or compatibility range, and component or other scope to which it applies. For a new project, record choices as they are agreed.

Include an inventory of the project's direct third-party dependencies **in the stack document**. Work from the manifests for each component and include explicitly vendored libraries or externally loaded SDKs. Group related packages by purpose, such as application runtime, integrations, build tooling or tests. Give each package's name, version declaration or source, purpose and applicable scope. Related packages may share a row when each remains identifiable. Link the corresponding manifest and lockfile where available. If the purpose of a declared dependency is unclear, mark it as unconfirmed.

Verify choices against project decisions, configuration and actual use. A manifest declares a version range, a lockfile records a resolved version, and a support policy defines the promised range. Keep transitive versions in the dependency resolver's records unless a transitive dependency imposes a documented compatibility or packaging constraint. Identify any discrepancy between approved guidance and the implementation.

## Build and packaging guide

For a project with a build or packaging workflow, maintain a standalone guide. Reuse its dedicated build document when one exists. Otherwise create `docs/build.md` or the project's equivalent, and link it from the README or documentation index. A README quick start can link to the full procedure. If a project runs directly from source, document its launch command in the existing getting-started instructions. Add the dedicated guide when the project adopts a build or packaging workflow.

Trace the actual entry commands through scripts, build configuration and CI. Write the supported procedure in execution order. Include prerequisites and the working directory, dependency installation, required generation or checks, exact build and packaging commands, and how to locate and verify the deliverable. Distinguish commands a maintainer runs from steps already called by those commands. Where variants or components differ, identify the commands and outputs for each.

End at the project's documented handoff. A directory loaded or distributed directly is itself a deliverable. Document additional archiving, signing or publishing commands only when a project script, CI job or approved release procedure establishes them. Preserve rules about committing generated files. State any gap that prevents verification and distinguish inspected commands from executed checks.

## Engineering standards

Link the engineering rules governing these choices. Fill gaps from project decisions, build scripts, CI and applicable implementation or tests. Examples include a designated wrapper, required reading before changing a shared interface, a persistence limit, and a release check. Distinguish binding rules from observed practices. Keep project-wide obligations in the effective instructions and detailed rules at their existing scope.
