+++
title       = "{{ replace .File.ContentBaseName "-" " " | title }}"
summary     = ""   # Short description shown on cards
description = ""   # Highlighted abstract at the top of the page
date        = {{ .Date }}
draft       = false
math        = true

# Activity type (optional; otherwise inferred from event.type and tags):
#   talk | course | conference | organization | attendance | outreach | seminar
activityType = ""

# Optional image for the card and page header (path inside static/)
image        = ""
imageCaption = ""

projects    = []   # Funding project codes, e.g. ["PID2025-174972NB-I00"]
tags        = []
categories  = []

external = true    # false = given by the default author (params.defaultAuthor)

[author]
  name        = ""
  role        = ""
  institution = ""
  url         = ""

[event]
  name      = ""
  acronym   = ""        # Optional, e.g. "RIGA 2025". If set, it is shown instead of the name (full name on hover)
  url       = ""
  location  = ""        # Institution (City, Country)
  type      = "talk"    # talk | course | conference | workshop
  dateBegin = {{ .Date }}
  dateEnd   = {{ .Date }}

[file]
  slides = ""
  notes  = ""
+++
