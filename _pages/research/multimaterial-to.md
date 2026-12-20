---
layout: research-detail
title: "Multi-Material Topology Optimization of Viscoelastic Structures"
permalink: /research/multimaterial-to/
author_profile: true
research_status: "Published research and engineering application studies"
#research_image: /images/research/multimaterial-3d.png
research_image_fallback: /images/research/multimaterial-to.svg
research_image_alt: "Optimized three-dimensional multi-material cantilever, shown from two viewpoints"
research_image_caption: "Optimized three-dimensional cantilever under transient dynamic loading (tₙ = 0.01 s)."
research_references:
  - multimaterial-to
research_skills:
  - "Constitutive modeling of viscoelastic materials"
  - "Finite element solver development for transient dynamics"
  - "Multi-material topology optimization and adjoint sensitivity analysis"
  - "Structural vibration and energy dissipation analysis"
research_presentations:
  - title: "Topology Optimization of Layer-Repeated Building Isolators using Viscoelastic Material for Damping under Cyclic Loading"
    venue: "ACSMO 2026, Busan, South Korea, May 2026"
  - title: "Multi-Material Topology Optimization Considering Viscoelastic Model Subjected to Dynamic Loads"
    venue: "JASNAOE presentation, October 2025"
  - title: "Multi-material topology optimization of viscoelastic material for dynamic problems based on discrete material optimization"
    venue: "WCSMO-16, Kobe, Japan, May 2025"
research_tools:
  - "C++"
  - "Eigen"
---

## Overview & Motivation

Structural performance under dynamic loading is governed by the interplay between stiffness, inertia, and energy dissipation. By optimizing both structural topology and material distribution, multi-material topology optimization offers greater flexibility in designing structures with tailored dynamic properties.

This research develops a numerical framework for multi-material topology optimization of viscoelastic structures under transient dynamic loading, with an emphasis on vibration reduction, energy dissipation, and seismic engineering applications.

## Research Contributions

- Extension of discrete material optimization (DMO) to transient viscoelastic topology optimization, enabling material selection independent of the order of candidate materials.
- Derivation of transient adjoint sensitivities accounting for the history-dependent constitutive response of viscoelastic materials.
- Numerical investigation of the influence of material properties, loading duration, and energy dissipation on optimal structural designs.

## Methodology

### Viscoelastic material modeling

The generalized Maxwell model represents the time-dependent constitutive response using relaxation moduli expressed as Prony series.

{% include components/research-figure.html
    image="/images/research/viscoelastic/maxwell-model.png"
    alt="Generalized Maxwell model with an elastic spring and multiple Maxwell branches"
    caption="Generalized Maxwell model."
    width="400px"
%}

### Multi-material interpolation

DMO is combined with RAMP penalization to interpolate material properties and promote distinct material phases. Unlike the extended RAMP formulation investigated in this work, DMO avoids dependence on the order of candidate materials.

### Transient dynamic analysis

The finite element method and Newmark's β method are used to evaluate the structural response, including the history-dependent internal forces of viscoelastic materials.

### Sensitivity analysis and optimization

The adjoint variable method accounts for stress history and time integration. The Method of Moving Asymptotes (MMA) updates the design variables under multiple material volume constraints. The investigated objectives is the **L2-norm of dynamic compliance**.

{% include components/research-figure.html
    image="/images/research/viscoelastic/optimization-workflow.png"
    version="68516dc"
    alt="Optimization workflow from initialization and filtering through transient analysis, sensitivity analysis and MMA updates"
    caption="Multi-material topology optimization workflow."
    width="100%"
%}


## Numerical Results

### Multi-material design and scalability

The problem of a cantilever beam considers multiple material phases, including a void phase, with two different material arrangements in the interpolation scheme (Orders A and B). Topology optimization is performed using both the extended RAMP and DMO formulations at a haft-cycle sin loading with duration of 0.3 s. Compared with extended RAMP, DMO reduces undesired material mixing and produces clearly defined material regions for both material orders in the investigated examples.

{% include components/research-figure.html
    image="/images/research/viscoelastic/ramp-dmo-comparison.png"
    alt="Comparison of extended RAMP and DMO for two material orders under the same loading duration"
    caption="Comparison of extended RAMP and DMO for Orders A and B at a haft-cycle sin loading with duration of 0.3 s."
    width="760px"
%}

With the DMO, the framework also accommodates five and eight candidate viscoelastic materials and three-dimensional design problems.

{% include components/research-figure.html
    image="/images/research/viscoelastic/five-eight-materials.png"
    alt="Optimized cantilever topologies with five and eight viscoelastic materials"
    caption="Optimized material distributions with (a) five and (b) eight viscoelastic materials."
    width="760px"
%}

{% include components/research-figure.html
    image="/images/research/multimaterial-3d.png"
    alt="3D cantilver beam"
    caption="3D cantilver beam."
    width="70%"
%}


### Influence of dynamic loading

Next, we consider the above problem at a single-cycle sin loading with different durations. Under rapidly applied loads, material placement is strongly influenced by inertial effects, whereas under more gradual loading, stiffness enhancement becomes increasingly important. These results highlight the limitations of neglecting inertia in topology optimization under transient loading.

{% include components/research-figure.html
    image="/images/research/viscoelastic/loading-duration.png"
    alt="Three optimized cantilever topologies under different loading durations"
    caption="Dynamic optimal designs for loading durations of (a) 0.002 s, (b) 0.01 s, and (c) 0.5 s."
    width="760px"
%}

### Lateral force-resisting systems of high-rise buildings

The proposed framework is applied to the design of lateral force-resisting systems in buildings subjected to seismic excitation. A four-story building model was considered, with a design domain comprising three viscoelastic material phases and a non-design domain consisting of an elastic material. Three optimization problems with volume fraction constraints and different objective functions were investigated: displacement minimization, energy dissipation maximization, and peak inter-story drift ratio minimization.

{% include components/research-figure.html
    image="/images/research/viscoelastic/high_rise_building.png"
    alt="Optimized lateral force-resisting layouts for three optimization objectives"
    caption="High-rise building model"
    width="600px"
%}

<figure class="building-designs-figure">
  <div class="building-designs-grid">

    <!-- Design 1 -->
    <div class="building-designs-group">
      <div class="building-designs-item">
        <img
          src="{{ '/images/research/viscoelastic/optimized_building1.png' | relative_url }}"
          alt="Optimized building design 1"
          style="width: 52%;"
          loading="lazy">

        <video
          autoplay muted loop playsinline preload="metadata"
          style="width: 105%;">
          <source
            src="{{ '/images/research/viscoelastic/anim1.mp4' | relative_url }}"
            type="video/mp4">
        </video>
      </div>

      <div class="building-designs-title">
        Displacement Minimization
      </div>
    </div>

    <!-- Design 2 -->
    <div class="building-designs-group">
      <div class="building-designs-item">
        <img
          src="{{ '/images/research/viscoelastic/optimized_building2.png' | relative_url }}"
          alt="Optimized building design 2"
          style="width: 50%;"
          loading="lazy">

        <video
          autoplay muted loop playsinline preload="metadata"
          style="width: 95%;">
          <source
            src="{{ '/images/research/viscoelastic/anim2.mp4' | relative_url }}"
            type="video/mp4">
        </video>
      </div>

      <div class="building-designs-title">
        Energy Dissipation Maximization
      </div>
    </div>

    <!-- Design 3 -->
    <div class="building-designs-group">
      <div class="building-designs-item">
        <img
          src="{{ '/images/research/viscoelastic/optimized_building3.png' | relative_url }}"
          alt="Optimized building design 3"
          style="width: 57%;"
          loading="lazy">

        <video
          autoplay muted loop playsinline preload="metadata"
          style="width: 92%;">
          <source
            src="{{ '/images/research/viscoelastic/anim3.mp4' | relative_url }}"
            type="video/mp4">
        </video>
      </div>

      <div class="building-designs-title">
        Peak Inter-Story Drift Ratio Minimization
      </div>
    </div>

  </div>

  <figcaption>
    Optimized material layouts for three design objectives.
  </figcaption>
</figure>


In the investigated cases, maximizing dissipated energy provides better displacement and damping performance, while minimizing peak inter-story drift ratio reduces peak drift. These results illustrate the trade-offs introduced by different design objectives.

{% include components/research-figure.html
    image="/images/research/viscoelastic/building-drift1.png"
    alt="Inter-story drift ratio histories for energy dissipation and peak drift minimization objectives"
    caption="Inter-story drift ratio histories  obtained by energy dissipation maximization."
    width="60%"
%}

{% include components/research-figure.html
    image="/images/research/viscoelastic/building-drift2.png"
    alt="Inter-story drift ratio histories for energy dissipation and peak drift minimization objectives"
    caption="Inter-story drift ratio histories obtained by peak drift minimization."
    width="60%"
%}

The optimized structure obtained through energy dissipation maximization exhibits pronounced differences in displacement responses among floors, whereas the structure optimized for peak inter-story drift ratio minimization shows more uniform floor-wise displacement responses, indicating smaller relative displacements between adjacent floors.