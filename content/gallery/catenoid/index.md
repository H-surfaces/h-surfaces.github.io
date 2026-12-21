+++
draft = true   # Example entry (TASK-25): not published until replaced by a real one
title    = "Catenoid"
subtitle = "The minimal surface of revolution"
date     = 2026-11-25T10:00:00+01:00
kind     = "minimal"
space    = "r3"
genus    = 0
related  = ["catenoid-wedge", "helicoid-catenoid"]
summary  = "The catenoid $x=a\\cosh v\\cos\\theta,\\ y=a\\cosh v\\sin\\theta,\\ z=av$: the only non-planar minimal surface of revolution. Its mean curvature vanishes and its Gauss curvature is $K=-1/(a^2\\cosh^4 v)$."

[author]
  name        = "Author Name"
  institution = "University of Granada"

[ai_usage]
  level = 2
  label = "Mesh generated with a script; description drafted with an LLM assistant and reviewed by the author."
  tool  = "an LLM chat assistant"

[[file]]
  type  = "obj"
  file  = "catenoid.obj"
  title = "a = 1, |v| ≤ 1.6"
+++

The catenoid is parametrised by $x=a\cosh v\cos\theta$, $y=a\cosh v\sin\theta$, $z=av$. It is minimal ($H=0$) and its Gauss curvature is $K=-\dfrac{1}{a^{2}\cosh^{4}v}$, which is most negative on the waist $z=0$.

{{< obj >}}

## Notes

Use the option *Colour by function* to compare the colouring by Gauss curvature with the formula above (the mean curvature should be zero up to discretisation error).
