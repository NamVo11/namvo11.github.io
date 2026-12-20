---
layout: research-detail
title: "Reduced-Order Modeling for Transient Dynamic Topology Optimization"
permalink: /research/rom-to/transient-dynamics/
author_profile: true
research_parent: /research/rom-to/
research_parent_title: Reduced-Order Modeling
research_status: "Manuscript under review"
research_image: /images/research/rom-bracket.png
research_image_fallback: /images/research/rom-to.svg
research_image_alt: "Optimized three-dimensional bracket shown from three viewpoints"
research_image_caption: "Optimized 3D bracket under transient dynamic loading."
research_references:
  - rom-transient
research_skills:
  - "Projection-based reduced-order modeling (POD and incremental SVD)"
  - "Large-scale sparse linear algebra and numerical solver development"
  - "Parallel computing and computational performance optimization"
  - "Numerical accuracy assessment and performance benchmarking"
research_tools:
  - "C++"
  - "Eigen"
  - "Intel MKL/PARDISO"
  - "OpenMP"
---

{% assign rom = site.data.research.rom_transient %}

{% include components/research-metrics.html items=rom.summary %}

## Overview & Motivation

Transient dynamic topology optimization requires repeated structural and sensitivity analyses over numerous time steps and optimization iterations. The computational cost becomes particularly significant for large-scale finite element models.

{% include components/research-diagram.html image="/images/research/rom-transient/motivation.svg" alt="Forward primal and backward adjoint analyses repeated during optimization" caption="Repeated large-scale linear system solves in transient dynamic topology optimization." width=680 height=330 %}

This research develops an adaptive reduced-order modeling (ROM) framework that combines information from preceding optimization iterations with newly computed solutions during the current transient analysis. The objective is to accelerate large-scale topology optimization by speeding up the solution of linear systems while maintaining sufficient accuracy in structural responses and optimization results.

## Research Contributions

- Development of a combined offline–online reduced basis update strategy to accommodate temporal response variations and structural changes during topology optimization.
- Independent integration of ROM into primal and adjoint analyses with residual-based adaptive basis enrichment.
- Efficient ROM/FOM implementation through conditional matrix factorization and reuse of system matrices.
- Investigation of the relationship between reduced basis rank, solution accuracy, model size, and computational efficiency.

## Methodology

### Projection-based reduced-order modeling

The full-order linear system is projected onto a low-dimensional subspace using Galerkin projection. The reduced basis represents dominant characteristics of **previously computed solutions**, allowing a much smaller system to be solved.

<figure class="research-visual research-diagram" markdown="0">
  <img
    src="{{ '/images/research/rom-transient/projection.svg' | relative_url }}"
    alt="Galerkin projection from a full-order sparse system to a smaller reduced-order system"
    width="680" height="235" loading="lazy"
    style="display:block; width:100%; max-width:680px; height:auto; margin:0 auto;">

  <div style="display:flex; flex-wrap:wrap; gap:0.5em 1.2em; align-items:start; margin-top:0.6em;">
    <div style="flex:1 1 240px; min-width:0; text-align:center;">
      <div style="font-size:0.88em; font-weight:600;">Full-order equation</div>
      <div class="research-math-display" style="overflow-x:auto; margin:0.25em 0;" markdown="0">
<math xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="A y equals b">
  <mrow><mi mathvariant="bold">A</mi><mi mathvariant="bold">y</mi><mo>=</mo><mi mathvariant="bold">b</mi></mrow>
</math>
      </div>
    </div>
    <div style="flex:1 1 240px; min-width:0; text-align:center;">
      <div style="font-size:0.88em; font-weight:600;">Reduced-order equation</div>
      <div class="research-math-display" style="overflow-x:auto; margin:0.25em 0;" markdown="0">
<math xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="Phi transpose A Phi times theta equals Phi transpose b">
  <mrow>
    <mo>(</mo><msup><mi>Φ</mi><mi mathvariant="normal">T</mi></msup><mi mathvariant="bold">A</mi><mi>Φ</mi><mo>)</mo>
    <mi mathvariant="bold">θ</mi><mo>=</mo>
    <msup><mi>Φ</mi><mi mathvariant="normal">T</mi></msup><mi mathvariant="bold">b</mi>
  </mrow>
</math>
      </div>
    </div>
  </div>

  <div style="text-align:center; margin:0.2em 0 0.75em;">
    <span style="font-size:0.88em; font-weight:600;">Solution approximation</span>
    <div class="research-math-display" style="overflow-x:auto; margin:0.2em 0;" markdown="0">
<math xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="y is approximately Phi theta">
  <mrow><mi mathvariant="bold">y</mi><mo>≈</mo><mi>Φ</mi><mi mathvariant="bold">θ</mi></mrow>
</math>
    </div>
  </div>

  <div style="border-top:1px solid var(--global-border-color, #d8dde1); padding-top:0.7em;">
    <strong>Reduced basis</strong>
    <div class="research-math-display" style="text-align:center; overflow-x:auto; margin:0.45em 0;" markdown="0">
<math xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="Phi equals a matrix of r basis vectors, with N rows and r columns, where r is much smaller than N">
  <mrow>
    <mi>Φ</mi><mo>=</mo><mo>[</mo>
    <msub><mi mathvariant="bold">φ</mi><mn>1</mn></msub><mo>,</mo>
    <mo>…</mo><mo>,</mo><msub><mi mathvariant="bold">φ</mi><mi>r</mi></msub>
    <mo>]</mo><mo>∈</mo>
    <msup><mi mathvariant="double-struck">R</mi><mrow><mi>N</mi><mo>×</mo><mi>r</mi></mrow></msup>
    <mo>,</mo><mspace width="1em"/><mi>r</mi><mo>≪</mo><mi>N</mi>
  </mrow>
</math>
    </div>
    <p style="font-size:0.9em; margin:0.5em 0 0;">
      Each basis vector <math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="phi subscript i"><msub><mi mathvariant="bold">φ</mi><mi>i</mi></msub></math> captures a dominant pattern in previously computed full-order solutions. The reduced coordinates <math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="theta belongs to R to the power r"><mrow><mi mathvariant="bold">θ</mi><mo>∈</mo><msup><mi mathvariant="double-struck">R</mi><mi>r</mi></msup></mrow></math> combine these patterns to approximate the full-order solution. The basis is constructed using POD and enriched through incremental SVD.
    </p>
  </div>

  <figcaption>Galerkin projection onto a reduced subspace.</figcaption>
</figure>

<div class="research-visual research-rank" data-rom-rank>
  <div class="research-visual__title">Explore the reduced system dimension</div>
  <div class="research-rank__line"><label for="rom-rank">Reduced basis rank</label><strong data-rank-value>20</strong></div>
  <input type="range" id="rom-rank" min="5" max="100" step="5" value="20">
  <div class="research-rank__systems">
    <div>Full-order system<strong>1,195,920 × 1,195,920</strong></div>
    <div aria-hidden="true">→</div>
    <div>Reduced system<strong data-rank-dimension>20 × 20</strong></div>
  </div>
  <div class="research-metrics">
    <div class="research-metric"><span class="research-metric__value" data-rank-factor>59,796×</span><span class="research-metric__label">Dimension reduction factor</span></div>
    <div class="research-metric"><span class="research-metric__value" data-rank-entries>400</span><span class="research-metric__label">Reduced matrix entries</span></div>
  </div>
  <div class="research-note">Illustrative dimensional comparison, not a prediction of computational speed-up or memory savings.</div>
</div>

### Integration into primal and adjoint analyses

The same ROM/FOM solution procedure is independently applied to the primal and adjoint systems using separate reduced bases. A relative residual indicator evaluates each reduced solution. If the prescribed criterion is not satisfied, the full-order solution is computed and incorporated into the reduced basis before continuing the time integration.

{% include components/research-diagram.html image="/images/research/rom-transient/rom-fom.svg" alt="Residual decision determines acceptance of a reduced solution or full-order solve and incremental basis update" caption="Residual-based adaptive ROM/FOM solution procedure." width=680 height=320 %}

<div style="text-align:center;font-family:serif;font-size:1.05em;margin:1em 0;">e<sub>ROM</sub> = ‖Aỹ − b‖<sub>2</sub> / ‖b‖<sub>2</sub></div>

### Combined offline–online basis update strategy

The proposed strategy addresses changes in structural properties between optimization iterations and variations in the transient response within each iteration.

**Offline basis construction:** Proper Orthogonal Decomposition (POD) is performed between consecutive optimization iterations using the entire preceding solution trajectory, including accepted ROM and FOM solutions.

**Online basis enrichment:** During the current transient analysis, the inherited basis is adaptively enriched through incremental singular value decomposition (ISVD) whenever an additional full-order solution is required.

{% include components/research-diagram.html image="/images/research/rom-transient/basis-update.svg" alt="Time-step trajectories linked by offline POD with online incremental SVD at selected full-order solves" caption="Combined offline–online basis update strategy. Solve locations are illustrative." width=680 height=340 %}

The combined strategy retains previously acquired information while adapting to newly encountered structural responses, without a separate pre-training stage.

### Efficient numerical implementation

To achieve practical computational savings, the ROM/FOM procedure is integrated with an efficient sparse direct solver.

- **Conditional factorization:** Factorize full-order matrices only when the corresponding FOM solve is required.
- **Factorization reuse:** Reuse available factorizations across time steps and between primal and adjoint analyses when applicable.
- **Reduced matrix reuse:** Avoid repeated system matrix projections while the reduced basis and system matrix remain unchanged.

## Numerical Results

### Influence of offline basis rank

A two-dimensional cantilever beam is subjected to different excitation frequencies. The objective is to minimize the L2-norm of dynamic compliance under a material volume constraint. Three ROM configurations (ROM0, ROM5 and ROM10) use offline ranks of 0, 5 and 10 with the same maximum basis rank.

{% include components/research-metrics.html items=rom.cantilever %}

{% include components/research-figure.html
    image="/images/research/rom-transient/cantilever-model.png"
    alt="Cantilever geometry and single-cycle sinusoidal loading"
    caption="Cantilever model and applied load."
    width="720px"
%}

{% include components/research-topologies.html %}

{% include components/research-chart.html chart=rom.fom_ratio caption="The inherited offline basis substantially reduces full-order solves under higher-frequency excitation." %}
{% include components/research-chart.html chart=rom.speedup caption="The most efficient offline rank depends on the excitation frequency." %}

At 20 Hz, the transient responses are effectively represented even without an offline basis. At 125 Hz, inheriting more information from the preceding iteration reduces the number of required FOM solves. However, ROM10 does not outperform ROM5 in total computational time, illustrating the trade-off between FOM solves and reduced-system costs.

### Influence of model size and computational cost

Finer meshes are used to examine the computational efficiency of the framework. Although ROM reduces primal and adjoint solution times, the overall speed-up also depends on the cost of matrix factorization, projection, and basis updates.

{% include components/research-chart.html chart=rom.mesh caption="The overall speed-up decreases with mesh refinement in these examples." %}

| Mesh | Absolute objective difference | Mean absolute density difference |
| --- | ---: | ---: |
{% for item in rom.mesh_accuracy %}| {{ item.mesh }} | {{ item.objective }} | {{ item.density }} |
{% endfor %}

{% include components/research-figure.html
    image="/images/research/rom-transient/solve-cost.png"
    alt="Relative costs of accepted and rejected ROM solves for three mesh resolutions"
    caption="Computational cost of accepted and rejected ROM solves relative to an original FOM solve."
    width="500px"
%}

For larger models, rejected ROM solves incur greater relative computational overhead. Higher ROM acceptance rates therefore become increasingly important for achieving computational savings. Different material distributions may also correspond to local optima with comparable objective values.

## Large-Scale Computational Performance

### Three-dimensional bracket

The proposed framework is applied to a three-dimensional bracket subjected to complex transient loads constructed by superposing multiple sinusoidal components. The model contains more than one million degrees of freedom.

{% include components/research-metrics.html items=rom.bracket %}

{% include components/research-figure.html
    image="/images/research/rom-transient/bracket-model.png"
    alt="Three-dimensional bracket geometry, fixed regions and applied load positions"
    caption="Bracket geometry and boundary conditions."
    width="720px"
%}

<div class="research-visual">
  <div class="research-visual__title">Transient loading histories</div>
  <svg id="rom-loading-chart" width="680" height="280" viewBox="0 0 680 280" style="display:block;width:100%;height:auto;" role="img" aria-label="Applied Fx and Fz load histories calculated from the specified sinusoidal components">
    <g fill="currentColor" font-size="13" font-family="Arial,sans-serif">
      <text x="340" y="18" text-anchor="middle">Applied load (kN)</text>
      <text x="340" y="270" text-anchor="middle">Time (s)</text>
    </g>
  </svg>
  <div class="research-legend"><span><span class="research-swatch" style="--series-color:#527fae"></span>Fₓ</span><span><span class="research-swatch" style="--series-color:#b55d43"></span>F𝓏</span></div>
  <script type="application/json" id="rom-loading-data">{{ rom.loading | jsonify }}</script>
  <noscript>Load components are superpositions of six sinusoidal functions over 0.12 s.</noscript>
</div>

### Accuracy and reduction effectiveness

The optimized topology obtained using ROM5 agrees closely with the original FOM result. The absolute difference in final objective value is 0.023%, and the mean absolute density difference is 0.016%.

{% include components/research-acceptance.html items=rom.acceptance %}

{% include components/research-figure.html
    image="/images/research/rom-transient/fom-history.png"
    alt="Primal and adjoint full-order solve histories across optimization iterations and time steps"
    caption="Full-order solve histories for the primal and adjoint analyses."
    width="720px"
%}

### Computational performance

{% include components/research-metrics.html items=rom.timing %}

{% include components/research-comparison.html chart=rom.cost %}

{% include components/research-metrics.html items=rom.solve_speedup %}

The combination of adaptive model reduction and conditional factorization substantially reduces the computational cost. The overall optimization time decreases from approximately 46.1 hours to 16.4 hours, while maintaining close agreement with the full-order optimization results.

<script defer src="{{ '/assets/js/research-visuals.js' | relative_url }}"></script>
