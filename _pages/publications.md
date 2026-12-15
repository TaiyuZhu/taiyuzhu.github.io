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
          {% assign preview_width = paper.figure_width | times: 288 | divided_by: paper.figure_height | at_most: paper.figure_width %}
          <a class="paper-figure" href="{{ image_url | escape }}" style="max-width: {{ preview_width }}px" aria-label="Enlarge figure for {{ paper.title | escape }}">
            <img src="{{ image_url | escape }}" alt="{{ paper.figure_alt | escape }}" width="{{ paper.figure_width }}" height="{{ paper.figure_height }}" {% unless paper == site.data.publications.first %}loading="lazy"{% endunless %}>
          </a>
        {% endif %}
        <p class="paper-venue">{{ paper.venue | escape }} <span>{{ paper.details | escape }} ({{ year.name }})</span></p>
        <p class="byline">{% for name in paper.authors %}{% if name == 'Taiyu Zhu' %}<strong>{{ name }}</strong>{% else %}{{ name | escape }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}</p>
        <div class="paper-actions">
          <a href="{{ paper.url | escape }}" aria-label="Read {{ paper.title | escape }}">Read paper <span aria-hidden="true">↗</span></a>
          {% if paper.figure_source %}
            <span class="figure-credit">
              <a href="{{ paper.figure_source | escape }}">Figure 1</a> ·
              {% if paper.figure_licence == 'CC BY 4.0' %}
                © {{ paper.year }} Zhu et al. · <a rel="license" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
              {% elsif paper.figure_licence == 'IEEE' %}
                © {{ paper.year }} IEEE · <a href="https://conferences.ieeeauthorcenter.ieee.org/author-ethics/guidelines-and-policies/post-publication-policies/">Personal use only</a>
              {% endif %}
            </span>
          {% endif %}
        </div>
        {% if paper.figure_licence == 'IEEE' %}
        <p class="figure-notice">© {{ paper.year }} IEEE. Personal use of this material is permitted. All other uses in any medium require IEEE permission, including advertising, promotion, inclusion in collections, resale, redistribution to servers or lists and reuse of copyrighted material in other works.</p>
        {% endif %}
      </article>
      {% endfor %}
    </div>
  </section>
  {% endfor %}
</div>
<dialog id="paper-viewer" aria-labelledby="figure-title">
  <div class="viewer-header">
    <p id="figure-title"></p>
    <button type="button" class="viewer-zoom">Zoom in</button>
    <button type="button" class="viewer-close" aria-label="Close figure" autofocus>×</button>
  </div>
  <div class="viewer-scroll"></div>
  <div class="viewer-credit"></div>
</dialog>
<script src="{{ base_path }}/assets/js/publication-figures.js" defer></script>
