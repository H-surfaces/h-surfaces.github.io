+++
draft = true   # Example entry (TASK-25): not published until replaced by a real one
# SAMPLE ENTRY: built with the OBJ files left in static/gallery/. Texts, author, links and references are placeholders: replace them.
title    = "Self-shrinker of genus 1"
subtitle = "Dihedral symmetry"
date     = 2026-11-05T10:00:00+01:00
category = "Self-shrinkers"
summary  = "Numerical solution of genus one, with dihedral symmetry, of the self-shrinker equation $H=\\langle x,\\nu\\rangle/2$. It was computed with Newton's method and a free boundary at $r=8$."
publications = ["2012.13192"]   # SAMPLE reference, only to test the "References" section

# image = "cover.jpg"            # Put a static image next to this file and uncomment

[author]
  name        = "Author Name"
  institution = "University of Granada"

[ai_usage]
  level = 2
  label = "Sample value: language polishing of the description only."
  tool  = "an LLM chat assistant"

[code]
  url   = "https://github.com/example/surface-code"   # SAMPLE link
  label = "Code repository"

[[file]]
  type  = "obj"
  file  = "/gallery/Self-shrinker genus 1 dihedral symmetry.obj"   # file in static/gallery/
  title = "Genus 1"

[[file]]
  type = "evolver"
  file = "surface.fe"            # SAMPLE placeholder file in this folder
+++

The surface below is a numerical solution of the self-shrinker equation $H=\langle x,\nu\rangle/2$ with a free boundary at $r=8$, obtained with Newton's method.

{{< obj >}}

## Notes

This text is a placeholder. Use this space to describe how the surface was obtained and its main properties.
