+++
draft = true   # Example entry (TASK-25): not published until replaced by a real one
title    = "Catenoid from a wedge"
subtitle = "Test of rotations and reflections"
date     = 2026-11-25T11:00:00+01:00
kind     = "minimal"
space    = "r3"
genus    = 0
summary  = "A catenoid generated from a wedge of angle $\\pi/3$ by the dihedral group $D_3$: a rotation of order 3 about the $z$-axis and the reflection in the plane $y=0$."

[author]
  name        = "Author Name"
  institution = "University of Granada"

[ai_usage]
  level = 1
  label = "Sample entry to test the symmetries."
  tool  = "an LLM chat assistant"

[[file]]
  type  = "obj"
  file  = "wedge.obj"
  title = "Wedge 0 ≤ θ ≤ π/3"
  role  = "piece"

[symmetry]
  [[symmetry.generator]]
    type  = "reflection"
    normal = [0, 1, 0]
    label = "Reflection in y = 0"
  [[symmetry.generator]]
    type  = "rotation"
    axis  = [0, 0, 1]
    order = 3
    label = "Rotation of order 3 about the z-axis"
+++

The wedge $0\le\theta\le\pi/3$ of the catenoid, mirrored in the plane $y=0$ and rotated by $2\pi/3$ about the $z$-axis, gives the whole surface.

{{< obj >}}
