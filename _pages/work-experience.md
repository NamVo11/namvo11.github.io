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

Multibody dynamics simulations were performed to evaluate and optimize the dynamic behavior of vehicles and mechanical systems and to generate loads for subsequent finite element analyses.

#### Full-Vehicle Dynamics Analysis

Full-vehicle dynamic behavior was analyzed, with particular emphasis on suspension systems and dynamic loads acting on vehicle components. The simulated responses were used to assess ride comfort and select suitable suspension components.

{% include components/research-video.html src="/images/work-experience/full_vehicle_MBD.mp4" playback_rate=1.5 clip_end=12 caption="Full-vehicle dynamic simulation and evaluation of suspension loads." %}

#### Mechanism Analysis and Optimization

Mechanical mechanisms were analyzed and optimized to improve their operating characteristics. For the engine compartment door, suitable gas springs were selected, and their mounting points were optimized to achieve appropriate manual opening and closing forces.

{% include components/research-media-grid.html items=page.mechanism_media %}

### 2. Structural Strength Analysis

Finite element analyses were conducted to evaluate the structural strength of vehicle chassis frames and mechanical mechanisms under relevant loading conditions.

#### Chassis Frame Analysis

Finite element models were used to assess and improve chassis frame designs by evaluating stress distributions under loads obtained from the MBD simulations.

{% include components/research-figure.html
    image="/images/work-experience/Chassis_analysis.gif"
    alt="Finite element stress contour of a vehicle chassis frame."
    caption="Structural analysis of a bus chassis frame."
    width="760px"
%}

#### Mechanical Mechanism Strength Analysis

The structural strength of mechanical components and mechanisms was assessed under operating loads.

## Skills Developed

- Full-vehicle dynamics and suspension system analysis
- Mechanical mechanism analysis and optimization
- Dynamic load generation for structural simulations
- Finite element modeling and structural strength assessment

**Engineering Software**

HyperMesh · OptiStruct  · MotionView · Catia

<script defer src="{{ '/assets/js/research-video.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
