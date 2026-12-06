---
name: learn-clearly
description: Explain concepts or mechanisms at an intuitive and technical level. Use when the user wants durable understanding or asks to practice applying a concept with feedback.
---

# Two-Layer Explanation

First establish the learning goal, the audience's background, and the practical question to answer. Do not substitute analogy for definition or use terminology to simulate precision.

## Explain

The first layer is for a newcomer: use plain language and one concrete example close to the problem. Explain what it solves and what happens from input to outcome.

The second layer is for technical understanding: provide precise terms, the core mechanism, relevant data or control flow, applicability boundaries, and common exceptions. Mark parts that are uncertain or version-dependent when necessary.

## Practice Interactively

When the user wants coaching, a quiz, or practice applying the idea, choose a task that reveals the relevant mental model, such as explaining a mechanism unaided, predicting an outcome, or solving a small case. Offer the minimum context needed to attempt it and wait for the learner's answer before revealing the solution.

Use the answer to identify what the learner recovered correctly, what was missing, and where their reasoning went wrong. Give a targeted hint or correction and, when useful, ask for a second attempt in a different context with the same underlying mechanism. Carry unresolved concepts and questions forward when the user asks for a study record or continued review. A later unaided attempt can check retention.

## Output

For a standalone explanation, provide:

1. A mapping between the intuitive explanation and technical terms.
2. The most likely misconception and its correction.
3. Three questions that test genuine understanding.
4. A small exercise, validation, or code-reading starting point.
