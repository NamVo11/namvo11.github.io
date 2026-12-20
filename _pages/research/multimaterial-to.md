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

The adjoint variable method accounts for stress history and time integration. The Method of Moving Asymptotes (MMA) updates the design variables under multiple material volume constraints. The investigated objectives include the L2-norm of dynamic compliance and the sum of squared displacements at target degrees of freedom.

{% include components/research-figure.html
    image="/images/research/viscoelastic/optimization-workflow.png"
    version="68516dc"
    alt="Optimization workflow from initialization and filtering through transient analysis, sensitivity analysis and MMA updates"
    caption="Multi-material topology optimization workflow."
    width="100%"
%}


## Numerical Results

### Multi-material design and scalability

The optimization considers multiple material phases, including a void phase, with two different material arrangements in the interpolation scheme (Orders A and B). Topology optimization is performed using both the extended RAMP and DMO formulations. Compared with extended RAMP, DMO reduces undesired material mixing and produces clearly defined material regions for both material orders in the investigated examples.

{% include components/research-figure.html
    image="/images/research/viscoelastic/ramp-dmo-comparison.png"
    alt="Comparison of extended RAMP and DMO for two material orders under the same loading duration"
    caption="Comparison of extended RAMP and DMO for Orders A and B at a loading duration of 0.3 s."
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
    alt="Optimized cantilever topologies with five and eight viscoelastic materials"
    caption="Optimized material distributions with (a) five and (b) eight viscoelastic materials."
    width="760px"
%}


### Influence of dynamic loading

The optimized material distributions change significantly with loading duration. Under rapidly applied loads, material placement is strongly influenced by inertial effects, whereas under more gradual loading, stiffness enhancement becomes increasingly important. These results highlight the limitations of neglecting inertia in topology optimization under transient loading.

{% include components/research-figure.html
    image="/images/research/viscoelastic/loading-duration.png"
    alt="Three optimized cantilever topologies under different loading durations"
    caption="Dynamic optimal designs for loading durations of (a) 0.002 s, (b) 0.01 s, and (c) 0.5 s."
    width="760px"
%}

### Vibration reduction

In the investigated cantilever example, viscoelastic materials are concentrated in regions of high strain energy, allowing effective energy dissipation. Compared with the optimized elastic-only structure, the elastic–viscoelastic design exhibits a substantially faster decay of free vibration.

{% include components/research-figure.html
    image="/images/research/viscoelastic/vibration-reduction.png"
    alt="Two optimized vertical cantilevers and their horizontal displacement histories"
    caption="Material layouts and displacement responses: elastic–viscoelastic versus elastic-only designs."
    width="760px"
%}

## Engineering Applications

### Lateral force-resisting systems of high-rise buildings

The topology optimization framework was investigated for the design of lateral force-resisting systems in high-rise buildings under seismic excitation. Different optimization objectives were considered: displacement minimization, energy dissipation maximization, and peak inter-story drift ratio minimization.

{% include components/research-figure.html
    image="/images/research/viscoelastic/building-designs.png"
    alt="Optimized lateral force-resisting layouts for three optimization objectives"
    caption="Optimized material layouts for three design objectives."
    width="600px"
%}

In the investigated cases, maximizing dissipated energy subject to a displacement constraint provides better displacement and damping performance, while minimizing peak inter-story drift ratio reduces peak drift. These results illustrate the trade-offs introduced by different design objectives.

{% include components/research-figure.html
    image="/images/research/viscoelastic/building-drift.png"
    alt="Inter-story drift ratio histories for energy dissipation and peak drift minimization objectives"
    caption="Inter-story drift ratio histories for energy dissipation maximization and peak drift minimization."
    width="650px"
%}

Extended transient analyses also show the decay of stored energy after excitation ceases.

{% include components/research-figure.html
    image="/images/research/viscoelastic/building-energy-history.png"
    alt="Total and stored energy histories for Problems 2 and 3"
    caption="Energy histories from extended transient analysis."
    width="600px"
%}

### Topology optimization of layer-repeated building isolators

This study investigates the optimization of laminated rubber–steel isolators under cyclic loading, with the objective of maximizing normalized dissipated energy.

A layer-repeated pattern formulation defines an independent material pattern for each layer and repeats it periodically within that layer. This reduces the number of design variables and supports manufacturability-oriented configurations.

{% include components/research-figure.html
    image="/images/research/viscoelastic/layer-repeated-pattern.png"
    alt="Independent material patterns repeated periodically within each isolator layer"
    caption="Layer-repeated pattern concept."
    width="650px"
%}

A separate material interpolation strategy addresses the large stiffness contrast between rubber and steel, improving material discreteness and reducing undesirable hinge-like structures in the numerical examples.

The optimized isolator exhibits wave-like material interfaces instead of conventional flat interfaces. Under the investigated cyclic loading conditions, absolute cumulative dissipated energy increases by **8.5%** relative to the original layered design, while normalized dissipated energy increases slightly.

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 1em; margin: 1em 0; padding: 0.75em 0; border-top: 1px solid var(--global-border-color); border-bottom: 1px solid var(--global-border-color);">
  <div><strong style="font-size: 1.25em;">172,800</strong><br><small>Finite elements</small></div>
  <div><strong style="font-size: 1.25em;">7,200</strong><br><small>Design variables</small></div>
  <div><strong style="font-size: 1.25em;">8</strong><br><small>Optimized layers</small></div>
  <div><strong style="font-size: 1.25em;">+8.5%</strong><br><small>Absolute dissipated energy</small></div>
</div>

{% include components/research-figure.html
    image="/images/research/viscoelastic/isolator-hysteresis.png"
    alt="Original and optimized isolator material layouts and force-displacement hysteresis curves"
    caption="Comparison of original and optimized layer-repeated isolators and hysteresis responses."
    width="760px"
%}

These results are numerical investigations; manufacturing and experimental validation are outside the scope of the reported studies.
