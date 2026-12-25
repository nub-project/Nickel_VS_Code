# Contributing to Nickel for VS Code

## Try your changes

Open the folder in VS Code and run the extension host:

```sh
code --extensionDevelopmentPath="$PWD" path/to/some.nl
```

Run `npm ci` once; there is nothing to build. Reload the window after a change. **Developer: Inspect Editor Tokens and Scopes** shows how a token is highlighted.

## Where things are

- `extension.js` — starts `nickel lsp`; everything about the language itself lives in the compiler
- `syntaxes/nickel.tmLanguage.json` — highlighting
- `snippets/nickel.json` — snippets
- `language-configuration.json` — comments and brackets

## Keeping up with the language

The compiler is the source of truth: keywords are in `src/lexer.cpp` and the grammar is in the [grammar page](https://github.com/nub-project/Nickel/blob/main/website/src/content/docs/reference/grammar.md). A snippet must pass `nickel --check` and keep the style of `nickel format`.

## Commits and issues

Commits follow [Conventional Commits](https://www.conventionalcommits.org/), subject line only. Report bugs and suggestions in [GitHub issues](https://github.com/nub-project/Nickel_VS_Code/issues), vulnerabilities as described in [SECURITY.md](SECURITY.md).
