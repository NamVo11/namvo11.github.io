---
layout: single
title: "Curriculum Vitae"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

<h2 class="home-section-heading" id="profile">Profile</h2>

{{ site.data.profile.intro | escape }}

Expected graduation: {{ site.data.profile.expected_graduation | escape }}

<h2 class="home-section-heading" id="education">Education</h2>

{% include components/profile-education.html %}

<h2 class="home-section-heading" id="research-experience">Research Experience</h2>

<div class="cv-entries">
  {% for item in site.data.cv.research %}
  <div class="cv-entry">
    <div class="cv-entry__title"><a href="{{ item.url | relative_url }}">{{ item.title | escape }}</a></div>
    <div class="cv-entry__meta">{{ item.status | escape }}</div>
    <p>{{ item.description | escape }}</p>
  </div>
  {% endfor %}
</div>

[View all research →]({{ '/research/' | relative_url }})

<h2 class="home-section-heading" id="work-experience">Work Experience</h2>

<div class="cv-entries">
  <div class="cv-entry">
    <div class="cv-entry__title"><a href="https://thacoauto.vn/en">THACO AUTO</a></div>
    <div>Research &amp; Development (R&amp;D) Department</div>
    <div>CAE Engineer</div>
    <div class="cv-entry__meta">Sep 2019 – Sep 2022 · Vietnam</div>
    <div class="cv-subentry">
      <div class="cv-entry__title">Multibody Dynamics (MBD) Analysis and Optimization</div>
      <p>Full-vehicle dynamics analysis for ride comfort assessment, suspension component selection, and dynamic load generation. Mechanical mechanism optimization to improve operating characteristics, including opening and closing forces.</p>
    </div>
    <div class="cv-subentry">
      <div class="cv-entry__title">Structural Strength Analysis</div>
      <p>Finite element analysis of chassis frames and mechanical mechanisms to evaluate stress distributions, assess structural strength, and improve structural designs under operating loads.</p>
    </div>
  </div>
</div>

[View work experience →]({{ '/work-experience/' | relative_url }})

<h2 class="home-section-heading" id="technical-skills">Technical Skills</h2>

<div class="cv-entries cv-skills">
  {% for skill in site.data.cv.skills %}
  <div class="cv-entry">
    <div class="cv-entry__title">{{ skill.title | escape }}</div>
    <div>{{ skill.description | escape }}</div>
    {% if skill.tools %}<div class="cv-entry__tools"><strong>{{ skill.tools_label | escape }}:</strong> {{ skill.tools | escape }}</div>{% endif %}
  </div>
  {% endfor %}
</div>

<h2 class="home-section-heading" id="publications">Publications</h2>

<ol class="cv-entries cv-publications">
  {% assign cv_publications = site.publications | reverse %}
  {% for publication in cv_publications %}
    {% unless publication.researchurl and publication.researchurl != empty %}{% continue %}{% endunless %}
    {% unless publication.publication_status %}{% include components/cv-publication.html publication=publication %}{% endunless %}
  {% endfor %}
  {% for publication in cv_publications %}
    {% unless publication.researchurl and publication.researchurl != empty %}{% continue %}{% endunless %}
    {% if publication.publication_status %}{% include components/cv-publication.html publication=publication %}{% endif %}
  {% endfor %}
</ol>

[View all publications →]({{ '/publications/' | relative_url }})

<h2 class="home-section-heading" id="conference-presentations">Conference Presentations</h2>

<div class="cv-entries">
  {% for talk in site.talks reversed %}
    {% unless talk.conference_presentation %}{% continue %}{% endunless %}
    <div class="cv-entry">
      <div class="cv-entry__title"><a href="{{ '/talks/' | relative_url }}">{{ talk.venue | escape }}</a></div>
      <div>{{ talk.title | escape }}</div>
      <div class="cv-entry__meta">{{ talk.type | escape }} · {{ talk.date | date: "%B %Y" }} · {{ talk.location | escape }}</div>
    </div>
  {% endfor %}
</div>

[View all presentations →]({{ '/talks/' | relative_url }})

<h2 class="home-section-heading" id="languages">Languages</h2>

{% assign build_date = site.time | date: "%s" | plus: 0 %}
{% assign jlpt_completed = "2026-12-07 00:00:00 +0900" | date: "%s" | plus: 0 %}

<dl class="cv-languages">
  <dt>Vietnamese</dt><dd>Native</dd>
  <dt>English</dt><dd>TOEIC: 735 (previous score)</dd>
  <dt>Japanese</dt><dd>{% if build_date >= jlpt_completed %}JLPT N3 (exam taken in December 2026, awaiting results){% else %}JLPT N3 (exam scheduled for December 6, 2026){% endif %}</dd>
</dl>
