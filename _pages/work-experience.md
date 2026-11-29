---
layout: single
title: "Work Experience"
permalink: /work-experience/
author_profile: true
mechanism_media:
  - type: video
    src: /images/work-experience/mechanisim_MBD.mp4
    playback_rate: 1.5
    caption: "Multibody dynamics simulation of the engine compartment door mechanism."
  - type: image
    src: /images/work-experience/force_curve_MBD.svg
    alt: "Opening force, closing force, and door angle histories."
    caption: "Opening and closing force characteristics."
---

## [THACO AUTO](https://thacoauto.vn/en)

**Research & Development (R&D) Department**

<div class="work-history-meta">
  <div><svg width="16" height="16" style="width:16px;height:16px;flex:none;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg><span>September 2019 – September 2022</span></div>
  <div>{% include components/profile-icon.html name="location" %}<span>Vietnam</span></div>
</div>

I worked in automotive research and development, focusing on vehicle dynamics, mechanical system optimization, and structural strength assessment using computer-aided engineering (CAE).

## Key Responsibilities

### 1. Multibody Dynamics (MBD) Analysis and Optimization

Multibody dynamics simulations were performed to evaluate and optimize the dynamic behavior of vehicles and mechanical systems, as well as to generate load conditions for subsequent finite element analyses.

#### Full-Vehicle Dynamics Analysis

Analysis of full-vehicle dynamic behavior, with particular emphasis on suspension systems and the dynamic loads acting on vehicle components. The dynamic response is used to perform the ride confort analysis and choose the suitable suspension components.

{% include components/research-video.html src="/images/work-experience/full_vehicle_MBD.mp4" playback_rate=1.5 clip_end=12 caption="Full-vehicle dynamic simulation and evaluation of suspension loads." %}

#### Mechanism Analysis and Optimization

Evaluation and optimization of mechanical mechanisms to improve their operating characteristics, including the opening and closing forces of an engine compartment door. The gas spring is chosen suitablly and their joint's positions are optimized to ensure the suitable opening/closing force of users. 

{% include components/research-media-grid.html items=page.mechanism_media %}

### 2. Structural Strength Analysis

Finite element analyses were conducted to evaluate the structural strength of vehicle chassis frames and mechanical mechanisms under relevant loading conditions.

#### Chassis Frame Analysis

Structural assessment and design improvement of chassis frames using finite element models, including the evaluation of stress distributions under applied loads, obtained by the above-mentioned MBD analysis.

{% include components/research-figure.html image="/images/work-experience/Chassis_analysis.gif" alt="Finite element stress contour of a vehicle chassis frame." caption="Structural analysis of a bus chassis frame." %}

#### Mechanical Mechanism Strength Analysis

Structural strength assessment of mechanical components and mechanisms under operational loading conditions.

## Skills Developed

- Full-vehicle dynamics and suspension system analysis
- Mechanical system analysis and optimization
- Dynamic load generation for structural simulations
- Finite element modeling and structural strength assessment

**Engineering Software**

HyperMesh · MotionView

<script defer src="{{ '/assets/js/research-video.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
