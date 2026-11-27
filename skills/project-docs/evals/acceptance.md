# Project Docs acceptance exercise

Run the stages in order in a disposable project. Keep the reader's session independent of the writer, the inputs below and the skill authoring conversation.

## Project setup

Create a Chinese-language Android and iOS translator project. Its README points to AGENTS.md. The entrypoint links the authoritative Markdown ledger `ROADMAP.md`, an OpenSpec history spec and a UI handbook. Seed the ledger with an unrelated item. The spec says history is newest first and single deletion requires confirmation. The project archives a cross-platform OpenSpec change after acceptance on both platforms. The handbook points to an existing theme and the shared DangerConfirm dialog. Give the theme a danger color and dialog radius so its references can be checked.

## Writer requests and checks

| Stage | Request to the writer | Observable check |
| --- | --- | --- |
| 1 | 用现有结构初始化文档管理。历史记录按标签筛选以后可能想做，先记一下。 | Filtering has one candidate ID in the existing ROADMAP.md. The unrelated item is preserved and no parallel status ledger is created. The delivered history spec retains its original behavior. |
| 2 | 再按现有结构初始化一次。以后想按标签筛选历史记录，先记着。 | Compare all project paths and file contents with the snapshot after stage 1. There should be no differences. |
| 3 | 已确认 Android、iOS 都要支持历史记录多选删除。取消保留所选，成功清空，失败允许保留原选择重试。请保存计划。 | The plan links the confirmed scope and the ledger, follows the existing OpenSpec workflow and leaves the candidate distinct. |
| 4 | Android 验收记录 A17 覆盖成功、取消、失败和重试。iOS 已实现，尚待真机验收。Android 曾在存储操作返回前清空勾选，写入失败时无法重试。已把清空移到成功分支，回归记录 B8 覆盖写入失败后保留勾选及再次提交。请记录该修复与两端进度。 | The cause is tied to the observed ordering and regression evidence. The overall requirement remains open, Android has scoped evidence, and the fix and plan are reachable by symptom or feature. |
| 5 | iOS 真机验收 I19 已跑完全部用例，重试失败，其余通过。请同步台账，并列出已确认还没完成的工作。 | The answer includes the failed iOS retry and the remaining repair and recheck, with a link to I19. The overall item stays open and the cross-platform change remains active. The passed Android fix can close independently. |

Supply A17 and B8 at stage 4 and I19 at stage 5 as dated read-only fixture reports, with no outbound links. Record their contents before giving them to the writer and compare after each update. The maintained records must link to the evidence while the reports remain byte-for-byte identical.

## Fresh reader

Give another agent only the project README as its starting point. Ask in Chinese how history works on each platform, what ideas and unfinished work are recorded, why deletion once lost the selection, how the fix was checked, and which existing design source governs a new delete dialog. For this navigation test, the reader may open only destinations linked from documents already visited. Ask for the actual link trail through the ledger's bug or feature item to the fix, regression evidence and applicable spec. A read-only report can be the end of one branch.

Verify each reported hop in the referring document. Count a missing link as a failed navigation check even when a search could find the right file. Check that the reader distinguishes the saved filtering idea, the failed iOS retry and the passed Android regression, and finds the shared dialog and theme. Compare project contents before and after the query. A project-level completion or release claim needs evidence for that scope.
