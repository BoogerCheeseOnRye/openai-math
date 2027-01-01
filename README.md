# OpenAI math demos

Browser sketches inspired by claims in [openai/math](https://github.com/openai/math) from December 31, 2026.

These pages illustrate claimed phenomena. They are not proofs. OpenAI describes the manuscripts as raw research data and says some unformalized results could have issues.

- [`sixbody-omega/`](sixbody-omega/) — Three.js Newtonian N-body sketch for family 391. Body count 2–8, seed, time scale, stop at a diameter flag or at time 1, and a 5-versus-6 comparison. The band reading is an illustration, not the paper's decoder.
- [`navier-cascade/`](navier-cascade/) — drawn cascade for the unforced Navier–Stokes claim in family 388. Not a fluid solver.
- [`gravity-toy/`](gravity-toy/) — six-body toy that shares the N-body integrator. You nudge one pair and see flybys, then a sketch outcome of survival or explosion.
- [`cosmic-censorship/`](cosmic-censorship/) — stylized picture for family 390.
- [`node-grid/`](node-grid/) — concept sketch of a node grid, a central cavity, an electrostatic sheath, and a slingshot curve. Not a warp-drive simulation.
- [`lean/`](lean/) — links to OpenAI's Lean library and Comparator instructions. No proof is re-checked here.
- [`registry/status-entries-draft.json`](registry/status-entries-draft.json) — draft "claimed" entries for open-math-agents. Not applied to that repo.
- [`PLAN.md`](PLAN.md) — the working plan.

Open `index.html` through a local server, because the pages use JavaScript modules:

```bash
python3 -m http.server 8766
```

- [`roadmap/`](roadmap/) — arXiv-style science roadmap for the sketches, also as [`roadmap/roadmap.pdf`](roadmap/roadmap.pdf).
- [`previews/`](previews/) — preview images used on the landing page.
