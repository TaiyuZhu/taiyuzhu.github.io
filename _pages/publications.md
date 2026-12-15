---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---
{% include base_path %}
{% assign years = site.data.publications | group_by: 'year' | sort: 'name' | reverse %}
<div class="papers">
  <p>See <a href="{{ site.author.googlescholar | escape }}">Google Scholar</a> for my full publication list.</p>
  <nav class="paper-years" aria-label="Publications by year">
    {% for year in years %}<a href="#papers-{{ year.name }}">{{ year.name }}</a>{% endfor %}
  </nav>
  {% for year in years %}
  <section class="paper-year" aria-labelledby="papers-{{ year.name }}">
    <h2 id="papers-{{ year.name }}">{{ year.name }}</h2>
    <div>
      {% for paper in year.items %}
      <article class="paper">
        <h3><a href="{{ paper.url | escape }}">{{ paper.title | escape }}</a></h3>
        {% if paper.figure %}
          {% assign image_url = paper.figure | prepend: '/images/pubs/' | prepend: base_path %}
          {% assign preview_width = paper.figure_width | times: 200 | divided_by: paper.figure_height | at_most: paper.figure_width %}
          <a class="paper-figure" href="{{ image_url | escape }}" style="max-width: {{ preview_width }}px" aria-label="Enlarge figure for {{ paper.title | escape }}">
            <img src="{{ image_url | escape }}" alt="{{ paper.figure_alt | escape }}" width="{{ paper.figure_width }}" height="{{ paper.figure_height }}" {% unless paper == site.data.publications.first %}loading="lazy"{% endunless %}>
          </a>
        {% endif %}
        <p class="paper-citation">
          <span class="paper-venue">{{ paper.venue | escape }}</span>
          <span class="paper-details">{{ paper.details | escape }} <span class="paper-reference">({{ year.name }}) <a href="{{ paper.url | escape }}" aria-label="Read {{ paper.title | escape }}">Paper <span aria-hidden="true">↗</span></a></span></span>
        </p>
        <p class="byline">{% for name in paper.authors %}{% if name == 'Taiyu Zhu' %}<strong>{{ name }}</strong>{% else %}{{ name | escape }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}</p>
      </article>
      {% endfor %}
    </div>
  </section>
  {% endfor %}
  <a class="credits-link" href="{{ base_path }}/publications/credits/">Figure credits</a>
</div>
<dialog id="paper-viewer" aria-labelledby="figure-title">
  <div class="viewer-header">
    <p id="figure-title"></p>
    <button type="button" class="viewer-zoom">Zoom in</button>
    <button type="button" class="viewer-close" aria-label="Close figure" autofocus>×</button>
  </div>
  <div class="viewer-scroll"></div>
</dialog>
<script src="{{ base_path }}/assets/js/publication-figures.js?v=compact" defer></script>
