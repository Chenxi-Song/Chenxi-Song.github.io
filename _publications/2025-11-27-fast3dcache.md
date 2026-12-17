---
title: "Fast3Dcache: Training-free 3D Geometry Synthesis Acceleration"
collection: publications
category: manuscripts
permalink: /publication/2025-fast3dcache
excerpt: 'A training-free geometry-aware caching framework that accelerates 3D diffusion inference while preserving geometric fidelity.'
date: 2025-11-27
venue: 'CVPR 2026'
paperurl: 'https://arxiv.org/abs/2511.22533'
citation: 'M Yang, Y Yang, C Xu, C Song, Y Zuo, T Zhao, R Li, C Zhang. (2025). &quot;Fast3Dcache: Training-free 3D Geometry Synthesis Acceleration.&quot; <i>arXiv preprint arXiv:2511.22533</i>.'
---

Different parts of a 3D shape settle at different rates during diffusion. Fast3Dcache tracks the velocity and acceleration of voxel features to decide which ones to reuse and how much to cache at each step. It recomputes features that are still changing. In our experiments, this reduced computation without additional training and sped up generation by up to 27.12% with little change in geometric accuracy.
