# CN-WenYu Skills

[![skills.sh](https://skills.sh/b/CN-WenYu/skills)](https://skills.sh/CN-WenYu/skills)

[English](README.en.md) | 简体中文

面向 AI 编码代理的技能集合，涵盖问题分析、项目文档与规范、UI 交互、图形转换与 Logo 动画。每个技能围绕具体任务提供工作流和参考资料，可独立安装。

## 安装

使用 [Skills CLI](https://github.com/vercel-labs/skills) 选择技能和目标代理：

```bash
npx skills@latest add CN-WenYu/skills
```

也可以指定技能，例如安装 UI 模式顾问到 Codex：

```bash
npx skills@latest add CN-WenYu/skills --skill ui-pattern-advisor --agent codex
```

默认安装到当前项目，添加 `--global` 可安装到用户目录。查看可用技能使用 `--list`，更多选项见 [CLI 文档](https://github.com/vercel-labs/skills#readme)。

## 技能

### 分析与学习

| 技能 | 用途 |
| --- | --- |
| [problem-framing](skills/problem-framing/SKILL.md) | 澄清目标、事实、假设与约束，找到问题的关键 |
| [decision-review](skills/decision-review/SKILL.md) | 比较架构、产品或优先级方案，给出取舍与推荐 |
| [learn-clearly](skills/learn-clearly/SKILL.md) | 用直觉解释、技术机制与自检问题帮助理解概念 |
| [deconstruct-examples](skills/deconstruct-examples/SKILL.md) | 拆解产品、页面、流程或代码，提炼可复用的方法 |
| [evidence-research](skills/evidence-research/SKILL.md) | 核查事实、比较案例，形成有来源支持的结论 |

### 项目文档与规范

| 技能 | 用途 |
| --- | --- |
| [project-rules-progressive-disclosure](skills/project-rules-progressive-disclosure/SKILL.md) | 整理项目规则，建立简洁入口与按需读取的专题说明 |
| [project-docs](skills/project-docs/SKILL.md) | 维护和查询需求、技术栈与架构、工程规范与项目规则、设计系统、计划与变更记录。为 UI 项目建立 [DESIGN.md](skills/project-docs/references/design-system.md) |

### UI 与图形

| 技能 | 用途 |
| --- | --- |
| [ui-pattern-advisor](skills/ui-pattern-advisor/SKILL.md) | 识别、解释和选择 UI 组件、交互模式与动效 |
| [ui-knowledge-curator](skills/ui-knowledge-curator/SKILL.md) | 将 UI 资料去重、归类并收录到知识库 |
| [image-to-svg](skills/image-to-svg/SKILL.md) | 将 PNG、JPEG、WebP 图标转换为可编辑 SVG，并检查外观保真度 |
| [svg-logo-to-lottie](skills/svg-logo-to-lottie/SKILL.md) | 根据 Logo 和应用名称设计启动动画，导出 Lottie JSON 与离线预览 |

## 使用

安装后，在支持显式调用的代理中用 `$技能名` 描述任务。例如：

```text
$project-docs 帮这个项目建立文档管理，沿用已有资料。
```

```text
$project-docs 整理技术栈和第三方依赖，把项目实际使用的构建打包命令、产物和验证方式写进独立的构建指南，保留现有工程约束。
```

```text
$decision-review 比较这两个缓存方案，重点考虑一致性和维护成本。
```

```text
$project-docs 已确认的需求还有哪些没完成？请链接对应计划，并指出约定范围内还有哪些验收未通过。
```

```text
$ui-pattern-advisor 这个卡片拖动后能改变列表顺序的交互叫什么？适合用在哪里？
```

```text
$svg-logo-to-lottie 使用项目里的 Logo 和应用名称制作启动动画，输出 Lottie JSON 和预览。
```

支持自动发现的代理也可根据任务选择技能。调用方式以所用代理为准，详细流程见各技能的 `SKILL.md`。

## 依赖与组合使用

- **项目文档管理**支持单独输入 `$project-docs` 接入当前项目。新项目从首个需求和台账开始；老项目沿用已有规范、OpenSpec、路线图和设计资源，文档稀少时可从一个功能开始盘点。技能将日常维护约定写入项目实际使用的代理规则。之后在读取这些规则的新会话中，可以直接说“修一下删除失败后勾选消失的问题”或“标签筛选以后再做，先记一下”。查询和纯讨论只在会话中回答。项目文档沿用已有语言，无约定时默认中文。遇到可复用的工程做法、组件或样式，新会话按项目规则把适用场景和约束强度写入对应文档。可查看[翻译项目的完整示例](skills/project-docs/examples/translator-app/README.md)、[接入指引](skills/project-docs/references/setup-workflow.md)和[台账状态](skills/project-docs/references/planning-ledger.md)。
- **Logo 动画：**提供 Logo 与应用名称，或在应用项目中读取品牌素材。图片输入需同时安装 `image-to-svg` 和 `svg-logo-to-lottie`。运行环境与导出流程见 [Lottie 导出参考](skills/svg-logo-to-lottie/references/lottie-export.md)。
- **图片转换：**需要 Python、VTracer 与 SVG 渲染器，环境配置和支持范围见 [转换参考](skills/image-to-svg/references/conversion.md)。
- **UI 知识收录：**在本仓库源目录中使用 `ui-knowledge-curator`，维护 `ui-pattern-advisor` 的知识库。

## 许可证

本仓库采用 [MIT License](LICENSE)。
