+++
draft = true   # Example entry (TASK-33): conjugate-surfaces viewer; not published until replaced by a real one
title    = "Helicoid and catenoid"
subtitle = "A minimal surface and its conjugate"
date     = 2026-12-21T12:00:00+01:00
kind     = "minimal"
space    = "r3"
genus    = 0
summary  = "The helicoid and the catenoid are conjugate minimal surfaces: they share the isothermal parametrization $(u,v)$, and each pair of corresponding curves has the same length."

[author]
  name        = "Author Name"
  institution = "University of Granada"

[ai_usage]
  level = 1
  label = "Sample entry to test the conjugate viewer."
  tool  = "an LLM chat assistant"

# The two surfaces of the pair: the viewer shows them side by side (see README, «Conjugate surfaces»).
[[file]]
  type  = "obj"
  file  = "helicoid.obj"
  title = "Helicoid, 0 ≤ u ≤ π, 0 ≤ v ≤ 1.2"
  role  = "minimal"

[[file]]
  type  = "obj"
  file  = "catenoid.obj"
  title = "Catenoid, 0 ≤ u ≤ π, 0 ≤ v ≤ 1.2"
  role  = "conjugate"

[conjugate]
  labels = ["Helicoid", "Catenoid"]
  # Names of the arcs (`g name` in both OBJ files) and their legend text; arcs without an entry use the name.
  [[conjugate.arc]]
    id    = "u0"
    label = "u = 0: a ruling ↔ a meridian"
  [[conjugate.arc]]
    id    = "u1"
    label = "u = π: a ruling ↔ a meridian"
  [[conjugate.arc]]
    id    = "v0"
    label = "v = 0: the axis ↔ the neck circle"
  [[conjugate.arc]]
    id    = "v1"
    label = "v = 1.2: a helix ↔ a parallel circle"

# Symmetries in pairs: the same map of the parameter domain acts on both surfaces (plain text in the labels).
[symmetry]
  [[symmetry.generator]]
    label = "(u, v) → (−u, −v): rotation of order 2 about the x-axis"
    [symmetry.generator.minimal]
      type  = "rotation"
      axis  = [1, 0, 0]
      order = 2
    [symmetry.generator.conjugate]
      type  = "rotation"
      axis  = [1, 0, 0]
      order = 2
  [[symmetry.generator]]
    label = "(u, v) → (u, −v): rotation about the z-axis ↔ reflection in z = 0"
    [symmetry.generator.minimal]
      type  = "rotation"
      axis  = [0, 0, 1]
      order = 2
    [symmetry.generator.conjugate]
      type   = "reflection"
      normal = [0, 0, 1]
+++

The helicoid $(\sinh v\,\sin u,\,-\sinh v\,\cos u,\,u)$ and the catenoid $(\cosh v\,\cos u,\,\cosh v\,\sin u,\,v)$ have the same conformal structure and the same Gauss map; the catenoid is the conjugate surface of the helicoid. Curves of the same colour correspond to each other.

{{< obj >}}
