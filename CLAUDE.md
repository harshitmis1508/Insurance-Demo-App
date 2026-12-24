# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A login page for an insurance demo website in plain HTML, CSS and JavaScript. There are no dependencies, build step, linter or tests. Keep it simple.

## Running

From PowerShell in the project root (no server needed):

```powershell
Invoke-Item index.html
```

## Architecture

`index.html` is the entry point and loads `style.css` and `script.js` by relative path.

- There is no backend. A valid submit only shows a message; the `TODO` in `script.js` marks where the server request belongs. Never check credentials in browser code.
- The form uses `novalidate`, so `script.js` does all validation and shows its own messages.
- `setError` finds a field's error element by the naming rule `<input id>-error`. New fields need a matching element, referenced by the input's `aria-describedby`.
- `method="post"` on the form keeps the password out of the URL if JavaScript fails to load.
- `script.js` is a classic script because browsers block ES modules on `file://` pages.
