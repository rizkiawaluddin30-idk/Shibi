<script lang="ts">
  import { lang } from "$lib/stores/lang.svelte";
  import { getProfile, type CertificationItem } from "$lib/data/profile";

  const MAX_VISIBLE = 6;
  const p = $derived(getProfile(lang.current));
  let activeCert = $state<CertificationItem | null>(null);
  let showAllPro = $state(false);
  let showAllActivity = $state(false);

  const visiblePro = $derived(
    showAllPro ? p.certifications : p.certifications.slice(0, MAX_VISIBLE)
  );
  const visibleActivity = $derived(
    showAllActivity ? p.activityCertifications : p.activityCertifications.slice(0, MAX_VISIBLE)
  );

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && activeCert) {
      activeCert = null;
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if p.certifications.length > 0 || p.activityCertifications.length > 0}
  <section id="certifications" class="section">
    <div class="container">
      <h2 class="section-header"><span class="hex">0x03</span>- {p.ui.sections.certifications}</h2>

      {#if p.certifications.length > 0}
        <div class="cert-group">
          <h3 class="sub-heading">{p.ui.sections.professionalCerts}</h3>
          <div class="cert-grid">
            {#each visiblePro as cert}
              <article class="cert-card">
                <button
                  type="button"
                  class="cert-thumb-btn"
                  onclick={() => (activeCert = cert)}
                  aria-label={`Preview ${cert.title}`}
                >
                  <img src={cert.image} alt={cert.title} class="cert-thumb" loading="lazy" />
                </button>

                <div class="cert-info">
                  <div class="cert-meta">{cert.issuer} · {cert.issuedOn}</div>
                  <h4 class="cert-title">{cert.title}</h4>
                  <div class="cert-actions">
                    <button
                      type="button"
                      class="cert-btn"
                      onclick={() => (activeCert = cert)}
                    >
                      {p.ui.certs.preview}
                    </button>
                    {#if cert.verifyUrl}
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        class="cert-btn primary"
                      >
                        {cert.verifyLabel ?? p.ui.certs.verifyCredly} &nearr;
                      </a>
                    {/if}
                  </div>
                </div>
              </article>
            {/each}
          </div>
          {#if p.certifications.length > MAX_VISIBLE}
            <div class="cert-toggle-wrap">
              <button
                type="button"
                class="cert-toggle-btn"
                onclick={() => (showAllPro = !showAllPro)}
              >
                {#if showAllPro}
                  {p.ui.certs.showLess} &uarr;
                {:else}
                  {p.ui.certs.showMore} (+{p.certifications.length - MAX_VISIBLE}) &darr;
                {/if}
              </button>
            </div>
          {/if}
        </div>
      {/if}

      {#if p.activityCertifications.length > 0}
        <div class="cert-group spaced">
          <h3 class="sub-heading">{p.ui.sections.activityCerts}</h3>
          <div class="cert-grid">
            {#each visibleActivity as cert}
              <article class="cert-card">
                <button
                  type="button"
                  class="cert-thumb-btn"
                  onclick={() => (activeCert = cert)}
                  aria-label={`Preview ${cert.title}`}
                >
                  <img src={cert.image} alt={cert.title} class="cert-thumb" loading="lazy" />
                </button>

                <div class="cert-info">
                  <div class="cert-meta">{cert.issuer} · {cert.issuedOn}</div>
                  <h4 class="cert-title">{cert.title}</h4>
                  <div class="cert-actions">
                    <button
                      type="button"
                      class="cert-btn"
                      onclick={() => (activeCert = cert)}
                    >
                      {p.ui.certs.preview}
                    </button>
                  </div>
                </div>
              </article>
            {/each}
          </div>
          {#if p.activityCertifications.length > MAX_VISIBLE}
            <div class="cert-toggle-wrap">
              <button
                type="button"
                class="cert-toggle-btn"
                onclick={() => (showAllActivity = !showAllActivity)}
              >
                {#if showAllActivity}
                  {p.ui.certs.showLess} &uarr;
                {:else}
                  {p.ui.certs.showMore} (+{p.activityCertifications.length - MAX_VISIBLE}) &darr;
                {/if}
              </button>
            </div>
          {/if}
        </div>
      {/if}
    </div>
  </section>
{/if}

{#if activeCert}
  <div
    class="modal-backdrop"
    role="dialog"
    aria-modal="true"
    aria-label={activeCert.title}
    tabindex="-1"
    onclick={() => (activeCert = null)}
    onkeydown={(e) => e.key === "Escape" && (activeCert = null)}
  >
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <div
      class="modal-box"
      role="document"
      onclick={(e) => e.stopPropagation()}
      onkeydown={(e) => e.stopPropagation()}
    >
      <div class="modal-header">
        <span class="modal-title">{activeCert.title}</span>
        <button
          type="button"
          class="modal-close"
          onclick={() => (activeCert = null)}
          aria-label="Close preview"
        >
          {p.ui.certs.closeModal}
        </button>
      </div>
      <div class="modal-body" class:multi={Boolean(activeCert.extraImages?.length)}>
        <img src={activeCert.image} alt={activeCert.title} class="modal-img" />
        {#each activeCert.extraImages ?? [] as extraImg, i}
          <img src={extraImg} alt={`${activeCert.title} (${i + 2})`} class="modal-img" />
        {/each}
      </div>
    </div>
  </div>
{/if}

<style>
  .sub-heading {
    font-family: var(--font-mono);
    font-size: 0.92rem;
    font-weight: 400;
    color: var(--arctic-prim);
    margin: 0 0 14px;
  }

  .cert-group.spaced {
    margin-top: 36px;
  }

  .cert-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
  }

  .cert-card {
    display: flex;
    flex-direction: column;
    background-color: var(--bg-elevated);
    border: 1px solid var(--border);
    border-radius: 6px;
    overflow: hidden;
    transition:
      transform 0.2s ease,
      border-color 0.2s ease;
  }

  .cert-card:hover {
    transform: translateY(-2px);
    border-color: rgba(125, 211, 252, 0.45);
  }

  .cert-thumb-btn {
    padding: 0;
    width: 100%;
    border: 0;
    border-bottom: 1px solid var(--border);
    overflow: hidden;
    background: #ffffff;
    cursor: pointer;
    flex-shrink: 0;
  }

  .cert-thumb {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    transition: transform 0.25s ease;
  }

  .cert-card:hover .cert-thumb {
    transform: scale(1.03);
  }

  .cert-info {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 14px 16px 16px;
    flex-grow: 1;
    min-width: 0;
  }

  .cert-meta {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--accent);
  }

  .cert-title {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 500;
    color: var(--arctic-text);
    line-height: 1.35;
  }

  .cert-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: auto;
    padding-top: 10px;
  }

  .cert-btn {
    padding: 4px 10px;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--arctic-text);
    background: transparent;
    border: 1px solid var(--border);
    border-radius: 4px;
    cursor: pointer;
    transition:
      background-color 0.18s ease,
      color 0.18s ease;
  }

  .cert-btn:hover {
    background-color: var(--arctic-text);
    color: #0c1313;
  }

  .cert-btn.primary {
    color: var(--accent);
    border-color: rgba(125, 211, 252, 0.4);
  }

  .cert-btn.primary:hover {
    background-color: var(--accent);
    color: #0c1313;
  }

  .cert-toggle-wrap {
    display: flex;
    justify-content: center;
    margin-top: 18px;
  }

  .cert-toggle-btn {
    padding: 7px 16px;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--arctic-text);
    background: transparent;
    border: 1px solid var(--border);
    border-radius: 4px;
    cursor: pointer;
    transition:
      background-color 0.18s ease,
      color 0.18s ease,
      border-color 0.18s ease;
  }

  .cert-toggle-btn:hover {
    background-color: var(--arctic-text);
    color: #0c1313;
    border-color: var(--arctic-text);
  }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    background: rgba(6, 10, 12, 0.85);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .modal-box {
    max-width: 820px;
    width: 100%;
    background-color: var(--bg-elevated);
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  }

  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border);
    font-family: var(--font-mono);
    font-size: 0.8rem;
  }

  .modal-title {
    color: var(--arctic-text);
  }

  .modal-close {
    padding: 4px 10px;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--arctic-prim);
    background: transparent;
    border: 1px solid var(--border);
    border-radius: 4px;
    cursor: pointer;
  }

  .modal-close:hover {
    color: var(--arctic-text);
    border-color: var(--arctic-prim);
  }

  .modal-body {
    max-height: 82vh;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 14px;
    background: #0c1313;
  }

  .modal-body.multi {
    padding: 14px;
  }

  .modal-img {
    display: block;
    width: 100%;
    height: auto;
    background: #ffffff;
  }

  .modal-body:not(.multi) .modal-img {
    max-height: 80vh;
    object-fit: contain;
  }

  .modal-body.multi .modal-img {
    border-radius: 4px;
  }

  @media (max-width: 960px) {
    .cert-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 600px) {
    .cert-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
