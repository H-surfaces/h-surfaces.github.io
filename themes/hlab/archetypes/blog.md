+++
# NOTE: in TOML, every key must come BEFORE the [author] and [ai_usage] tables.

# ---- Title -------------------------------------------------------------
title    = "{{ replace .File.ContentBaseName "-" " " | title }}"
subtitle = ""            # Optional
# ---- Date (the reading time is computed automatically) -----------------
date     = {{ .Date }}
draft    = true
# ---- Classification (used by the filter on /blog/) ---------------------
category = ""            # e.g. "Research", "Outreach", "Tutorials"
# ---- Summary (shown in the cards and at the top of the post) ------------
summary  = ""
# ---- Optional image (path inside static/) ------------------------------
image        = ""
imageCaption = ""
# ---- Related publications ----------------------------------------------
# Identifiers of entries in data/publications.toml: a DOI, an arXiv id or an
# optional `key` field. They are listed as "References" at the end of the post
# and the publications list links back to this post.
publications = []        # e.g. ["10.1016/j.difgeo.2025.102298", "2512.01602"]
# ---- Table of contents from the headings (default: params.blog.toc, false) ---------------------------
# toc        = true
# ---- Justified body text with automatic hyphenation (default: params.blog.justify, false) -------------
# justify    = true

# ---- License (default: params.blog.license in hugo.toml) ----------------
# license    = "CC BY-NC 4.0"
# licenseUrl = "https://creativecommons.org/licenses/by-nc/4.0/"

# ---- Author(s): required (Hugo warns at build time if there is none) -------------------
# One author: a single [author] table (the header shows the photo).
# Several authors (up to ~3): repeat [[author]] instead of [author]; the header then shows a stack of small avatars (photo or initials).
[author]
  name        = ""
  institution = ""
  photo       = ""       # Path inside static/ (e.g. "img/people/ftorralbo.jpg") or file name in img/people/ 
  url         = ""       # Optional personal website
  # member    = true     # take photo, institution, website and links (ORCID, arXiv...) from data/members.toml
  #                      # (true = same name as `name`; or the exact name of the member as a string)
  # bio       = ""       # Short bio (Markdown). With a bio the "About the author(s)" block appears at the end of the post

# ---- Use of generative AI (optional; delete the block to show nothing) ------
# level: 1 Assisted | 2 Co-written | 3 Generated (texts in data/ai_usage.toml). Proofreading only is not a level: delete the block.
# `label` is extra text for the tooltip (Markdown allowed); `tool` is shown as "Tool: …"; `note` is informational.
[ai_usage]
  level = 1
  label = ""
  tool  = ""   # optional
  note  = ""   # optional
+++

Write the post here. You can use Markdown and LaTeX formulas such as $H=\frac12$.
