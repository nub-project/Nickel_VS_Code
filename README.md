# Nickel for VS Code

<p align="center">
  <img src="assets/icon.png" alt="Nickel icon" width="160">
</p>

Syntax highlighting and snippets for [Nickel](https://github.com/nub-project/Nickel), a statically typed, compiled programming language with a garbage collector. The extension works with `.nl` files and follows Nickel 1.0.

It is not related to the Nickel configuration language by Tweag.

## Features

- Highlighting for keywords, types, declarations, calls, numbers, comments, strings, chars and template literals with `${}` expressions.
- Comment toggling, bracket matching and auto-closing pairs.
- Snippets for the code structures below.

| Prefix | Inserts |
| --- | --- |
| `func`, `funcv`, `funcg` | function, function without a result, generic function |
| `lambda` | lambda expression |
| `if`, `ifelse`, `ifelif` | conditions |
| `while`, `for`, `forin` | loops |
| `switch`, `switchv` | switch statement, switch expression |
| `try`, `tryf` | try / catch, with `finally` |
| `class`, `classext`, `constructor`, `method` | classes and their members |
| `struct`, `interface`, `enum` | other types |
| `import` | import from a module |
| `test` | test block for `*.test.nl` files |

There is no language server yet, so no completion of names and no error messages in the editor. Use `nickel file.nl --check` for errors and `nickel format` for formatting.

## Install

Download the `.vsix` file from the [releases page](https://github.com/nub-project/NikLang_Language_Support_for_VS_Code/releases) and install it:

```sh
code --install-extension nickel-lang-v1.0.0-universal.vsix
```

## License and contributing

- [License](LICENSE)
- [Contributing guide](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
