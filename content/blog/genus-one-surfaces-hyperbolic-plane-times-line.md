+++
draft = true   # Example entry (TASK-25): not published until replaced by a real one
# SAMPLE POST: example content to test the blog. Replace or delete it.
title    = "Surfaces with a handle and many ends in $\\mathbb{H}^2\\times\\mathbb{R}$"
date     = 2026-10-05T09:30:00+02:00
category = "Research"
summary  = "Constant mean curvature surfaces of genus one and several ends can be built in the product of the hyperbolic plane and the real line using the conjugate Plateau technique. We sketch the strategy and what it implies for Schoen-type theorems."
publications = ["10.4171/RMI/1536", "10.1017/S1474748021000591"]

[author]
  name        = "Jesús Castro-Infantes"
  institution = "Universidad Politécnica de Madrid"
  photo       = "img/people/j-castro-infantes.jpg"
[ai_usage]
  level = 1
+++

## A conjugate construction

The *conjugate Plateau technique* produces complete surfaces by solving a Plateau-type problem for a polygon made of geodesics and then passing to the *conjugate surface*. The delicate part is to show that the conjugate surface is embedded (or at least Alexandrov-embedded) and that it has the expected number of ends.

## What we obtain

In the product space $\mathbb{H}^2\times\mathbb{R}$ we construct two families of properly Alexandrov-immersed surfaces with constant mean curvature $0<H\leq\frac12$, genus one and $k\geq 2$ ends. For $0<H<\frac12$ the ends are asymptotic to vertical $H$-cylinders.

## Why it matters

In $\mathbb{R}^3$, Schoen's theorem says that a complete minimal surface with two embedded ends of finite total curvature must be a catenoid. The examples above show that **no Schoen-type theorem holds for immersed surfaces with positive constant mean curvature in $\mathbb{H}^2\times\mathbb{R}$**.

$$ \Delta u = 2H\sqrt{1+|\nabla u|^2}\quad\text{(graphs with mean curvature } H\text{)} $$

The minimal case was treated in the earlier article on $k$-noids and saddle towers listed in the references.
