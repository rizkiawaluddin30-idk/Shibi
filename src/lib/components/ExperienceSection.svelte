<script lang="ts">
  import { lang } from "$lib/stores/lang.svelte";
  import { getProfile } from "$lib/data/profile";

  const p = $derived(getProfile(lang.current));
</script>

<section id="experience" class="section">
  <div class="container">
    <h2 class="section-header"><span class="hex">0x01</span>- {p.ui.sections.experience}</h2>

    <h3 class="sub-heading">{p.ui.sections.workExperience}</h3>
    <div class="timeline">
      {#each p.experiences as exp}
        <article class="exp-card">
          <div class="exp-header">
            {#if exp.logo}
              <div class="exp-logo">
                <img src={exp.logo} alt={exp.company} class="exp-logo-img" />
              </div>
            {/if}
            <div class="exp-title-group">
              <div class="exp-meta">
                <span class="exp-period">{exp.period}</span>
                <span class="exp-company">{exp.company}</span>
                {#if exp.status}
                  <span class="exp-status">{exp.status}</span>
                {/if}
              </div>
              <h3 class="exp-role">{exp.role}</h3>
            </div>
          </div>
          <p class="exp-summary">{exp.summary}</p>

          {#if exp.highlight}
            <div class="exp-highlight">
              <span class="highlight-label">
                {exp.highlightLabel ?? "Highlight"}:
              </span>
              <span>{exp.highlight}</span>
            </div>
          {/if}

          <div class="exp-tags">
            {#each exp.tags as tag}
              <span class="tag">{tag}</span>
            {/each}
          </div>
        </article>
      {/each}
    </div>

    {#if p.organizationalExperiences.length > 0}
      <div class="exp-subsection">
        <h3 class="sub-heading">{p.ui.sections.organizationalExperience}</h3>
        <div class="timeline">
          {#each p.organizationalExperiences as exp}
            <article class="exp-card">
              <div class="exp-header">
                {#if exp.logo}
                  <div class="exp-logo">
                    <img src={exp.logo} alt={exp.company} class="exp-logo-img" />
                  </div>
                {/if}
                <div class="exp-title-group">
                  <div class="exp-meta">
                    <span class="exp-period">{exp.period}</span>
                    <span class="exp-company">{exp.company}</span>
                    {#if exp.status}
                      <span class="exp-status">{exp.status}</span>
                    {/if}
                  </div>
                  <h3 class="exp-role">{exp.role}</h3>
                </div>
              </div>
              <p class="exp-summary">{exp.summary}</p>

              {#if exp.highlight}
                <div class="exp-highlight">
                  <span class="highlight-label">
                    {exp.highlightLabel ?? "Highlight"}:
                  </span>
                  <span>{exp.highlight}</span>
                </div>
              {/if}

              <div class="exp-tags">
                {#each exp.tags as tag}
                  <span class="tag">{tag}</span>
                {/each}
              </div>
            </article>
          {/each}
        </div>
      </div>
    {/if}
  </div>
</section>

<style>
  .sub-heading {
    font-family: var(--font-mono);
    font-size: 0.92rem;
    font-weight: 400;
    color: var(--arctic-prim);
    margin: 0 0 14px;
  }

  .exp-subsection {
    margin-top: 36px;
  }

  .timeline {
    display: flex;
    flex-direction: column;
    gap: 24px;
    border-left: 2px solid var(--arctic-fg);
    padding-left: 24px;
  }

  .exp-card {
    position: relative;
    background-color: var(--bg-elevated);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 24px;
  }

  .exp-card::before {
    content: "";
    position: absolute;
    left: -31px;
    top: 28px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: var(--accent);
    border: 2px solid var(--bg);
  }

  .exp-header {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 14px;
  }

  .exp-logo {
    width: 52px;
    height: 52px;
    border-radius: 10px;
    background-color: #ffffff;
    padding: 5px;
    border: 1px solid var(--border);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .exp-logo-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .exp-title-group {
    min-width: 0;
  }

  .exp-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-bottom: 4px;
    font-family: var(--font-mono);
    font-size: 0.8rem;
  }

  .exp-period {
    color: var(--accent);
  }

  .exp-company {
    color: var(--arctic-prim);
  }

  .exp-status {
    padding: 2px 8px;
    font-size: 0.72rem;
    color: var(--green);
    background-color: rgba(74, 222, 128, 0.12);
    border: 1px solid rgba(74, 222, 128, 0.35);
    border-radius: 999px;
  }

  .exp-role {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 500;
    color: var(--arctic-text);
  }

  .exp-summary {
    margin: 0 0 16px;
    color: rgba(241, 246, 249, 0.84);
    font-size: 0.96rem;
  }

  .exp-highlight {
    padding: 14px 16px;
    margin-bottom: 16px;
    background-color: rgba(27, 36, 54, 0.7);
    border-left: 3px solid var(--green);
    border-radius: 4px;
    font-size: 0.92rem;
    color: rgba(241, 246, 249, 0.9);
  }

  .highlight-label {
    font-family: var(--font-mono);
    color: var(--green);
    font-weight: 500;
    margin-right: 6px;
  }

  .exp-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
</style>
