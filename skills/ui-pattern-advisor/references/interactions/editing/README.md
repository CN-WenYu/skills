# Reversible Editing

Inspect source storage, document parameters, rendering, history and saving before changing an editor. Keep source, working document, temporary operation, history entry and saved alternative distinct; shared mutable references must not corrupt earlier states.

| Need | Read | Decisive check |
| --- | --- | --- |
| Try effects while retaining the original | [Non-destructive Editing](non-destructive-editing.md) | Disable effect A while B remains; re-enable A with its previous value and unchanged source |
| One logical drag should undo once | [Undo Grouping](undo-grouping.md) | Many updates undo to the start once; two drags take two undos; cancel/no-op adds none |
| Compare and restore alternatives | [State Snapshot](state-snapshot.md) | Preview A while editing B, cancel exactly back to B; applying A restores editable state |

Use immutable updates, copying, or the project history mechanism to preserve stored states. Report the actual persistence scope: session-only alternatives are not permanent backups. Snapshot previews must not silently mutate the working document or saved variant.
