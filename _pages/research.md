---
layout: single
title: "Research"
permalink: /research/
author_profile: true
---

My research focuses on computational solid mechanics and topology optimization, particularly for structures subjected to complex material behavior and nonlinear responses. I am interested in developing efficient numerical methods, including reduced-order modeling, to accelerate large-scale structural analysis and optimization. I am also exploring machine learning approaches for computational mechanics and engineering applications.

## [Multi-Material Topology Optimization of Viscoelastic Structures]({{ '/research/multimaterial-to/' | relative_url }})

Development of multi-material topology optimization methods for structures undergoing transient dynamic loading. The research focuses on optimizing the spatial distribution of viscoelastic materials to improve structural dynamic performance.

<div style="width: clamp(280px, 60%, 760px); max-width: 100%; margin: 0 auto;">
  <div class="building-designs-item">

    <!-- Optimized topology -->
    <a href="{{ '/research/multimaterial-to/' | relative_url }}"
       style="display: block; width: 100%; text-align: center;"
       aria-label="View multi-material topology optimization research">
      <img
        src="{{ '/images/research/viscoelastic/optimized_building3.png' | relative_url }}"
        alt="Optimized building for peak inter-story drift ratio minimization"
        style="width: 57%; height: auto; margin: 0 auto;"
        loading="lazy">
    </a>

    <!-- Structural response animation -->
    <a href="{{ '/research/multimaterial-to/' | relative_url }}"
       style="display: block; width: 100%; text-align: center;"
       aria-label="View multi-material topology optimization research">
      <video
        autoplay muted loop playsinline preload="metadata"
        style="width: 92%; height: auto; margin: 0 auto; pointer-events: none;"
        aria-label="Structural response animation for peak inter-story drift ratio minimization">
        <source
          src="{{ '/images/research/viscoelastic/anim3.mp4' | relative_url }}"
          type="video/mp4">
      </video>
    </a>

  </div>
</div>

[Paper](https://doi.org/10.1016/j.finel.2026.104556)

## [Reduced-Order Modeling for Topology Optimization]({{ '/research/rom-to/' | relative_url }})

Development of reduced-order modeling techniques to improve the computational efficiency of large-scale topology optimization. The research focuses on adaptive model reduction and hyper-reduction strategies for transient dynamic and geometrically nonlinear problems.

{% include components/research-figure.html
    image="/images/research/rom-bracket.png"
    alt="Optimized three-dimensional bracket"
    width="100%"
    link="/research/rom-to/"
%}

Paper (under review)

## [Machine Learning for Structural Mechanics]({{ '/research/machine-learning/' | relative_url }})

Exploring data-driven surrogate models for structural mechanics, with an emphasis on neural operators for predicting displacement, stress, and strain fields in structural analyses.

{% include components/research-figure.html
    image="/images/research/chassis-frame/stress_176.png"
    alt="Chassis-frame finite element stress visualization"
    width="80%"
    link="/research/machine-learning/"
%}


