+++
draft = true   # Example entry (TASK-25): not published until replaced by a real one
# SAMPLE POST: example content to test the blog. Replace or delete it.
title    = "Prescribing the curvature of a surface of revolution"
subtitle = "From a function of the distance to the axis to the shape of the surface"
date     = 2026-10-20T10:00:00+02:00
category = "Research"
summary  = "Given a function of the distance to the axis of revolution, can we find a rotational surface whose mean or Gauss curvature is exactly that function? We explain the idea behind our recent articles on rotational surfaces and what it tells us about familiar shapes such as the catenoid or the Mylar balloon."
publications = ["10.1016/j.difgeo.2025.102298", "2512.10423"]
toc          = true      # table of contents (default: params.blog.toc)

# SAMPLE with two authors (the second one is invented): with several authors the header shows a stack of small avatars
# `member` takes the photo, institution, website and links (ORCID, arXiv...) from data/members.toml; the fields written
# here (e.g. `bio`) take precedence. A short `bio` is what makes the "About the authors" block appear.
[[author]]
  name   = "Ildefonso Castro"
  member = "Ildefonso Castro"
  bio    = "Sample bio: professor at the University of Jaén; his research deals with surfaces of revolution and Weingarten surfaces."
[[author]]
  name        = "Daniel López-López"
  institution = "University of Granada"
  bio         = "Sample bio (invented): researcher at the University of Granada working on curvature problems for surfaces."
[ai_usage]
  level = 2
  label = "Language polishing only; all mathematics written by the author."
  tool  = "an LLM chat assistant"
  note  = "Sample value"
+++

## The question

A surface of revolution is obtained by spinning a curve around an axis. Its shape is therefore determined by the *generatrix* curve, and so are its curvatures.[^gen] A natural inverse problem is the following: **if we prescribe a function $f(d)$ of the distance $d$ from a point of the surface to the axis, can we find a rotational surface whose mean curvature $H$ (or Gauss curvature $K$, or a principal curvature) equals $f(d)$?**

## Why it is worth asking

Many classical surfaces appear as particular answers to this question for very simple choices of $f$:

- the **catenoid**, which is minimal ($H=0$);
- the **torus of revolution**, which can be characterised by a relation between its curvatures and the distance to the axis;
- the **Mylar balloon** and **Flamm's paraboloid**, which show up in physical models.

Looking at all of them as members of a single family allows us to prove new uniqueness results instead of studying each surface in isolation.[^iso]

## The main idea

Instead of working directly with the generatrix curve, we work with its *geometric linear momentum* with respect to the axis. For many curvature conditions this turns a second-order problem into a first-order ordinary differential equation, which can often be integrated explicitly. This is the starting point of our article on rotational surfaces with prescribed curvatures, and the same technique is extended to Lorentz-Minkowski space in the preprint listed below.

## Further reading

The articles on which this post is based are listed in the references below.

[^gen]: Here $H$ denotes the mean curvature and $K$ the Gauss curvature; for a surface of revolution both depend only on the generatrix and its derivatives.
[^iso]: Sample note with several paragraphs.

    It can contain *emphasis*, formulas such as $\kappa_1\kappa_2=K$ and [links](https://example.org). This longer note shows how margin notes stack when they do not fit next to their reference.
