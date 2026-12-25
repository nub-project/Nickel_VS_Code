# Nickel for VS Code

<p align="center">
  <img src="assets/icon.png" alt="Nickel icon" width="160">
</p>

Syntax highlighting and snippets for [Nickel](https://github.com/nub-project/Nickel), a statically typed, compiled programming language with a garbage collector. The extension works with `.nl` files and follows Nickel 1.1.

It is not related to the Nickel configuration language by Tweag.

## Features

With Nickel 1.1.0 or later installed, the extension starts `nickel lsp` and gives you:

- errors as you type, the same ones the compiler reports;
- types and signatures on hover;
- go to definition, also across files;
- formatting, the same as `nickel format`.

It runs `nickel` from `PATH`; set `nickel.path` if it is somewhere else. There is no completion yet.

Without the compiler you still get:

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

## Install

Download the `.vsix` file from the [releases page](https://github.com/nub-project/Nickel_VS_Code/releases) and install it:

```sh
code --install-extension nickel-lang-v1.1.0-universal.vsix
```

## License and contributing

- [License](LICENSE)
- [Contributing guide](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
