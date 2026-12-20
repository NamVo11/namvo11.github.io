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

- Extension of discrete material optimization (DMO) to transient viscoelastic topology optimization, reducing sensitivity to the ordering of candidate materials.
- Derivation of transient adjoint sensitivities accounting for the history-dependent constitutive response of viscoelastic materials.
- Numerical investigation of the influence of material properties, loading duration, and energy dissipation on optimal structural designs.

## Methodology

### Viscoelastic material modeling

The generalized Maxwell model describes the time-dependent material response through a Prony-series relaxation modulus:

<div class="research-equation" style="width: 100%; overflow-x: auto;">
\[
E(t)=E_{\infty}+\sum_{j=1}^{N_p}E_j\exp\!\left(-\frac{t}{\tau_j}\right).
\]
</div>

Here, <span class="research-math-inline" markdown="0">\(E_{\infty}\)</span> is the long-term elastic modulus, and each Maxwell branch has modulus <span class="research-math-inline" markdown="0">\(E_j\)</span> and relaxation time <span class="research-math-inline" markdown="0">\(\tau_j=\eta_j/E_j\)</span>.

{% include components/research-figure.html
    image="/images/research/viscoelastic/maxwell-model.png"
    alt="Generalized Maxwell model with an elastic spring and multiple Maxwell branches"
    caption="Generalized Maxwell model."
    width="400px"
%}

### Multi-material interpolation

RAMP penalization <span class="research-citation">[<a href="#ref-1">1</a>]</span> is combined with the DMO formulation <span class="research-citation">[<a href="#ref-2">2</a>]</span> for multi-material interpolation. For a material property <span class="research-math-inline" markdown="0">\(\psi\)</span>, the contribution of each candidate material is controlled by an interpolation weight:

<div class="research-equation" style="width: 100%; overflow-x: auto;">
\[
\begin{aligned}
\psi^e &= \sum_{b=0}^{N_m}W_b^e\psi_b,\\
W_b^e &= \bar{\rho}_b^e
\prod_{\substack{a=1\\a\ne b}}^{N_m}
\left(1-\bar{\rho}_a^e\right),\quad b\ne 0,\\
W_0^e &= 1-\sum_{b=1}^{N_m}W_b^e.
\end{aligned}
\]
</div>

Here, <span class="research-math-inline" markdown="0">\(b=0\)</span> denotes the void phase, <span class="research-math-inline" markdown="0">\(N_m\)</span> is the number of candidate solid materials, and <span class="research-math-inline" markdown="0">\(\bar{\rho}_b^e\)</span> is the RAMP-penalized density of material <span class="research-math-inline" markdown="0">\(b\)</span> in element <span class="research-math-inline" markdown="0">\(e\)</span>. For two solid materials and a void phase, the interpolation can be written explicitly as:

<div class="research-equation" style="width: 100%; overflow-x: auto;">
\[
\begin{aligned}
\psi^e={}&\psi_0
+\frac{\rho_1^e}{1+q(1-\rho_1^e)}
\left(1-\frac{\rho_2^e}{1+q(1-\rho_2^e)}\right)
(\psi_1-\psi_0)\\
&+\frac{\rho_2^e}{1+q(1-\rho_2^e)}
\left(1-\frac{\rho_1^e}{1+q(1-\rho_1^e)}\right)
(\psi_2-\psi_0).
\end{aligned}
\]
</div>

Here, <span class="research-math-inline" markdown="0">\(\rho_b^e\)</span> is the physical density before RAMP penalization and <span class="research-math-inline" markdown="0">\(q\)</span> is the penalty parameter. Extended RAMP <span class="research-citation">[<a href="#ref-4">4</a>]</span> is used as a comparison method to examine the influence of candidate-material ordering.

### Transient dynamic analysis

The transient structural response is evaluated using the finite element equation of motion:

<div class="research-equation" style="width: 100%; overflow-x: auto;">
\[
\mathbf{M}\mathbf{a}(t)+\mathbf{F}^{\mathrm{int}}(t)
=\mathbf{F}^{\mathrm{ext}}(t).
\]
</div>

Here, <span class="research-math-inline" markdown="0">\(\mathbf{M}\)</span> is the global mass matrix, <span class="research-math-inline" markdown="0">\(\mathbf{a}(t)\)</span> is the acceleration vector, and <span class="research-math-inline" markdown="0">\(\mathbf{F}^{\mathrm{int}}(t)\)</span> and <span class="research-math-inline" markdown="0">\(\mathbf{F}^{\mathrm{ext}}(t)\)</span> are the internal and external force vectors. Viscoelastic damping is included through the history-dependent internal forces. Newmark's <span class="research-math-inline" markdown="0">\(\beta\)</span> method <span class="research-citation">[<a href="#ref-3">3</a>]</span> is used for time integration.

### Sensitivity analysis and optimization

For the cantilever examples, the **L2 norm of dynamic compliance** is minimized subject to material volume fraction constraints and transient dynamic equilibrium:

<div class="research-equation" style="width: 100%; overflow-x: auto;">
\[
\begin{aligned}
\underset{\mathbf{x}}{\operatorname{minimize}}\quad
& \sqrt{\sum_{i=0}^{n}
\left[\left(\mathbf{F}^{\mathrm{ext}}_i\right)^{\mathsf T}
\mathbf{u}_i\right]^2}\\[3pt]
\text{subject to}\quad
& G_b(\mathbf{x}_b)=
\frac{\sum_{e=1}^{N_e}\bar{\bar{\rho}}_b^e(\mathbf{x}_b)\,v^e}
{\sum_{e=1}^{N_e}v^e}
\le V_{\mathrm{frac},b},
\quad b=1,\ldots,N_m,\\
& \mathbf{M}\mathbf{a}_i+\mathbf{F}_i^{\mathrm{int}}
=\mathbf{F}_i^{\mathrm{ext}},
\quad i=0,\ldots,n,\\
& 0<x_{\min}\le x_b\le 1.
\end{aligned}
\]
</div>

Here, <span class="research-math-inline" markdown="0">\(\bar{\bar{\rho}}_b^e\)</span> denotes the physical density used in the volume constraint, <span class="research-math-inline" markdown="0">\(v^e\)</span> is the element volume, and <span class="research-math-inline" markdown="0">\(V_{\mathrm{frac},b}\)</span> is the prescribed volume fraction for material <span class="research-math-inline" markdown="0">\(b\)</span>. Adjoint sensitivities account for the viscoelastic stress history and time integration, while the Method of Moving Asymptotes (MMA) updates the design variables. The building examples use different objectives, described below.

{% include components/research-figure.html
    image="/images/research/viscoelastic/optimization-workflow.png"
    version="68516dc"
    alt="Optimization workflow from initialization and filtering through transient analysis, sensitivity analysis and MMA updates"
    caption="Multi-material topology optimization workflow."
    width="100%"
%}


## Numerical Results

### Multi-material design examples

A cantilever beam is optimized with two viscoelastic material phases and a void phase. Orders A and B refer to two different orderings of the candidate materials in the interpolation scheme, rather than different spatial arrangements. Both extended RAMP and DMO are tested under a half-cycle sinusoidal load with a duration of 0.3 s. In these examples, DMO produces clearer material regions with less undesired mixing for both orderings.

{% include components/research-figure.html
    image="/images/research/viscoelastic/ramp-dmo-comparison.png"
    alt="Comparison of extended RAMP and DMO for two material orders under the same loading duration"
    caption="Comparison of extended RAMP and DMO for Orders A and B under a half-cycle sinusoidal load (0.3 s)."
    width="760px"
%}

The DMO-based approach is also applied to cantilevers with five and eight viscoelastic materials, as well as a three-dimensional cantilever with three viscoelastic materials.

{% include components/research-figure.html
    image="/images/research/viscoelastic/five-eight-materials.png"
    alt="Optimized cantilever topologies with five and eight viscoelastic materials"
    caption="Optimized material distributions with (a) five and (b) eight viscoelastic materials."
    width="760px"
%}

{% include components/research-figure.html
    image="/images/research/multimaterial-3d.png"
    alt="Optimized three-dimensional cantilever with three viscoelastic material phases, shown from two viewpoints"
    caption="Optimized three-dimensional cantilever with three viscoelastic materials, shown from two viewpoints."
    width="70%"
%}

The three-dimensional example illustrates the application of the framework beyond planar material layouts.

### Influence of dynamic loading

In a related cantilever example, the duration of a single-cycle sinusoidal load is varied. Short loading durations increase the influence of inertia on the optimal layout, whereas longer durations favor stiffness-driven load paths. The resulting changes in topology illustrate the importance of transient effects when optimizing structures under dynamic loading.

{% include components/research-figure.html
    image="/images/research/viscoelastic/loading-duration.png"
    alt="Three optimized cantilever topologies under different loading durations"
    caption="Dynamic optimal designs for loading durations of (a) 0.002 s, (b) 0.01 s, and (c) 0.5 s."
    width="760px"
%}


### Seismic design of a four-story building

The proposed framework is applied to the design of lateral force-resisting systems in a four-story building subjected to seismic excitation. The design domain comprises three viscoelastic material phases, while the non-design domain consists of an elastic material. Three optimization problems are investigated under material volume fraction constraints: displacement minimization, energy dissipation maximization, and peak inter-story drift ratio minimization.

{% include components/research-figure.html
    image="/images/research/viscoelastic/high_rise_building.png"
    alt="Four-story building structural model and applied acceleration history"
    caption="Four-story building model and applied seismic acceleration history."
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


The three objectives produce different material layouts and structural responses. The displacement histories for the energy dissipation maximization and peak inter-story drift ratio minimization designs are compared below to illustrate their different floor-wise motions.

{% include components/research-figure.html
    image="/images/research/viscoelastic/building-drift1.png"
    alt="Floor displacement histories for the energy dissipation maximization design"
    caption="Floor displacement histories for the energy dissipation maximization design."
    width="85%"
%}

{% include components/research-figure.html
    image="/images/research/viscoelastic/building-drift2.png"
    alt="Floor displacement histories for the peak inter-story drift ratio minimization design"
    caption="Floor displacement histories for the peak inter-story drift ratio minimization design."
    width="85%"
%}

The energy dissipation maximization design exhibits pronounced differences in displacement responses among floors. By contrast, the peak inter-story drift ratio minimization design shows more closely aligned floor displacement histories, indicating reduced relative motion between adjacent floors in these examples.

### Key findings

The examples highlight how candidate-material interpolation, loading duration, and the choice of objective function influence optimized layouts and dynamic responses. They also illustrate the potential of distributing viscoelastic materials to attenuate vibrations and tailor seismic response.

## References

<ol class="research-references" markdown="0">
  <li id="ref-1">M. Stolpe and K. Svanberg (2001), <strong>"An alternative interpolation scheme for minimum compliance topology optimization."</strong> <em>Structural and Multidisciplinary Optimization</em>, 22, 116–124. <a href="https://doi.org/10.1007/s001580100129">DOI: 10.1007/s001580100129</a>.</li>
  <li id="ref-2">J. Stegmann and E. Lund (2005), <strong>"Discrete material optimization of general composite shell structures."</strong> <em>International Journal for Numerical Methods in Engineering</em>, 62(14), 2009–2027. <a href="https://doi.org/10.1002/nme.1259">DOI: 10.1002/nme.1259</a>.</li>
  <li id="ref-3">N. M. Newmark (1959), <strong>"A method of computation for structural dynamics."</strong> <em>Journal of the Engineering Mechanics Division</em>, 85(3), 67–94. <a href="https://doi.org/10.1061/JMCEA3.0000098">DOI: 10.1061/JMCEA3.0000098</a>.</li>
  <li id="ref-4">T. Gao and W. Zhang (2010), <strong>"Topology optimization involving thermo-elastic stress loads."</strong> <em>Structural and Multidisciplinary Optimization</em>, 42, 725–738. <a href="https://doi.org/10.1007/s00158-010-0527-5">DOI: 10.1007/s00158-010-0527-5</a>.</li>
</ol>
