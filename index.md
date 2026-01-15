---
layout: home
title: Home
---

<section class="hero-spacers py-4" id="about">
  <div class="text-center">
    <h1 class="hero-title mb-3">
      Building <span class="text-gradient">Digital Solutions</span><br>
      That Make an Impact
    </h1>
    <p class="mb-4" style="color: var(--color-text-muted); max-width: 550px; margin: 0 auto; font-size: 1.1rem;">
      Crafting efficient Backend Architectures and modern Fullstack Solutions that scale with precision.
    </p>
    <div class="d-flex justify-content-center gap-3 flex-wrap">
      <a href="{{ '/projects/' | prepend: site.baseurl }}" class="btn btn-primary rounded-pill px-4">
        <i class="bi bi-rocket-takeoff me-2"></i>Explore Projects
      </a>
      <a href="{{ '/assets/files/cv.pdf' | prepend: site.baseurl }}" class="btn btn-outline-secondary rounded-pill px-4" target="_blank">
        <i class="bi bi-file-earmark-arrow-down me-2"></i>Get My Resume
      </a>
    </div>
  </div>
</section>

<section class="section-alt py-5">
  <div class="container">
    <h2 class="mb-4">Featured Projects</h2>
    <div class="row g-4 mb-4">
    {% assign real_projects = site.projects | where_exp: "item", "item.image" | sort: "date" | reverse %}
    {% for project in real_projects limit:3 %}
    <div class="col-md-6 col-lg-4">
      <div class="card h-100">
        <div style="overflow: hidden;">
          <img src="{{ project.image }}" class="card-img-top" alt="{{ project.title }}" style="height: 180px; object-fit: cover;">
        </div>
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">{{ project.title }}</h5>
          <p class="card-text flex-grow-1">{{ project.description | truncate: 90 }}</p>
          <a href="{{ project.url | prepend: site.baseurl }}" class="btn btn-sm btn-outline-primary rounded-pill mt-auto">
            View Details <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>
      </div>
    </div>
    {% endfor %}
    </div>
    <p class="text-end mb-0">
      <a href="{{ '/projects/' | prepend: site.baseurl }}" class="text-decoration-none">
        View all projects <i class="bi bi-arrow-right"></i>
      </a>
    </p>
  </div>
</section>

<section class="py-5">
  <div class="container">
    <h2 class="mb-4">Latest Articles</h2>
    <div class="list-group list-group-flush mb-4">
    {% for post in site.posts limit:5 %}
      <a href="{{ post.url | prepend: site.baseurl }}" class="list-group-item list-group-item-action d-flex justify-content-between align-items-start">
        <div>
          <h6 class="mb-1" style="color: var(--color-heading);">{{ post.title }}</h6>
          <p class="mb-0 small" style="color: var(--color-text-muted);">{{ post.description | truncate: 80 }}</p>
        </div>
        <small class="text-nowrap ms-3" style="color: var(--color-text-muted);">{{ post.date | date: "%b %d" }}</small>
      </a>
    {% endfor %}
    </div>
    <p class="text-end mb-0">
      <a href="{{ '/posts/' | prepend: site.baseurl }}" class="text-decoration-none">
        Browse all articles <i class="bi bi-arrow-right"></i>
      </a>
    </p>
  </div>
</section>
