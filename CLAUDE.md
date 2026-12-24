# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A beginner-friendly Hello World page in plain HTML, CSS and JavaScript. There are no dependencies, build step, linter or tests. Keep the code simple and readable for someone learning.

## Running

Open `index.html` directly in a browser. From PowerShell in the project root:

```powershell
Invoke-Item index.html
```

No server is needed. Refresh the browser to see changes.

## Architecture

`index.html` is the entry point and loads `style.css` and `script.js` by relative path.

- `script.js` finds elements by `id` (`welcome`, `greet-button`), so renaming an `id` in `index.html` requires the same change in `script.js`.
- `script.js` is loaded with `defer`, which is why it can query elements without waiting for `DOMContentLoaded`.
- `script.js` is a classic script, not an ES module. Browsers block `type="module"` scripts on `file://` pages, so switching to `import`/`export` would mean running a local server.
