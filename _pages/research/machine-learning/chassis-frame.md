---
layout: research-detail
title: "Neural Operator-Based Structural Response Prediction: A Chassis-Frame Benchmark Study"
permalink: /research/machine-learning/chassis-frame/
author_profile: true
research_parent: /research/machine-learning/
research_parent_title: Machine Learning for Structural Mechanics
research_status: "Engineering benchmark study · Results and evaluation in preparation"
---

## Overview & Motivation

Finite element analysis (FEA) is a reliable tool for evaluating structural response, but repeated simulations over different designs and loading conditions can be computationally expensive. A data-driven surrogate model offers a complementary approach: it learns from numerical simulations and predicts structural response fields for new parameter combinations within a defined study domain.

This project investigates **neural operator-based structural response prediction** using an automotive chassis-frame model as an engineering benchmark. The goal is to evaluate how effectively a geometry-aware model can reproduce the nodal **displacement, von Mises stress, and equivalent strain** obtained from LS-DYNA simulations when shell thickness and applied loads vary.

The benchmark is an **independently configured application and evaluation** of methods made available through NVIDIA PhysicsNeMo. It is not presented as a newly invented neural operator architecture or as an established community-standard benchmark.

## Background & Methodology

### Learning structural-response operators

Conventional FEA solves governing equilibrium equations for each specified configuration and loading case. A surrogate instead approximates the mapping from the discretized geometry, material/design information, and loading parameters to the resulting response fields.

For this study, the mapping is expressed conceptually as:

<p style="text-align:center; font-family:Georgia,serif; font-size:1.12em;">
Geometry + Thickness + Loads &nbsp; → &nbsp; Displacement, Stress, Strain
</p>

The training data and reference fields come from FEA rather than from direct enforcement of the governing equations inside the neural network loss. This is therefore a **supervised, data-driven surrogate**—not a physics-informed neural network with an explicit equilibrium-residual loss.

Earlier research by Nabian et al. [1] examined mesh-based and physics-attention models for automotive crash-response surrogates, motivating the use of learned models for structural deformation histories. Akhare et al. [2] subsequently investigated geometry-aware operator learning and temporal prediction strategies for industrial-scale crash dynamics. Those studies motivate the approach here, while the chassis loading problem and benchmark configuration are distinct.

### GeoTransolver and geometry-aware attention

The model builds on **GeoTransolver**, an extension of Transolver that combines physics-aware attention over learned latent state slices with geometry/global-context information through **Geometry-Aware Latent Embeddings (GALE)** [2, 3].

Conceptually, pointwise features are projected into a smaller collection of learned physical-state representations; attention exchanges information between these representations, and the updated information is projected back to the mesh nodes. Geometry-aware context helps associate these latent interactions with the underlying structure and operating conditions.

The configuration used here selects **GALE with FLARE-based self-attention** (`attention_type: GALE_FA`), often referred to as a GeoFLARE-style configuration. The attention mechanism and neural network backbone are **from the NVIDIA framework**, not proposed as new contributions of this project. The current chassis configuration uses geometric and global-condition context without enabling the optional local-feature extraction path (`include_local_features: false`).

### One-shot temporal prediction

A one-shot strategy predicts all selected future response frames from the initial configuration and simulation parameters in a **single model evaluation**, rather than using each predicted frame to generate the next one. This differs from an autoregressive rollout, in which errors may propagate from step to step.

The present model predicts **10 response frames** following the initial state. For each mesh node, the five target quantities are three displacement components, von Mises stress, and equivalent strain. The resulting output comprises **50 channels per node** (10 frames × 5 fields). One-shot prediction is one of the temporal strategies evaluated in the original NVIDIA study [2].

## Benchmark Configuration

### Finite element model and design variables

The benchmark uses a shell-based chassis-frame FE model simulated with **LS-DYNA**. A full-factorial design of experiments (DoE) changes the thickness of one selected shell section and the magnitudes of two opposing point loads applied in the global Z direction.

| Parameter | Investigated levels |
|---|---|
| Shell thickness (section 2) | 4.0–7.0 mm, 9 levels |
| Negative Z-direction point load | −8,000 to −4,000 N, 5 levels |
| Positive Z-direction point load | +4,000 to +8,000 N, 5 levels |
| Total parameter combinations | 9 × 5 × 5 = **225 simulation cases** |

The parametric study varies **one shell section** and **two specified loads**, not the complete chassis geometry or arbitrary boundary conditions. This scope matters when interpreting subsequent generalization results.

### Dataset and prediction task

Each simulation contributes **11 stored states**, including the initial reference state. Ten subsequent states are used as prediction targets. The dataset is organized into **215 training cases and 10 held-out test cases**. The test cases are excluded from training-statistics computation.

The response variables are represented as nodal fields for supervised learning. The evaluation will assess whether a single trained model can predict the response of chassis cases with parameter combinations that were not used for fitting.

## Implementation

### Simulation-to-learning pipeline

The implementation follows this workflow:

**Parametric LS-DYNA input generation** → **FEA simulations** → **D3Plot-to-VTP conversion** → **PhysicsNeMo data preparation** → **GeoTransolver/GALE-FA training** → **Prediction and comparison against FEA**.

Simulation inputs are generated from a base LS-DYNA keyword deck. The generated cases vary shell thickness and both applied loads. The resulting D3Plot states are converted to VTP files using an adapted PhysicsNeMo Curator pipeline, preserving the nodal geometry and response data required by the surrogate.

### Neural network inputs and targets

| Data | Variables |
|---|---|
| Per-node inputs | Initial coordinates (X, Y, Z) and nodal shell thickness |
| Global inputs | Selected shell thickness, negative Z force, positive Z force |
| Per-node outputs at each future frame | Displacement (uₓ, uᵧ, u_z), von Mises stress, equivalent strain |

The **initial coordinates are used as geometric inputs**, while the model's first three output channels represent **displacement**, not deformed coordinates. Physical deformed positions can be reconstructed afterward as **x(t) = X + u(t)**.

### Normalization and training objective

The input coordinates and the predicted physical quantities are normalized **separately**. In particular, displacement is computed relative to the initial FE configuration, and its training-set mean and standard deviation are calculated separately for each Cartesian component:

<p style="text-align:center; font-family:Georgia,serif; font-size:1.12em;">
u<sub>k</sub>(t) = x<sub>k</sub>(t) − X<sub>k</sub>, &nbsp;
ũ<sub>k</sub> = (u<sub>k</sub> − μ<sub>u,k</sub>)/s<sub>u,k</sub>.
</p>

Von Mises stress and equivalent strain are also standardized with their **own** training-set statistics. These statistics are reused for test inference, avoiding information leakage from the held-out cases.

The model is trained with an **unweighted mean squared error (MSE)** across all five normalized output channels, all predicted frames, and all mesh nodes. Thus, the optimization is based on the scale of each **response field**, rather than using the spread of the initial chassis coordinates to scale displacement errors.

### Training and inference settings

The chassis configuration specifies a **six-layer GeoTransolver with 128 learned slices**, GALE-FA attention, and a one-shot 10-frame output. Training is configured with **AdamW**, a constant learning rate of **1 × 10⁻⁴**, and up to **1,000 epochs**, with checkpoints saved every 50 epochs. These are implementation settings, **not claims about final model accuracy or convergence**.

At inference, normalized predictions are converted back to physical units, and predicted displacement is combined with the initial geometry when deformed coordinates are needed. VTP outputs support field-by-field comparison with their LS-DYNA references.

## Results & Evaluation

*In preparation. Quantitative and visual comparisons across the held-out test cases will be added here after the evaluation is finalized.*

## Discussion & Limitations

*To be completed together with the results, including prediction accuracy, outliers, parameter-range generalization, and computational cost where measurements are available.*

## References

1. M. A. Nabian, S. Chavare, D. Akhare, R. Ranade, R. Cherukuri, and S. Tadepalli, **“Automotive Crash Dynamics Modeling Accelerated with Machine Learning,”** 2025. [arXiv:2510.15201](https://arxiv.org/abs/2510.15201).
2. D. Akhare, M. A. Nabian, C. Adams, S. Chavare, and S. Choudhry, **“High-Fidelity Industrial Crash Dynamics Prediction via Geometry-Aware Operator Learning with Memory-Efficient Low-Rank Attention,”** 2026. [arXiv:2605.27758](https://arxiv.org/abs/2605.27758).
3. C. Adams, R. Ranade, R. Cherukuri, and S. Choudhry, **“GeoTransolver: Learning Physics on Irregular Domains using Multi-scale Geometry Aware Physics Attention Transformer,”** 2025. [arXiv:2512.20399](https://arxiv.org/abs/2512.20399).

## Source Code

- **Original NVIDIA framework:** [NVIDIA PhysicsNeMo](https://github.com/NVIDIA/physicsnemo) · [Structural mechanics / crash surrogate example](https://github.com/NVIDIA/physicsnemo/tree/main/examples/structural_mechanics/crash).
- **Chassis benchmark implementation:** [NamVo11/Myphysicsnemo · Crash2026 · chassis_frame](https://github.com/NamVo11/Myphysicsnemo/tree/Crash2026/examples/structural_mechanics/chassis_frame).
- **Parametric FE dataset generation:** [LS-DYNA chassis dataset generator](https://github.com/NamVo11/Myphysicsnemo/tree/Crash2026/examples/structural_mechanics/LS_dataset_gen/chassis_frame).
- **FEA data conversion:** [NamVo11/MyCurator · chassis D3Plot-to-VTP](https://github.com/NamVo11/MyCurator/tree/Mycurator/examples/cae/chassis_d3plot_vtp).

The neural operator architecture originates from NVIDIA PhysicsNeMo. The parametric chassis benchmark, dataset-generation scripts, data processing adaptations, and evaluation workflow are maintained separately in the linked project repositories.

## Related Skills

- Parametric finite element simulation and LS-DYNA dataset preparation.
- Neural operator modeling and geometry-aware attention for structural response prediction.
- Scientific data processing, multi-field normalization, and PyTorch training workflows.
- Numerical validation of predicted structural-response fields against FEA reference solutions.

**Tools & Libraries:** LS-DYNA · NVIDIA PhysicsNeMo · PhysicsNeMo Curator · Python · PyTorch · ParaView
