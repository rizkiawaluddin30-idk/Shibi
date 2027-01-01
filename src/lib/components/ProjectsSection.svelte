<script lang="ts">
  import { lang } from "$lib/stores/lang.svelte";
  import { getProfile } from "$lib/data/profile";

  const p = $derived(getProfile(lang.current));
</script>

<section id="projects" class="section">
  <div class="container">
    <h2 class="section-header"><span class="hex">0x02</span>- {p.ui.sections.projects}</h2>

    <div class="projects-grid">
      {#each p.projects as project}
        <article class="project-card">
          {#if project.image}
            <div class="project-banner-wrap">
              <img
                src={project.image}
                alt={`${project.name} preview`}
                class="project-banner"
                loading="lazy"
              />
            </div>
          {/if}

          <div class="project-body">
            <div class="project-top">
              <span class="project-type">{project.type}</span>
              <h3 class="project-name">{project.name}</h3>
              <p class="project-subtitle">{project.subtitle}</p>
            </div>

            <p class="project-desc">{project.description}</p>

            <div class="project-tags">
              {#each project.tags as tag}
                <span class="tag">{tag}</span>
              {/each}
            </div>

            <div class="project-links">
              {#if project.repoUrl}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  class="proj-link primary"
                >
                  {p.ui.projects.repo} &nearr;
                </a>
              {/if}
              {#if project.demoUrl}
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  class="proj-link"
                >
                  {p.ui.projects.demo} &nearr;
                </a>
              {/if}
              {#if !project.repoUrl && !project.demoUrl}
                <span class="internal-badge">{project.privateLabel ?? p.ui.projects.privateProject}</span>
              {/if}
            </div>
          </div>
        </article>
      {/each}
    </div>

    {#if p.publications.length > 0}
      <div class="pub-section">
        <h3 class="sub-heading">{p.ui.sections.publications}</h3>
        <div class="pub-list">
          {#each p.publications as pub}
            <article class="pub-card">
              <div class="pub-meta">{pub.field} · {pub.publisher}</div>
              <h4 class="pub-title">{pub.title}</h4>
              <p class="pub-original">{pub.originalTitle}</p>
              <p class="pub-desc">{pub.description}</p>
              <div class="pub-footer">
                <div class="pub-tags">
                  {#each pub.tags as tag}
                    <span class="tag">{tag}</span>
                  {/each}
                </div>
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noreferrer"
                  class="proj-link primary"
                >
                  {pub.ctaLabel ?? p.ui.projects.readPaper} &nearr;
                </a>
              </div>
            </article>
          {/each}
        </div>
      </div>
    {/if}
  </div>
</section>

<style>
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 22px;
  }

  .project-card {
    grid-column: span 2;
    display: flex;
    flex-direction: column;
    background-color: var(--arctic-bg);
    border: 1px solid var(--border);
    border-radius: 6px;
    overflow: hidden;
    transition:
      transform 0.2s ease,
      border-color 0.2s ease;
  }

  .project-banner-wrap {
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-bottom: 1px solid var(--border);
    background-color: #0c1313;
  }

  .project-banner {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.25s ease;
  }

  .project-card:hover .project-banner {
    transform: scale(1.03);
  }

  .project-body {
    padding: 20px 22px 22px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .project-card:nth-child(4):nth-last-child(2) {
    grid-column: 2 / span 2;
  }

  .project-card:nth-child(5):last-child {
    grid-column: 4 / span 2;
  }

  @media (max-width: 960px) {
    .projects-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .project-card,
    .project-card:nth-child(4):nth-last-child(2),
    .project-card:nth-child(5):last-child {
      grid-column: auto;
    }
  }

  @media (max-width: 640px) {
    .projects-grid {
      grid-template-columns: 1fr;
    }
  }

  .project-card:hover {
    transform: translateY(-2px);
    border-color: rgba(125, 211, 252, 0.45);
  }

  .project-type {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--accent);
    margin-bottom: 8px;
  }

  .project-name {
    margin: 0 0 4px;
    font-size: 1.25rem;
    font-weight: 500;
    color: var(--arctic-text);
  }

  .project-subtitle {
    margin: 0 0 14px;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--arctic-prim);
  }

  .project-desc {
    margin: 0 0 18px;
    font-size: 0.94rem;
    color: rgba(241, 246, 249, 0.85);
    flex-grow: 1;
  }

  .project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 18px;
  }

  .project-links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    padding-top: 14px;
    border-top: 1px solid var(--border);
  }

  .proj-link {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    padding: 6px 12px;
    border-radius: 4px;
    border: 1px solid var(--border);
    color: var(--arctic-text);
    transition:
      background-color 0.18s ease,
      color 0.18s ease;
  }

  .proj-link:hover {
    background-color: var(--arctic-text);
    color: #0c1313;
  }

  .proj-link.primary {
    border-color: rgba(125, 211, 252, 0.4);
    color: var(--accent);
  }

  .proj-link.primary:hover {
    background-color: var(--accent);
    color: #0c1313;
  }

  .internal-badge {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--arctic-prim);
  }

  .pub-section {
    margin-top: 36px;
  }

  .sub-heading {
    font-family: var(--font-mono);
    font-size: 0.92rem;
    font-weight: 400;
    color: var(--arctic-prim);
    margin: 0 0 14px;
  }

  .pub-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .pub-card {
    background-color: var(--bg-elevated);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 22px 24px;
  }

  .pub-meta {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    color: var(--accent);
    margin-bottom: 6px;
  }

  .pub-title {
    margin: 0 0 4px;
    font-size: 1.15rem;
    font-weight: 500;
    color: var(--arctic-text);
  }

  .pub-original {
    margin: 0 0 12px;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--arctic-prim);
    font-style: italic;
  }

  .pub-desc {
    margin: 0 0 16px;
    font-size: 0.93rem;
    color: rgba(241, 246, 249, 0.84);
  }

  .pub-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-top: 14px;
    border-top: 1px solid var(--border);
  }

  .pub-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
</style>
