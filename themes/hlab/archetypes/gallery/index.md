+++
# NOTE: in TOML, every key must come BEFORE the [tables] and [[arrays of tables]].
# Create with:  hugo new gallery/my-surface   (makes content/gallery/my-surface/index.md; put the image and files in that folder)

# ---- Title, date, classification --------------------------------------------
title    = "{{ replace .File.ContentBaseName "-" " " | title }}"
subtitle = ""            # Optional
date     = {{ .Date }}
draft    = true
kind     = ""            # type of surface: id in data/surface_classes.toml ("minimal", "self-shrinker"...)
space    = ""            # ambient space: id in data/surface_classes.toml ("r3", "s2xr"...)
# genus   = 1            # optional
# family  = ""           # optional: series of related surfaces (id in data/surface_classes.toml)
# related = []           # optional: folders of other entries ("Related surfaces")
summary  = ""            # Shown on the card and at the top of the page

# ---- Static image (card + page header) ---------------------------------------
# A file in this folder (e.g. "cover.jpg"; Hugo resizes it) or a path inside static/ (e.g. "/gallery/cover.jpg")
image        = ""
imageCaption = ""

# ---- Related publications (shown as "References" at the end) -------------------
# DOI, arXiv id or `key` of entries in data/publications.toml
publications = []

# ---- License (default: params.blog.license in hugo.toml) ---------------------
# license    = "CC BY-NC 4.0"
# licenseUrl = "https://creativecommons.org/licenses/by-nc/4.0/"

# ---- Author: required (Hugo warns at build time if there is none) ----------------------
# Several authors: repeat [[author]] instead of [author]. `member = true` takes photo, institution and website
# from data/members.toml.
[author]
  name        = ""
  institution = ""
  photo       = ""
  url         = ""

# ---- Generative AI used to create the surface (optional; delete the block to hide) ---
# level: 1 Assisted | 2 Co-written | 3 Generated  (texts in data/ai_usage.toml). Proofreading only is not a level: delete the block.
[ai_usage]
  level = 1
  label = ""
  tool  = ""
  note  = ""

# ---- Repository with the code that reproduces the surface (link next to the date in the header) ---
# [code]
#   url   = "https://github.com/user/repo"
#   label = "GitHub repository"     # optional

# ---- Files: downloads in the header. Types are defined in data/surface_files.toml ------------------
#   type  = "obj" | "evolver" | "stl" | "ply" | ...   (obj files can be shown with the 3D viewer)
#   file  = a file in this folder, or a path inside static/ ("/gallery/x.obj")
#   title = optional; shown after the type ("OBJ · Genus 1")
#   color = optional, for the 3D viewer;  view = false -> download only
# Use {{ "{{< obj >}}" }} or {{ "{{< obj file=\"name.obj\" >}}" }} in the text to show an OBJ interactively.
# [[file]]
#   type  = "obj"
#   file  = "surface.obj"
#   title = "Full surface"
#
# [[file]]
#   type = "evolver"                  # the single file that generates the surface (e.g. Surface Evolver)
#   file = "surface.fe"
+++

Describe the surface here. Markdown and LaTeX ($H=\frac12$) are supported.

{{ "{{< obj >}}" }}
