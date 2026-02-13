# Copilot instructions for this repository

Purpose
- This repository currently contains only `README.md` (empty). There are no source files, tests, or CI configs to inspect. Use these instructions to decide the next, minimally-invasive actions an AI coding agent should take.

Repository snapshot
- Files present: `README.md` (empty).
- Environment: user on Windows (see workspace metadata).

Agent priorities (in order)
- Verify: confirm intent with the human before creating or removing project files.
- Scaffold: if asked to implement features, create a minimal, well-documented scaffold for the requested language/framework instead of guessing project conventions.
- Iterate: make small, reversible commits and ask for feedback early.

When modifying the repo
- Do not assume a language or framework. Ask which stack to use (Python, Node, .NET, etc.).
- When scaffolding, add a short `README.md` section describing how to build/run what you added.
- Keep changes minimal: add one feature or scaffold per PR and include a runnable example and quick test (if applicable).

Examples of safe, high-value actions
- If asked to add a Python CLI: create `pyproject.toml`, `src/`, a small `main.py`, and a `README.md` snippet with commands to run:
  - `python -m venv .venv`
  - `pip install -r requirements.txt` (if created)
  - `python -m src.main`
- If asked to add a Node web starter: create `package.json`, `src/index.js`, and `README.md` with `npm install` and `npm start` commands.

What *not* to do
- Don't delete `README.md` or make sweeping refactors without explicit permission.
- Don't add CI, tests, or frameworks unless the user requested them — propose first.

Key file references
- `README.md` — current repository entry point (empty). Update only with user confirmation.
- `.github/copilot-instructions.md` — this file; preserve user edits when merging.

Questions to ask before major changes
- Which programming language or framework should I scaffold for?
- Do you want CI, linting, or tests added now or later?

Next steps for the agent
- Confirm the intended project type with the user.
- On confirmation, scaffold a minimal project and include run/build steps in `README.md`.

Feedback request
- If any sections are unclear or you want templates for a specific stack, tell me which stack and I will scaffold it.
