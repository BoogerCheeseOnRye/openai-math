# Plan: projects from OpenAI's December 31, 2026 math release

Source: https://github.com/openai/math (history.md, December 31 entry). The manuscripts are raw AI-generated research data. OpenAI says some unformalized results could have issues. Every demo below illustrates a claimed phenomenon and says so on screen.

## What the release actually says

- Family 388, Navier–Stokes: stable finite-time blowup for unforced 3D Navier–Stokes on R^3 at every positive viscosity (Papers I–V). This is a different claim from the September 8, 2026 forced-variant claim already recorded as "claimed" and disputed in open-math-agents.
- Family 391, Newtonian N-body: Simon's conjecture. Almost-everywhere global existence for 5 or fewer bodies; from 6 bodies, non-collision singularities have positive phase volume. For six equal masses with Gaussian initial data, survival probability at time 1 equals a Chaitin halting probability. Companion papers on symplectic approximation, tidal steering, and the semiclassical limit.
- Family 390, cosmic censorship: an open set of smooth vacuum data in 4D where weak and strong cosmic censorship fail.
- Family 389, arithmetic tensor curve: Grand Riemann Hypothesis and Generalized Ramanujan for GL(n), with applications including Bloch–Kato.

Several of these papers are listed in lean/formalization.yaml, the catalogue of papers with a formalized main result. Listing is not independent verification.

## Where each idea lives

1. Six-body / Newtonian explosion visualizer. New small repo, working name `sixbody-omega`. Three.js, static files, no server. Controls: body count 2–8, seed, time scale, stop at explosion or at T = 1. Show trajectories, mark close encounters, flag when the diameter grows past a set threshold. A side panel decodes one coordinate's log-log bands only as an illustration, and labels it as a reading of the paper's decoding scheme, not a computed halting probability. Compare 5 bodies against 6 in the same view (this covers the "comparison mode" extra).
2. Unforced Navier–Stokes cascade demo. Separate from navier-forge, which is the NFT factory and should not be mixed with a research demo. A stylized particle or streamline view of a cascade toward one point, with a viscosity slider and labels for the stages named in Papers I–IV. It does not solve Navier–Stokes.
3. Gravity-as-computer toy. A later companion to the six-body demo, sharing its integrator. Player steers a binary through flybys that stand for simple logic gates, then sees survival versus explosion. Build only after the visualizer's integrator is trustworthy.
4. open-math-agents registry. Your fork of lefttosolve2/open-math-agents already records claimed results in data/status_overrides.json, including the September Navier–Stokes claim. Add entries for the December 31 families as "claimed", with links to the papers and a note that verification is ongoing. Do not mark them solved. Do not add a toolrx router; toolrx-enterprise is the maintained router, and the registry does not need one.
5. Smaller extras. Cosmic-censorship visual stays last and heavily stylized. Lean viewers: link the existing Comparator instructions rather than building a new viewer, unless you want one.

## Order

1. Write the plan (this file).
2. Draft the open-math-agents status entries locally, for review.
3. Build the six-body visualizer locally, including the 5-versus-6 comparison.
4. Build the Navier–Stokes cascade demo locally.
5. Gravity toy, then the cosmic-censorship sketch.

Nothing is pushed to GitHub until you approve the specific change.

## Honesty rules for every demo

- Caption: "Illustrates a claimed result from OpenAI's December 31, 2026 manuscripts. Not a proof, and not independently verified."
- A numerical simulation cannot demonstrate finite-time blowup or a halting probability. Show the behavior the model produces, and say when the integrator loses accuracy (close encounters, growing velocities).
- Credit OpenAI's repository as the source of the claims.
