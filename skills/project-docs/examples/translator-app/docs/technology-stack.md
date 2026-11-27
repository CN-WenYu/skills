# Technology Stack

The history module uses JavaScript ES modules. Node.js 20 or later runs the local tests and packaging lifecycle. The supported minimum comes from `engines.node`. npm reads the manifest and its lockfile. [Package manifest](../package.json) · [Build and Packaging](build.md)

| Direct dependency | Use and scope | Declared and resolved version |
| --- | --- | --- |
| `modern-normalize` | Shared CSS baseline imported by the history theme. The consuming application resolves the CSS package import. | Range `^3.0.0` in the manifest. The lockfile resolves `3.0.1`. |

[Theme stylesheet](../src/theme.css) · [Dependency declaration](../package.json) · [Resolved dependency](../npm-shrinkwrap.json)
