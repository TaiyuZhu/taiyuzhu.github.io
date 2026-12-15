---
layout: archive
title: "Figure credits"
permalink: /publications/credits/
author_profile: true
---
{% include base_path %}

[← Publications]({{ base_path }}/publications/)

{% for paper in site.data.publications %}
{% if paper.figure_source %}
### [{{ paper.title | escape }}]({{ paper.url }})

{{ paper.authors | join: ", " | escape }}. *{{ paper.venue | escape }}* {{ paper.details | escape }} ({{ paper.year }}).

{% if paper.figure_licence == 'CC BY 4.0' %}
[Original figure 1]({{ paper.figure_source }}) reproduced unchanged under [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). © {{ paper.year }} The authors.
{% elsif paper.figure_licence == 'IEEE' %}
[Figure 1 in the accepted manuscript]({{ paper.figure_source }}). © {{ paper.year }} IEEE. Personal use of this material is permitted. All other uses in any medium require [IEEE permission](https://conferences.ieeeauthorcenter.ieee.org/author-ethics/guidelines-and-policies/post-publication-policies/), including advertising, promotion, inclusion in collections, resale, redistribution to servers or lists and reuse of copyrighted material in other works.
{% endif %}
{% endif %}
{% endfor %}
