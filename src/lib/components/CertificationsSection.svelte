<script lang="ts">
  import { lang } from "$lib/stores/lang.svelte";
  import { getProfile, type CertificationItem } from "$lib/data/profile";

  const p = $derived(getProfile(lang.current));
  let activeCert = $state<CertificationItem | null>(null);

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && activeCert) {
      activeCert = null;
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if p.certifications.length > 0}
  <section id="certifications" class="section">
    <div class="container">
      <h2 class="section-header"><span class="hex">0x03</span>- {p.ui.sections.certifications}</h2>

      <div class="cert-grid">
        {#each p.certifications as cert}
          <article class="cert-card">
            <button
              type="button"
              class="cert-thumb-btn"
              onclick={() => (activeCert = cert)}
              aria-label={`Preview ${cert.title}`}
            >
              <img src={cert.image} alt={cert.title} class="cert-thumb" />
            </button>

            <div class="cert-info">
              <div class="cert-meta">{cert.issuer} · {cert.issuedOn}</div>
              <h3 class="cert-title">{cert.title}</h3>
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
                    {p.ui.certs.verifyCredly} &nearr;
                  </a>
                {/if}
              </div>
            </div>
          </article>
        {/each}
      </div>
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
      <img src={activeCert.image} alt={activeCert.title} class="modal-img" />
    </div>
  </div>
{/if}

<style>
  .cert-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 16px;
  }

  .cert-card {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 14px;
    background-color: var(--bg-elevated);
    border: 1px solid var(--border);
    border-radius: 6px;
  }

  .cert-thumb-btn {
    padding: 0;
    border: 1px solid var(--border);
    border-radius: 4px;
    overflow: hidden;
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;
  }

  .cert-thumb {
    display: block;
    width: 120px;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    transition: transform 0.2s ease;
  }

  .cert-thumb-btn:hover .cert-thumb {
    transform: scale(1.04);
  }

  .cert-info {
    display: flex;
    flex-direction: column;
    gap: 6px;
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
    margin-top: 4px;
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

  .modal-img {
    display: block;
    width: 100%;
    height: auto;
    max-height: 80vh;
    object-fit: contain;
    background: #ffffff;
  }

  @media (max-width: 540px) {
    .cert-card {
      flex-direction: column;
      align-items: flex-start;
    }

    .cert-thumb {
      width: 100%;
      max-width: 220px;
    }
  }
</style>
