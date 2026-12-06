# Versioned Tool Evaluation

Start with the intended task, target environment and the claims that could change the decision. Record the release, commit or package version inspected and the date. Check that the docs, code and installed artifact refer to the same version. Report version mismatches when they affect the claim.

1. Find the feature in upstream docs, release notes or the public interface. Identify prerequisites, configuration, edition, platform and default versus opt-in behavior.
2. For contract, safety or compatibility claims that matter to the decision, trace a decisive path from its command or UI entry through configuration and implementation to its effect or error. Use stable links to the inspected revision where available. Read tests for their actual coverage.
3. If execution is useful and available within scope, run the smallest representative case on the target setup. Record the version, inputs, expected and observed outcomes, and any relevant failure or recovery behavior. Check the resulting artifact or state when a success message alone cannot establish the effect.
4. Compare candidates on the same task, input and environment. Capture relevant differences in setup, implementation limits and operator effort. Treat popularity, marketing examples and user reports as leads for investigation.

For each decisive claim, report the strongest evidence actually obtained: upstream documentation, implementation or test source inspected, or behavior observed in a trial. Cite the exact source or name the runtime setup. Mark unresolved platform or integration behavior as unverified and explain how it affects the decision.
