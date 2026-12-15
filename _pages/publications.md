---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---
{% include base_path %}
{% assign years = site.data.publications | group_by: 'year' | sort: 'name' | reverse %}
<div class="papers">
  <p>Selected publications where I am first or last author. See <a href="{{ site.author.googlescholar | escape }}">Google Scholar</a> for my full publication record.</p>
  <nav class="paper-years" aria-label="Publications by year">
    {% for year in years %}<a href="#papers-{{ year.name }}">{{ year.name }}</a>{% endfor %}
  </nav>
  {% for year in years %}
  <section class="paper-year" aria-labelledby="papers-{{ year.name }}">
    <h2 id="papers-{{ year.name }}">{{ year.name }}</h2>
    <div>
      {% for paper in year.items %}
      <article class="paper">
        <p class="paper-venue">{{ paper.venue | escape }} <span>{{ paper.details | escape }}</span></p>
        <h3><a href="{{ paper.url | escape }}">{{ paper.title | escape }}</a></h3>
        <p class="byline">{% for name in paper.authors %}{% if name == 'Taiyu Zhu' %}<strong>{{ name }}</strong>{% else %}{{ name | escape }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}</p>
        <div class="paper-actions">
          <a href="{{ paper.url | escape }}" aria-label="Read {{ paper.title | escape }}">Read paper <span aria-hidden="true">↗</span></a>
          {% if paper.figure %}
          <details>
            <summary>View figure</summary>
            <a href="{{ base_path }}/images/pubs/{{ paper.figure }}"><img loading="lazy" src="{{ base_path }}/images/pubs/{{ paper.figure }}" alt="Open full figure from {{ paper.title | escape }}"></a>
          </details>
          {% endif %}
        </div>
      </article>
      {% endfor %}
    </div>
  </section>
  {% endfor %}
</div>
