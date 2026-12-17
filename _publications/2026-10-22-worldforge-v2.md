---
title: "WorldForge V2: Eliciting Camera-Trajectory Alignment in Video Diffusion Models"
collection: publications
category: manuscripts
permalink: /publication/2026-worldforge-v2
excerpt: 'Camera-trajectory control for video diffusion models through training-free guidance, efficient refinement, and data-efficient Trajectory LoRA adaptation.'
date: 2026-10-22
venue: 'arXiv preprint'
paperurl: 'https://arxiv.org/abs/2610.31640'
citation: 'C Song, Y Yang, T Zhao, R Li, JT Zhou, C Zhang. (2026). &quot;WorldForge V2: Eliciting Camera-Trajectory Alignment in Video Diffusion Models.&quot; <i>arXiv preprint arXiv:2610.31640</i>.'
---

WorldForge V2 improves how closely a generated video follows a specified camera path. During generation, it reuses the previous denoising prediction to refine camera motion without an extra model evaluation. For data-efficient training, Trajectory LoRA adapts only the network blocks most responsive to camera guidance. In our experiments, training on a single scene was enough to transfer camera control to unseen scenes.
