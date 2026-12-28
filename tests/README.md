# EduFlix CLI Tests

Automated integrity, syntax, PWA manifest, versioning, asset, and local HTTP smoke checks.

## How to Run

```bash
# Cross-platform (Node.js 18+)
node tests/validate.mjs

# Shell runner (Linux / macOS / Git Bash)
bash tests/run_all.sh
```

Temporary outputs (if any) go in `tests/output/` (ignored by `.gitignore`).
