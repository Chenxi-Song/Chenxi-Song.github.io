---
title: "Free-Lunch Long Video Generation via Layer-Adaptive O.O.D Correction"
collection: publications
category: conferences
permalink: /publication/2026-freelunch
excerpt: 'A training-free, layer-adaptive framework for long video generation that addresses out-of-distribution issues in pre-trained video diffusion models.'
date: 2026-02-02
venue: 'CVPR 2026'
paperurl: ''
citation: 'J Tian, C Song, W Cheng, C Zhang. (2026). &quot;Free-Lunch Long Video Generation via Layer-Adaptive O.O.D Correction.&quot; <i>CVPR 2026</i>.'
---

FreeLOC extends video diffusion models trained on short clips to generate longer sequences without further training. It identifies which layers are sensitive to unfamiliar frame distances or longer contexts. In those layers, FreeLOC re-encodes the relative positions of frames and gives nearby frames denser attention than distant ones. This helps the model retain local detail while tracking events over longer intervals.
