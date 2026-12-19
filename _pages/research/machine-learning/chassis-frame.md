---
layout: research-detail
title: "Machine Learning-Based Structural Response Prediction: A Chassis-Frame Benchmark Study"
permalink: /research/machine-learning/chassis-frame/
author_profile: true
research_parent: /research/machine-learning/
research_parent_title: Machine Learning for Structural Mechanics
research_status: "Engineering benchmark study · Results and evaluation in preparation"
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

**Inputs** may include structural geometry, material properties, thickness distributions, boundary conditions, and applied loads.

**Outputs** may include displacement, stress, strain, and other response fields, potentially evaluated at multiple loading stages or time steps.

The neural network is trained using reference solutions obtained from numerical simulations, such as finite element analysis (FEA), to approximate structural responses for new input conditions.

### GeoTransolver and Geometry-Aware Attention

Recent developments in neural operators have introduced transformer-based architectures capable of learning complex relationships between spatially distributed input and output fields.

Transolver employs a **Physics-Attention** mechanism, in which input features are mapped into a reduced set of learned physical-state representations. Self-attention is performed over these representations, and the resulting information is projected back to the original mesh nodes.

This process can be summarized as **Slice → Attention → Deslice**. By performing attention over a reduced number of latent representations instead of directly across all mesh nodes, the model enables efficient information exchange over large computational domains.

GeoTransolver extends this concept by introducing **Geometry-Aware Latent Embeddings (GALE)**, which incorporate geometric information and global operating conditions into the attention mechanism. This helps preserve geometric and parameter-dependent context throughout the network [3].

Furthermore, the **Fast Low-rank Attention Routing Engine (FLARE)** provides an efficient attention mechanism designed to reduce computational and memory requirements while preserving global information exchange [2].

For this benchmark, I use the open-source **NVIDIA PhysicsNeMo** framework and its GeoTransolver implementation [2, 3], with the **GALE–FLARE attention configuration** (`GALE_FA`). The model incorporates geometric information and global design/loading parameters, while the optional local-feature extraction module is disabled.

### One-Shot Prediction

The one-shot approach predicts the complete sequence of structural responses in a **single forward pass**, directly mapping the initial configuration and input parameters to the response fields at all predefined evaluation steps [2].

The prediction can be expressed as:

<div class="research-math-display" style="text-align:center; margin:1.25em 0; overflow-x:auto;" markdown="0">
\[
\left[\hat{\mathbf q}^{(1)},\ldots,\hat{\mathbf q}^{(T)}\right]
=\mathcal G_{\theta}(\mathbf s_0,\mathbf p).
\]
</div>

Here, <span class="research-math-inline" markdown="0">\(\mathbf s_0\)</span> represents the initial structural state, <span class="research-math-inline" markdown="0">\(\mathbf p\)</span> denotes the input parameters, and <span class="research-math-inline" markdown="0">\(\hat{\mathbf q}^{(k)}\)</span> represents the predicted structural response fields at the <span class="research-math-inline" markdown="0">\(k\)</span>-th evaluation step.

The model is trained by minimizing the **Mean Squared Error (MSE)** over all nodes, response components, and predicted steps:

<div class="research-math-display" style="text-align:center; margin:1.25em 0; overflow-x:auto;" markdown="0">
\[
\mathcal L_{\mathrm{MSE}}
=\frac{1}{NTD}
\sum_{k=1}^{T}
\sum_{i=1}^{N}
\sum_{j=1}^{D}
\left(
\hat{\tilde q}_{i,j}^{(k)}
-\tilde q_{i,j}^{(k)}
\right)^2.
\]
</div>

Here, <span class="research-math-inline" markdown="0">\(N\)</span>, <span class="research-math-inline" markdown="0">\(T\)</span>, and <span class="research-math-inline" markdown="0">\(D\)</span> denote the numbers of nodes, predicted steps, and response components, respectively. The tilde indicates normalized response quantities.

Unlike autoregressive approaches, which sequentially generate each state using previous predictions, the one-shot approach predicts all predefined states simultaneously. This avoids recursive error accumulation and eliminates the need for sequential model evaluations.

The NVIDIA study [2] demonstrated that one-shot prediction offers a favorable balance between accuracy and computational efficiency, with lower training overhead than iterative prediction strategies in the investigated crash benchmarks. These findings motivate the strategy here but are not performance results of the present chassis benchmark.

Whereas the NVIDIA crash studies predict transient responses, the current chassis application predicts **successive load steps of an implicit static analysis**.

## Benchmark Configuration

### Finite Element Model and Loading Conditions

The benchmark considers an automotive chassis frame subjected to torsional loading. Two opposing vertical forces are applied to induce torsional deformation of the structure.

The finite element model consists of **34,316 nodes** and **33,012 shell elements**.

![Chassis finite element model, boundary conditions, and applied loads]({{ '/images/research/chassis-frame/chassis-model.svg' | relative_url }})

### Dataset Generation

A full-factorial Design of Experiments (DoE) was constructed by varying the thickness of a selected chassis section and the magnitudes of two opposing vertical loads.

| Design parameter | Range | Levels |
|---|---|---|
| Shell thickness | 4.0–7.0 mm | 9 |
| Negative Z-direction force | −8,000 to −4,000 N | 5 |
| Positive Z-direction force | 4,000 to 8,000 N | 5 |
| **Total combinations** | | **225** |

For each parameter combination, an **implicit nonlinear static analysis** was performed using **LS-DYNA**, with the applied loading divided into **10 load steps**, producing 11 output states including the initial configuration.

The simulation results were subsequently converted from LS-DYNA D3Plot files into VTP format for neural network training and evaluation.

The resulting dataset consists of **225 simulation cases**, divided into **215 training cases** and **10 held-out test cases**.

### Neural Network Configuration and Prediction Targets

The benchmark employs GeoTransolver from NVIDIA PhysicsNeMo, using the GALE–FLARE attention mechanism and a one-shot prediction strategy. The network is configured with **6 layers and 128 latent slices**.

**Network Inputs and Outputs**

The neural network receives two groups of input parameters:

- **Nodal inputs:** Initial coordinates (X, Y, Z) and nodal shell thickness.
- **Global inputs:** Thickness of the selected chassis section and the magnitudes of the two applied forces.

For each node, the model predicts three displacement components (<span class="research-math-inline" markdown="0">\(u_x,u_y,u_z\)</span>), von Mises stress (<span class="research-math-inline" markdown="0">\(\sigma_{\mathrm{vm}}\)</span>), and equivalent strain (<span class="research-math-inline" markdown="0">\(\varepsilon_{\mathrm{eq}}\)</span>) across **10 load steps**, resulting in **50 output values per node**.

The deformed configurations can be reconstructed by adding the predicted displacement to the initial coordinates.

**Data Normalization and Training**

The input coordinates and output response fields are normalized separately. Displacement components are standardized using their own mean and standard deviation, while stress and strain are independently normalized. All normalization statistics are computed from the training dataset and consistently applied during testing.

The model is trained using **Mean Squared Error (MSE)** on normalized response fields, with the **AdamW optimizer**, a constant learning rate of <span class="research-math-inline" markdown="0">\(10^{-4}\)</span>, and a training configuration of **1,000 epochs**.

## Results & Evaluation

*To be completed after finalizing quantitative and visual comparisons against the held-out test cases.*

## Discussion & Limitations

*To be completed based on the evaluation results, including prediction accuracy, observed outliers, parameter-range generalization, and computational cost where measurements are available.*

## References

1. M. A. Nabian, S. Chavare, D. Akhare, R. Ranade, R. Cherukuri, and S. Tadepalli (2025), **"Automotive Crash Dynamics Modeling Accelerated with Machine Learning."** [arXiv:2510.15201](https://arxiv.org/abs/2510.15201).
2. D. Akhare, M. A. Nabian, C. Adams, S. Chavare, and S. Choudhry (2026), **"High-Fidelity Industrial Crash Dynamics Prediction via Geometry-Aware Operator Learning with Memory-Efficient Low-Rank Attention."** [arXiv:2605.27758](https://arxiv.org/abs/2605.27758).
3. C. Adams, R. Ranade, R. Cherukuri, and S. Choudhry (2025), **"GeoTransolver: Learning Physics on Irregular Domains Using Multi-scale Geometry Aware Physics Attention Transformer."** [arXiv:2512.20399](https://arxiv.org/abs/2512.20399).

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
