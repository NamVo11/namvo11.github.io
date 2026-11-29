---
layout: research-detail
title: "Multi-Material Topology Optimization of Viscoelastic Structures"
permalink: /research/multimaterial-to/
author_profile: true
research_status: "Published framework and conference studies"
research_image: /images/research/multimaterial-3d.png
research_image_fallback: /images/research/multimaterial-to.svg
research_image_alt: "Optimized three-dimensional multi-material cantilever, shown from two viewpoints"
research_image_caption: "Optimized three-dimensional cantilever under transient dynamic loading (Figure 25(b), tₙ = 0.01 s)."
research_references:
  - multimaterial-to
research_skills:
  - "Constitutive modeling and transient finite element analysis"
  - "Multi-material topology optimization and adjoint sensitivity analysis"
  - "Numerical algorithm implementation and verification"
  - "Structural vibration and energy dissipation assessment"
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

Conventional single-material topology optimization offers limited flexibility when multiple structural performance requirements must be satisfied simultaneously. Multi-material topology optimization addresses this limitation by determining both structural topology and the spatial distribution of candidate materials.

Under transient dynamic loading, structural performance depends not only on stiffness but also on inertia and energy dissipation. Viscoelastic materials are particularly attractive for vibration reduction because of their inherent damping and time-dependent mechanical behavior.

This research develops a numerical framework for multi-material topology optimization of viscoelastic structures under transient loading and investigates its potential for vibration control and seismic engineering applications.

## Research Contributions

- Establishment of a consistent discrete material optimization (DMO)-based framework for transient viscoelastic topology optimization.
- Unified interpolation of elastic and viscous material properties without material-order dependency.
- Derivation and implementation of adjoint sensitivities accounting for viscoelastic stress history and time integration.
- Numerical investigation of material distribution, inertial effects, and energy dissipation under dynamic loading.

## Methodology

### Viscoelastic material modeling

The generalized Maxwell model represents the time-dependent constitutive response using relaxation moduli expressed as Prony series.

{% include components/research-figure.html image="/images/research/viscoelastic/maxwell-model.png" alt="Generalized Maxwell model with an elastic spring and multiple Maxwell branches" caption="Generalized Maxwell model (journal article, Fig. 1)." %}

### Multi-material interpolation

DMO is combined with RAMP penalization to interpolate material properties and promote distinct material phases. Unlike the extended RAMP formulation investigated in this work, DMO avoids dependence on the order of candidate materials.

### Transient dynamic analysis

The finite element method and Newmark's β method are used to evaluate the structural response, including the history-dependent internal forces of viscoelastic materials.

### Sensitivity analysis and optimization

The adjoint variable method accounts for stress history and time integration. The Method of Moving Asymptotes (MMA) updates the design variables under multiple material volume constraints. The investigated objectives include the L2-norm of dynamic compliance and the sum of squared displacements at target degrees of freedom.

{% include components/research-figure.html image="/images/research/viscoelastic/optimization-workflow.png" alt="Optimization workflow from initialization and filtering through transient analysis, sensitivity analysis and MMA updates" caption="Multi-material topology optimization workflow (JASNAOE presentation, 2025)." %}

## Numerical Results

### Multi-material design and scalability

Two- and three-dimensional examples demonstrate that the DMO-based formulation can produce well-defined material regions and reduce undesired material mixing, including problems with five and eight candidate viscoelastic materials. Three-dimensional designs are also obtained, as illustrated by the representative image above.

{% include components/research-figure.html image="/images/research/viscoelastic/five-eight-materials.png" alt="Optimized cantilever topologies with five and eight viscoelastic materials" caption="Optimized material distributions with (a) five and (b) eight viscoelastic materials (journal article, Fig. 13)." %}

### Influence of dynamic loading

Optimized material distributions vary with loading duration. Inertial effects are particularly important under rapidly applied loads, while stiffness becomes increasingly important under more gradual loading. This highlights the importance of accounting for transient dynamics during structural optimization.

{% include components/research-figure.html image="/images/research/viscoelastic/loading-duration.png" alt="Three optimized cantilever topologies under different loading durations" caption="Dynamic optimal designs for loading durations of (a) 0.002 s, (b) 0.01 s, and (c) 0.5 s (journal article, Fig. 16)." %}

### Vibration reduction

Optimized structures containing elastic and viscoelastic materials are compared with structures containing only elastic materials. The displacement histories illustrate the ability of appropriately distributed viscoelastic materials to dissipate mechanical energy and suppress free vibration.

{% include components/research-figure.html image="/images/research/viscoelastic/vibration-reduction.png" alt="Two optimized vertical cantilevers and their horizontal displacement histories" caption="Material layouts and displacement responses: elastic–viscoelastic versus elastic-only designs (journal article, Figs. 28–29)." %}

## Engineering Applications

The following numerical application studies extend the research beyond the journal article. They were presented separately at JASNAOE and ACSMO.

### Lateral force-resisting systems of high-rise buildings

*JASNAOE presentation · October 2025*

The topology optimization framework was investigated for the design of lateral force-resisting systems in high-rise buildings under seismic excitation. Different optimization objectives were considered: displacement minimization, energy dissipation maximization, and peak inter-story drift ratio minimization.

The investigated cases illustrate the trade-offs between displacement response, damping and inter-story drift. Extended transient analyses also show the decay of stored energy after excitation ceases, demonstrating the potential of viscoelastic materials for vibration control.

{% include components/research-figure.html image="/images/research/viscoelastic/building-energy.png" alt="Optimized lateral force-resisting layouts, excitation history, and energy histories" caption="Optimized building structures and energy histories from extended transient analysis (JASNAOE presentation, slide 24)." %}

### Topology optimization of layer-repeated building isolators

*ACSMO 2026 · Busan, South Korea*

This study investigates the optimization of laminated rubber–steel isolators under cyclic loading. A layer-repeated pattern formulation is introduced to reduce design complexity and support manufacturability-oriented configurations. A separate material interpolation strategy addresses the large stiffness contrast between rubber and steel, improving material discreteness and reducing undesirable hinge-like structures in the numerical examples.

{% include components/research-figure.html image="/images/research/viscoelastic/isolator-interpolation.png" alt="Common and separate interpolation results for a rubber-steel isolator" caption="Comparison of common and separate material interpolation (ACSMO 2026, slide 9)." %}

The optimized isolator exhibits wave-like material interfaces instead of conventional flat interfaces. For the investigated cyclic loading conditions, the cumulative dissipated energy increases by **8.5%** relative to the original layered design; the normalized dissipated energy increases slightly.

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 1em; margin: 1em 0; padding: 0.75em 0; border-top: 1px solid var(--global-border-color); border-bottom: 1px solid var(--global-border-color);">
  <div><strong style="font-size: 1.25em;">172,800</strong><br><small>Finite elements</small></div>
  <div><strong style="font-size: 1.25em;">7,200</strong><br><small>Design variables</small></div>
  <div><strong style="font-size: 1.25em;">8</strong><br><small>Optimized layers</small></div>
  <div><strong style="font-size: 1.25em;">+8.5%</strong><br><small>Dissipated energy</small></div>
</div>

{% include components/research-figure.html image="/images/research/viscoelastic/isolator-hysteresis.png" alt="Original and optimized isolator material layouts and force-displacement hysteresis curves" caption="Comparison of original and optimized layer-repeated isolators and hysteresis responses (ACSMO 2026, slide 11)." %}

These results are numerical investigations; manufacturing and experimental validation are outside the scope of the reported studies.
