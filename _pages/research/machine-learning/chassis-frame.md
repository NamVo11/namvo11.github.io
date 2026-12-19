---
layout: research-detail
title: "Machine Learning-Based Structural Response Prediction: A Chassis-Frame Benchmark Study"
permalink: /research/machine-learning/chassis-frame/
author_profile: true
research_parent: /research/machine-learning/
research_parent_title: Machine Learning for Structural Mechanics
research_status: "Engineering benchmark study · Quantitative evaluation"
---

## Overview & Motivation

Finite element analysis (FEA) is widely used to evaluate structural responses under different loading and design conditions. However, repeated high-fidelity simulations can be computationally expensive, particularly in parametric studies and structural design optimization.

Machine learning-based surrogate models offer a complementary approach by learning the relationship between structural parameters and their corresponding mechanical responses from numerical simulation data.

This study investigates the application of a geometry-aware neural operator to structural response prediction using an automotive chassis-frame model as a benchmark. The primary objective is to evaluate predictive accuracy and computational potential of machine learning-based surrogate modeling for structural analysis, using LS-DYNA simulation results as reference solutions.

## Background & Methodology

### Machine Learning-Based Structural Response Prediction

Machine learning-based surrogate models aim to approximate the relationship between structural properties, loading conditions, and the resulting mechanical responses.

In a general structural analysis problem, the input and output can be expressed as:

<div class="research-visual" style="display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:0.65rem; margin:1.2rem 0; padding:1rem;" markdown="0">
  <div style="border:1px solid #b8c2ce; border-radius:8px; padding:0.7rem 0.9rem; font-weight:600;">Structural Inputs</div>
  <span style="font-size:1.4rem;" aria-hidden="true">→</span>
  <div style="border:1px solid #b8c2ce; border-radius:8px; padding:0.7rem 0.9rem; font-weight:600;">Neural Network</div>
  <span style="font-size:1.4rem;" aria-hidden="true">→</span>
  <div style="border:1px solid #b8c2ce; border-radius:8px; padding:0.7rem 0.9rem; font-weight:600;">Structural Responses</div>
</div>

**Structural Inputs** may include structural geometry, material properties, thickness distributions, boundary conditions, and applied loads.

**Structural Responses** may include displacement, stress, strain, and other response fields, potentially evaluated at multiple loading stages or time steps.

The neural network is trained using reference solutions obtained from numerical simulations, such as finite element analysis (FEA), to approximate structural responses for new input conditions.

### GeoTransolver and Geometry-Aware Attention

Recent developments in neural operators have introduced transformer-based architectures capable of learning complex relationships between spatially distributed input and output fields.

Transolver <span class="research-citation">[<a href="#ref-1">1</a>]</span> employs a **Physics-Attention** mechanism, in which input features are mapped into a reduced set of learned physical-state representations. Self-attention is performed over these representations, and the resulting information is projected back to the original mesh nodes. This process can be summarized as **Slice → Attention → Deslice**. By performing attention over a reduced number of latent representations instead of directly across all mesh nodes, the model enables efficient information exchange over large computational domains.

GeoTransolver extends this concept by introducing **Geometry-Aware Latent Embeddings (GALE)**, which incorporate geometric information and global operating conditions into the attention mechanism. This helps preserve geometric and parameter-dependent context throughout the network <span class="research-citation">[<a href="#ref-2">2</a>]</span>. Furthermore, the **Fast Low-rank Attention Routing Engine (FLARE)** provides an efficient attention mechanism designed to reduce computational and memory requirements while preserving global information exchange <span class="research-citation">[<a href="#ref-4">4</a>]</span>.

For this benchmark, I use the open-source **NVIDIA PhysicsNeMo** framework and its GeoTransolver implementation <span class="research-citation">[<a href="#ref-3">3</a>, <a href="#ref-4">4</a>]</span>, with the **GALE–FLARE attention configuration**. The model incorporates geometric information and global design/loading parameters, while the optional local-feature extraction module is disabled.

### One-Shot Prediction

The one-shot approach predicts the complete sequence of structural responses in a **single forward pass**, directly mapping the initial configuration and input parameters to the response fields at all predefined evaluation steps <span class="research-citation">[<a href="#ref-3">3</a>]</span>.

The prediction can be expressed as:

<div class="research-math-display" style="text-align:center; margin:1.25em 0; overflow-x:auto;" markdown="0">
\[
\left[\hat{\mathbf q}^{(1)},\ldots,\hat{\mathbf q}^{(T)}\right]
=\mathcal G_{\theta}(\mathbf s_0,\mathbf p).
\]
</div>

Here, <span class="research-math-inline" markdown="0">\(\mathbf s_0\)</span> represents the initial structural configuration, <span class="research-math-inline" markdown="0">\(\mathbf p\)</span> denotes the global design features, and <span class="research-math-inline" markdown="0">\(\hat{\mathbf q}^{(t)}\)</span> represents the predicted structural response fields at load step <span class="research-math-inline" markdown="0">\(t\)</span>.

For each training sample, the model minimizes the **Mean Squared Error (MSE)** over all nodes, response components, and predicted load steps:

<div class="research-math-display" style="text-align:center; margin:1.25em 0; overflow-x:auto;" markdown="0">
\[
\mathcal L_{\mathrm{MSE}}
=\frac{1}{NTD}
\sum_{t=1}^{T}
\sum_{i=1}^{N}
\sum_{j=1}^{D}
\left(
\hat{\tilde q}_{i,j}^{(t)}
-\tilde q_{i,j}^{(t)}
\right)^2.
\]
</div>

Here, <span class="research-math-inline" markdown="0">\(N\)</span>, <span class="research-math-inline" markdown="0">\(T\)</span>, and <span class="research-math-inline" markdown="0">\(D\)</span> denote the numbers of nodes, predicted load steps, and response components, respectively. The notations <span class="research-math-inline" markdown="0">\(\tilde{(\cdot)}\)</span> and <span class="research-math-inline" markdown="0">\(\hat{(\cdot)}\)</span> denote normalized and predicted response quantities, respectively. Unlike autoregressive approaches, which sequentially generate each state using previous predictions, the one-shot approach predicts all predefined states simultaneously. This avoids recursive error accumulation and eliminates the need for sequential model evaluations <span class="research-citation">[<a href="#ref-3">3</a>]</span>.

## Benchmark Configuration

### Finite Element Model and Loading Conditions

The benchmark considers an automotive chassis frame subjected to torsional loading. Two opposing vertical forces are applied to induce torsional deformation of the structure.

The finite element model consists of **34,316 nodes** and **33,012 shell elements**.

<figure style="width: 80%; margin: 0 auto;">
  <img src="{{ '/images/research/chassis-frame/chassis_BC.svg' | relative_url }}"
       alt="Chassis finite element model, boundary conditions, and applied loads"
       style="width: 100%; height: auto; display: block;">
  <figcaption>Figure 1. FE model and boundary conditions.</figcaption>
</figure>

### Dataset Generation

A full-factorial Design of Experiments (DoE) was constructed by varying the thickness of a selected chassis section and the signed values of two opposing vertical forces.

| Design parameter | Range | Levels |
|---|---|---|
| Shell thickness | 4.0–7.0 mm | 9 |
| Negative Z-direction force | −8,000 to −4,000 N | 5 |
| Positive Z-direction force | 4,000 to 8,000 N | 5 |
| **Total combinations** | | **225** |

For each parameter combination, an **implicit nonlinear static analysis** was performed using **LS-DYNA**, with the applied loading divided into **10 load steps**, producing 11 output states including the initial configuration. The simulation results were subsequently converted from LS-DYNA D3Plot files into VTP format for neural network training and evaluation. The resulting dataset consists of **225 simulation cases**, divided into **216 training cases** and **9 test cases**.

### Neural Network Configuration and Prediction Targets

The benchmark employs GeoTransolver from NVIDIA PhysicsNeMo, using the GALE–FLARE attention mechanism and a one-shot prediction strategy. The network is configured with **6 layers and 128 latent slices**.

**Network Inputs and Outputs**

The neural network receives two groups of input parameters:

- **Nodal inputs:** Initial coordinates (X, Y, Z) and nodal shell thickness.
- **Global inputs:** Thickness of the selected chassis section and the signed values of the two applied vertical forces.

For each node, the model predicts three displacement components (<span class="research-math-inline" markdown="0">\(u_x,u_y,u_z\)</span>), von Mises stress (<span class="research-math-inline" markdown="0">\(\sigma_{\mathrm{vm}}\)</span>), and equivalent strain (<span class="research-math-inline" markdown="0">\(\varepsilon_{\mathrm{eq}}\)</span>) across **10 load steps**, resulting in **50 output values per node**.

The deformed configurations can be reconstructed by adding the predicted displacement to the initial coordinates.

**Data Normalization and Training**

The input coordinates and output response fields are normalized separately. Displacement components are standardized using their own mean and standard deviation, while stress and strain are independently normalized. All normalization statistics are computed from the training dataset and consistently applied during testing.

The model is trained using **Mean Squared Error (MSE)** on normalized response fields, with the **AdamW optimizer**, a constant learning rate of <span class="research-math-inline" markdown="0">\(10^{-4}\)</span>, and a training configuration of **1,000 epochs**.

## Results & Evaluation

### Training Evolution

The model was trained for **1,000 epochs** using Mean Squared Error (MSE) loss on normalized structural response fields. The training loss decreased from approximately **2.05 × 10⁻¹** at the first epoch to **2.83 × 10⁻⁴** at the final epoch, with fluctuations during the later stages of training.

<figure style="width: 80%; margin: 0 auto;">
  <img src="{{ '/images/research/chassis-frame/results/training-loss.png' | relative_url }}"
       alt="Training loss over 1,000 epochs"
       style="width: 100%; height: auto; display: block;">
  <figcaption>Figure 2. Training MSE loss versus epoch.</figcaption>
</figure>

### Evaluation

Of the **10 held-out test cases**, **nine** had paired inference and reference outputs in the evaluated results. Each of these nine samples contributed 10 predicted load steps, giving 90 sample–step comparisons. Prediction accuracy was quantified using the **Relative L₂ Error (%)** for displacement, von Mises stress, and equivalent strain:

<div class="research-math-display" style="text-align:center; margin:1.25em 0; overflow-x:auto;" markdown="0">
\[
E_{q,s}^{(t)}
=
100\sqrt{
\frac{
\displaystyle\sum_{i=1}^{N}
\left\|\hat{q}_{s,i}^{(t)}-q_{s,i}^{(t)}\right\|_2^2
}{
\displaystyle\sum_{i=1}^{N}
\left\|q_{s,i}^{(t)}\right\|_2^2
}
}.
\]
</div>

Here, <span class="research-math-inline" markdown="0">\(N\)</span> is the number of nodes, <span class="research-math-inline" markdown="0">\(s\)</span> identifies a test sample, and <span class="research-math-inline" markdown="0">\(t\)</span> identifies a load step. At each node, <span class="research-math-inline" markdown="0">\(q_{s,i}^{(t)}\in\mathbb{R}^{d_q}\)</span> denotes the reference response and <span class="research-math-inline" markdown="0">\(\hat q_{s,i}^{(t)}\)</span> its prediction. The response dimension is <span class="research-math-inline" markdown="0">\(d_q=3\)</span> for the displacement vector and <span class="research-math-inline" markdown="0">\(d_q=1\)</span> for von Mises stress or equivalent strain. Errors are calculated using physical response values, not normalized training targets.

Two representative test samples are presented below, corresponding to the lowest and highest **mean displacement error over the 10 load steps** among the evaluated cases. The error curves and DoE parameters are aligned by sample.

<style>
/* Chassis evaluation: per-sample plot, visualization, and DoE metrics. */
.chassis-evaluation-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.15rem;
  align-items: start;
  margin: 1.15rem 0 0.5rem;
}
.chassis-evaluation-sample { min-width: 0; }
.chassis-evaluation-sample__plot {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 5px;
}
.page__content .chassis-evaluation-sample__details {
  font-size: 0.88rem;
  line-height: 1.6;
  margin: 0;
  text-align: left;
}
.chassis-evaluation-sample__details strong {
  display: block;
  margin-bottom: 0.2rem;
  font-size: 1rem;
}
.chassis-evaluation-sample__details .chassis-evaluation-sample__parameters {
  display: block;
}
.chassis-evaluation-sample__details .chassis-evaluation-sample__metrics {
  display: block;
  margin-top: 0.38rem;
}
@media (max-width: 900px) {
  .chassis-evaluation-grid { grid-template-columns: 1fr; max-width: 540px; margin-left: auto; margin-right: auto; }
}
</style>
<figure style="width: 100%; margin: 0 auto;">
  <div class="chassis-evaluation-grid" markdown="0">

    <section class="chassis-evaluation-sample">
      <a href="{{ '/images/research/chassis-frame/results/run176.png' | relative_url }}">
        <img class="chassis-evaluation-sample__plot"
             src="{{ '/images/research/chassis-frame/results/run176.png' | relative_url }}"
             alt="Run176 Relative L2 errors for displacement, stress and strain at 10 load steps"
             loading="lazy">
      </a>

      <a href="{{ '/images/research/chassis-frame/stress_176.svg' | relative_url }}">
        <img src="{{ '/images/research/chassis-frame/stress_176.svg' | relative_url }}"
             alt="Stress distribution for Run176"
             style="width: 100%; height: auto; display: block;"
             loading="lazy">
      </a>

      <p class="chassis-evaluation-sample__details">
        <strong>Sample 1 — Run176</strong>
        <span class="chassis-evaluation-sample__parameters">Thickness: 6.625 mm; negative Z force: −8,000 N; positive Z force: 8,000 N.</span>
        <span class="chassis-evaluation-sample__metrics">Mean errors — displacement: <b>0.55%</b>; stress: <b>1.12%</b>; strain: <b>1.20%</b>.</span>
      </p>
    </section>

    <section class="chassis-evaluation-sample">
      <a href="{{ '/images/research/chassis-frame/results/run123.png' | relative_url }}">
        <img class="chassis-evaluation-sample__plot"
             src="{{ '/images/research/chassis-frame/results/run123.png' | relative_url }}"
             alt="Run123 Relative L2 errors for displacement, stress and strain at 10 load steps"
             loading="lazy">
      </a>

      <a href="{{ '/images/research/chassis-frame/stress_123.png' | relative_url }}">
        <img src="{{ '/images/research/chassis-frame/stress_123.png' | relative_url }}"
             alt="Stress distribution for Run123"
             style="width: 100%; height: auto; display: block;"
             loading="lazy">
      </a>

      <p class="chassis-evaluation-sample__details">
        <strong>Sample 2 — Run123</strong>
        <span class="chassis-evaluation-sample__parameters">Thickness: 5.500 mm; negative Z force: −4,000 N; positive Z force: 6,000 N.</span>
        <span class="chassis-evaluation-sample__metrics">Mean errors — displacement: <b>0.96%</b>; stress: <b>1.95%</b>; strain: <b>2.15%</b>.</span>
      </p>
    </section>

  </div>

  <figcaption>Figure 3. Relative L₂ error profiles for two representative samples. The percentages shown below each sample are averaged over 10 load steps.</figcaption>
</figure>

The mean prediction error was also evaluated across all test samples **at each load step**:

<div class="research-math-display" style="text-align:center; margin:1.25em 0; overflow-x:auto;" markdown="0">
\[
\overline E_q^{(t)}
=
\frac{1}{M}\sum_{s=1}^{M}E_{q,s}^{(t)},
\]
</div>

where <span class="research-math-inline" markdown="0">\(M=9\)</span> is the number of evaluated test samples.

<figure style="width: 80%; margin: 0 auto;">
  <img src="{{ '/images/research/chassis-frame/results/mean-over-sample.png' | relative_url }}"
       alt="Mean Relative L2 Error over samples at each load step"
       style="width: 100%; height: auto; display: block;">
  <figcaption>Figure 4. Mean Relative L₂ Error across the nine samples at each load step.</figcaption>
</figure>

The mean displacement error decreases from **1.25%** at load step 1 to **0.56%** at load step 10. The mean von Mises stress error similarly decreases from **2.39%** to **1.14%**, while mean equivalent strain errors range from **1.39%** to **1.86%** across the loading steps.

To compare accuracy among design and loading conditions, the error was further averaged **over all load steps for each sample**:

<div class="research-math-display" style="text-align:center; margin:1.25em 0; overflow-x:auto;" markdown="0">
\[
\overline E_{q,s}
=
\frac{1}{T}\sum_{t=1}^{T}E_{q,s}^{(t)},
\]
</div>

where <span class="research-math-inline" markdown="0">\(T=10\)</span> is the number of predicted load steps.

<figure style="width: 80%; margin: 0 auto;">
  <img src="{{ '/images/research/chassis-frame/results/mean-over-step.png' | relative_url }}"
       alt="Mean Relative L2 Error over load steps for each sample"
       style="width: 100%; height: auto; display: block;">
  <figcaption>Figure 5. Mean Relative L₂ Error over load steps for each test sample.</figcaption>
</figure>

Run176 exhibits the lowest mean error for all three response fields, whereas Run123 has the highest mean error over load steps. Across the evaluated samples, the mean error of each sample remains below **1.0%** for displacement and **2.2%** for both stress and strain.

Finally, the overall mean error is computed over **all samples and load steps**. This is the arithmetic mean of the individual sample–step Relative L₂ percentages, rather than a single Relative L₂ norm computed from all samples pooled together:

<div class="research-math-display" style="text-align:center; margin:1.25em 0; overflow-x:auto;" markdown="0">
\[
\overline E_q
=
\frac{1}{MT}
\sum_{s=1}^{M}
\sum_{t=1}^{T}
E_{q,s}^{(t)}.
\]
</div>

| Structural response | Overall mean error (%) | Maximum sample–step error (%) |
|---|---:|---:|
| Displacement | **0.68** | 1.48 (Run123, Step 1) |
| Von Mises stress | **1.45** | 3.55 (Run219, Step 1) |
| Equivalent strain | **1.57** | 2.77 (Run219, Step 1) |

*Table 1. Overall Relative L₂ error statistics for 9 test samples and 10 load steps. The maximum denotes the largest global field error of an individual sample–step pair, not a maximum nodal error.*

The results demonstrate low global field errors for the evaluated chassis-frame configurations. Displacement achieves the lowest overall mean error (**0.68%**), followed by von Mises stress (**1.45%**) and equivalent strain (**1.57%**). The largest sample–step errors are **1.48%** (displacement, Run123 at step 1), **3.55%** (stress, Run219 at step 1), and **2.77%** (strain, Run219 at step 1).

## Discussion & Limitations

The results support accurate global prediction of displacement, stress, and strain fields for the evaluated design and loading conditions. However, Relative L₂ error measures accuracy across the entire mesh and does not directly establish the accuracy of localized stress concentrations or peak nodal values.

All evaluated cases fall within the specified DoE parameter ranges; extrapolation to unseen thicknesses or loading magnitudes outside these ranges has not been assessed. Moreover, the reported accuracy metrics do not establish computational speed-up relative to LS-DYNA, as a like-for-like runtime comparison has not been included in this evaluation.

## References

<ol class="research-references" markdown="0">
  <li id="ref-1">H. Wu, H. Luo, H. Wang, J. Wang, and M. Long (2024), <strong>"Transolver: A Fast Transformer Solver for PDEs on General Geometries."</strong> <a href="https://arxiv.org/abs/2402.02366">arXiv:2402.02366</a>.</li>
  <li id="ref-2">C. Adams, R. Ranade, R. Cherukuri, and S. Choudhry (2025), <strong>"GeoTransolver: Learning Physics on Irregular Domains Using Multi-scale Geometry Aware Physics Attention Transformer."</strong> <a href="https://arxiv.org/abs/2512.20399">arXiv:2512.20399</a>.</li>
  <li id="ref-3">M. A. Nabian, S. Chavare, D. Akhare, R. Ranade, R. Cherukuri, and S. Tadepalli (2025), <strong>"Automotive Crash Dynamics Modeling Accelerated with Machine Learning."</strong> <a href="https://arxiv.org/abs/2510.15201">arXiv:2510.15201</a>.</li>
  <li id="ref-4">D. Akhare, M. A. Nabian, C. Adams, S. Chavare, and S. Choudhry (2026), <strong>"High-Fidelity Industrial Crash Dynamics Prediction via Geometry-Aware Operator Learning with Memory-Efficient Low-Rank Attention."</strong> <a href="https://arxiv.org/abs/2605.27758">arXiv:2605.27758</a>.</li>
  
</ol>

## Source Code

**Original NVIDIA Framework**

- [NVIDIA PhysicsNeMo](https://github.com/NVIDIA/physicsnemo)
- [NVIDIA Structural Mechanics / Crash Example](https://github.com/NVIDIA/physicsnemo/tree/main/examples/structural_mechanics/crash)

**Chassis-Frame Benchmark Implementation**

- [Myphysicsnemo — Chassis-Frame Project](https://github.com/NamVo11/Myphysicsnemo/tree/Crash2026/examples/structural_mechanics/chassis_frame)
- [LS-DYNA Parametric Dataset Generation](https://github.com/NamVo11/Myphysicsnemo/tree/Crash2026/examples/structural_mechanics/LS_dataset_gen/chassis_frame)
- [MyCurator — LS-DYNA D3Plot to VTP Conversion](https://github.com/NamVo11/MyCurator/tree/Mycurator/examples/cae/chassis_d3plot_vtp)

## Related Skills

- Parametric finite element analysis and structural response evaluation.
- Neural operator modeling and geometry-aware attention.
- Machine learning-based surrogate modeling for structural mechanics.
- Scientific data processing, model training, and numerical validation.

**Tools & Libraries:** LS-DYNA · NVIDIA PhysicsNeMo · PhysicsNeMo Curator · Python · PyTorch · ParaView
