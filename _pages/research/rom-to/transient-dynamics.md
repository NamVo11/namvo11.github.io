---
layout: research-detail
title: "Reduced-Order Modeling for Transient Dynamic Topology Optimization"
permalink: /research/rom-to/transient-dynamics/
author_profile: true
research_parent: /research/rom-to/
research_parent_title: Reduced-Order Modeling
research_status: "Manuscript under review"
research_references:
  - rom-transient
research_skills:
  - "Projection-based reduced-order modeling (POD and incremental SVD)"
  - "Large-scale sparse linear algebra and numerical solver development"
  - "Parallel computing and computational performance optimization"
research_tools:
  - "C++"
  - "Eigen"
  - "Intel MKL/PARDISO"
  - "OpenMP"
---
<!--
{% assign rom = site.data.research.rom_transient %}

{% include components/research-metrics.html items=rom.summary %}
-->

## Overview & Motivation

Transient dynamic topology optimization requires repeated structural and sensitivity analyses over numerous time steps and optimization iterations. The repeated solution of large-scale linear systems constitutes a major computational bottleneck, making the computational cost particularly significant for large-scale finite element models.

{% include components/research-figure.html
    image="/images/research/rom-transient/motivation.svg"
    alt="Repeated primal and adjoint linear system solves during transient dynamic topology optimization"
    caption="Repeated primal and adjoint linear system solves during transient dynamic topology optimization."
    width="680px"
%}

This research develops an adaptive reduced-order modeling (ROM) framework that combines information from preceding optimization iterations with newly computed solutions during the current transient analysis. The objective is to accelerate large-scale topology optimization by speeding up the solution of linear systems while maintaining sufficient accuracy in structural responses and optimization results.

## Research Contributions

- Development of a combined offline–online reduced basis update strategy to accommodate temporal response variations and structural changes during topology optimization.
- Independent integration of ROM into primal and adjoint analyses with residual-based adaptive basis enrichment.
- Investigation of the relationship between reduced basis rank, solution accuracy, model size, and computational efficiency.

## Methodology

### Projection-based reduced-order modeling

The full-order linear system is approximated in a lower-dimensional subspace using Galerkin projection. The reduced basis <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Φ</mi><mo>=</mo><mo>[</mo><msub><mi mathvariant="bold">φ</mi><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi mathvariant="bold">φ</mi><mi>r</mi></msub><mo>]</mo><mo>∈</mo><msup><mi mathvariant="double-struck">R</mi><mrow><mi>N</mi><mo>×</mo><mi>r</mi></mrow></msup></mrow></math>, with <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>r</mi><mo>≪</mo><mi>N</mi></mrow></math>, consists of basis vectors representing dominant patterns of previously computed full-order solutions. Each vector <math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi mathvariant="bold">φ</mi><mi>i</mi></msub></math> is a full-order vector, while the reduced coordinates <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi mathvariant="bold">θ</mi><mo>∈</mo><msup><mi mathvariant="double-struck">R</mi><mi>r</mi></msup></mrow></math> provide the coefficients for approximating the solution. In this work, the basis is constructed using POD and enriched through incremental SVD.

{% include components/research-figure.html
    image="/images/research/rom-transient/galerkin-projection.svg"
    alt="Galerkin projection from a full-order system of dimension N to a reduced-order system of dimension r"
    caption="Galerkin projection from the full-order to the reduced-order system."
    width="760px"
%}

<!--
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
-->

### ROM/FOM solution procedure in topology optimization

The same ROM/FOM solution procedure is independently applied to the primal and adjoint systems using separate reduced bases. A relative residual indicator evaluates each reduced solution. If the prescribed criterion is not satisfied, the full-order solution is computed and incorporated into the reduced basis before continuing the time integration.

{% include components/research-figure.html
    image="/images/research/rom-transient/rom-fom1.svg"
    alt="Residual decision determines acceptance of a reduced solution or full-order solve and incremental basis update"
    caption="Residual-based adaptive ROM/FOM solution procedure."
    width="50%"
%}

<!--
<div style="text-align:center; font-family:serif; font-size:1.05em; margin:1em 0;">
  e<sub>ROM</sub> =
  <span style="display:inline-flex; flex-direction:column; vertical-align:middle; text-align:center;">
    <span style="border-bottom:1px solid currentColor; padding:0 5px;">
      ‖<strong>Aỹ</strong> − <strong>b</strong>‖<sub>2</sub>
    </span>
    <span style="padding:0 5px;">
      ‖<strong>b</strong>‖<sub>2</sub>
    </span>
  </span>
</div>
-->

### Combined offline–online basis update strategy

The proposed strategy addresses changes in structural properties between optimization iterations and variations in the transient response within each iteration. It consists of two complementary steps:

- **Offline basis construction:** Proper Orthogonal Decomposition (POD) is performed between consecutive optimization iterations using the entire preceding solution trajectory, including accepted ROM and FOM solutions.

- **Online basis enrichment:** At the start of the current optimization iteration, the online basis is initialized using the offline basis. During transient analysis, it is adaptively enriched through incremental singular value decomposition (ISVD) whenever an additional full-order solution is required.

The combined strategy retains previously acquired information while adapting to newly encountered structural responses, without a separate pre-training stage.

{% include components/research-figure.html
    image="/images/research/rom-transient/basis-update1.svg"
    alt="Offline POD basis construction between optimization iterations and online incremental SVD enrichment during the current transient analysis"
    caption="Combined offline–online basis update strategy."
    width="680px"
%}

### Efficient numerical implementation

For a fixed design within each optimization iteration, the initial and effective system matrices can each be factorized once and reused for subsequent time steps and adjoint sensitivity solves. This avoids redundant matrix factorizations and reduces computational cost.

## Numerical Results

### Influence of offline basis rank

A two-dimensional cantilever beam discretized with a 300 × 100 mesh is considered under excitation frequencies of 20 and 125 Hz. The objective is to minimize the L2-norm of dynamic compliance under a material volume constraint of 0.4. Three ROM configurations (ROM0, ROM5 and ROM10) use offline ranks of 0, 5 and 10 with the same maximum basis rank of 20.

{% include components/research-metrics.html items=rom.cantilever %}

{% include components/research-figure.html
    image="/images/research/rom-transient/cantilever-model.png"
    alt="Cantilever geometry and single-cycle sinusoidal loading"
    caption="Cantilever model and applied load."
    width="720px"
%}

{% include components/research-topologies.html %}

{% include components/research-acceptance.html
    chart=rom.fom_ratio
    caption="Full-order and accepted reduced-order solve ratios at 125 Hz for the three offline basis configurations."
%}

{% include components/research-chart.html
    chart=rom.speedup
    caption="Overall computational speed-up at 20 and 125 Hz for different offline basis ranks."
%}

At 20 Hz, the transient responses are effectively represented even without an offline basis. At 125 Hz, inheriting more information from the preceding iteration reduces the number of required FOM solves. However, ROM10 does not outperform ROM5 in total computational time, illustrating the trade-off between FOM solves and reduced-system costs.

### Influence of model size and computational cost

The 300 × 100 cantilever case presented above serves as the baseline. At 125 Hz, ROM5 is further evaluated on two finer meshes (600 × 200 and 900 × 300) to investigate the influence of model size on computational cost.

{% include components/research-acceptance.html
    chart=rom.mesh_fom_ratio
    caption="Full-order and accepted reduced-order solve ratios at 125 Hz (ROM5) for the two finer meshes; the 300 × 100 baseline is reported above."
%}

For the two finer meshes, the FOM-solve ratios increase only moderately: from 7.48% to 8.13% for the primal analysis and from 6.82% to 7.59% for the adjoint analysis. Therefore, the proportion of required full-order solves remains relatively low as the mesh is refined.

{% include components/research-chart.html
    chart=rom.mesh
    caption="Overall computational speed-up at 125 Hz (ROM5), including the 300 × 100 baseline presented above."
%}

The overall speed-up, measured against the corresponding FOM optimization at each mesh resolution, decreases from 2.05× for the 300 × 100 baseline to 1.83× for the 600 × 200 mesh and 1.71× for the 900 × 300 mesh. Despite the relatively similar FOM-solve ratios of the two finer meshes, the reduced speed-up reflects the increasing relative cost of rejected ROM solves, particularly online basis updates and reduced-system matrix recomputation, together with computational costs that ROM does not eliminate, such as matrix factorization and other optimization operations.

The absolute objective difference and mean absolute density difference are reported below.

| Mesh | Absolute objective difference | Mean absolute density difference |
| --- | ---: | ---: |
{% for item in rom.mesh_accuracy %}| {{ item.mesh }} | {{ item.objective }} | {{ item.density }} |
{% endfor %}

<!--
{% include components/research-figure.html
    image="/images/research/rom-transient/solve-cost.png"
    alt="Relative costs of accepted and rejected ROM solves for three mesh resolutions"
    caption="Computational cost of accepted and rejected ROM solves relative to an original FOM solve."
    width="500px"
%}
-->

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

<figure class="research-visual">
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
  <figcaption>Transient load histories applied to the three-dimensional bracket.</figcaption>
</figure>

### Accuracy and reduction effectiveness

The optimized topology obtained using ROM5 agrees closely with the original FOM result. The absolute difference in final objective value is 0.023%, and the mean absolute density difference is 0.016%.

{% include components/research-acceptance.html
    items=rom.acceptance
    caption="Full-order and accepted reduced-order solve ratios for the primal and adjoint analyses of the three-dimensional bracket."
%}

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
