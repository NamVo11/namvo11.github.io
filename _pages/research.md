---
layout: single
title: "Research"
permalink: /research/
author_profile: true
---

My research focuses on computational solid mechanics and topology optimization, particularly for structures subjected to complex material behavior and nonlinear responses. I am interested in developing efficient numerical methods, including reduced-order modeling, to accelerate large-scale structural analysis and optimization. I am also exploring machine learning approaches for computational mechanics and engineering applications.

## [Multi-Material Topology Optimization of Viscoelastic Structures]({{ '/research/multimaterial-to/' | relative_url }})

Development of multi-material topology optimization methods for structures undergoing transient dynamic loading. The research focuses on optimizing the spatial distribution of viscoelastic materials to improve structural dynamic performance.

{% include components/research-cover.html url="/research/multimaterial-to/" image="/images/research/multimaterial-3d.png" fallback="/images/research/multimaterial-to.svg" alt="Optimized three-dimensional multi-material cantilever, shown from two viewpoints" caption="Optimized three-dimensional cantilever under transient dynamic loading (tₙ = 0.01 s)." %}

[Paper](https://doi.org/10.1016/j.finel.2026.104556)

## [Reduced-Order Modeling for Topology Optimization]({{ '/research/rom-to/' | relative_url }})

Development of reduced-order modeling techniques to improve the computational efficiency of large-scale topology optimization. The research focuses on adaptive model reduction and hyper-reduction strategies for transient dynamic and geometrically nonlinear problems.

{% include components/research-cover.html url="/research/rom-to/" image="/images/research/rom-bracket.png" fallback="/images/research/rom-to.svg" alt="Optimized three-dimensional bracket shown from three viewpoints" caption="Optimized 3D bracket under transient dynamic loading." %}

Paper (under review)

## [Machine Learning for Structural Mechanics]({{ '/research/machine-learning/' | relative_url }})

Exploring data-driven surrogate models for structural mechanics, with an emphasis on neural operators for finite element response prediction. The current project is a chassis-frame benchmark study evaluating displacement, stress, and strain predictions under varying thickness and loading conditions.

<a href="{{ '/research/machine-learning/' | relative_url }}">
  <img src="{{ '/images/research/machine-learning.svg' | relative_url }}" alt="Temporary schematic illustration for Machine Learning for Computational Engineering" style="display: block; width: 100%; max-width: 760px; height: auto;" loading="lazy">
</a>

<small>Illustrative placeholder — not a research result.</small>

**Current benchmark:** [Neural Operator-Based Structural Response Prediction: A Chassis-Frame Benchmark Study]({{ '/research/machine-learning/chassis-frame/' | relative_url }})
