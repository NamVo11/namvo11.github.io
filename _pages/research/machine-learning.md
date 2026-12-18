---
layout: single
title: "Machine Learning for Structural Mechanics"
permalink: /research/machine-learning/
author_profile: true
---

[← Back to Research]({{ '/research/' | relative_url }})

My work in this area explores machine learning as a complementary tool for finite element analysis (FEA). The emphasis is on adapting modern neural-operator models to engineering simulation data, understanding their inputs and predictions, and evaluating their reliability against numerical reference solutions.

Rather than proposing a new neural network architecture, the current work investigates the **practical application and assessment** of established operator-learning methods in structural mechanics.

## Current Project

### [Neural Operator-Based Structural Response Prediction: A Chassis-Frame Benchmark Study]({{ '/research/machine-learning/chassis-frame/' | relative_url }})

An engineering benchmark based on a chassis-frame finite element model. LS-DYNA simulation data are used to train a geometry-aware neural operator to predict nodal displacement, von Mises stress, and equivalent strain for varying shell thickness and applied loads.

The study builds upon research and open-source implementations from NVIDIA PhysicsNeMo, with a separately developed chassis dataset, adapted data pipeline, displacement/field normalization, and numerical evaluation protocol.

[View benchmark methodology and implementation →]({{ '/research/machine-learning/chassis-frame/' | relative_url }})

*Results and quantitative evaluation are being prepared.*

## Research Perspective

The broader objective is to investigate how data-driven surrogates may complement classical computational mechanics, particularly in parametric simulations and repeated structural-response evaluations. All reported predictive capabilities will be limited to the range and conditions actually evaluated.
