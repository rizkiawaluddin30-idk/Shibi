<script lang="ts">
  import { lang, type Locale } from "$lib/stores/lang.svelte";

  const options: Array<{ code: Locale; label: string }> = [
    { code: "en", label: "English" },
    { code: "id", label: "Bahasa Indonesia" },
    { code: "ja", label: "日本語" }
  ];

  const activeIndex = $derived(
    Math.max(
      0,
      options.findIndex((o) => o.code === lang.current)
    )
  );
</script>

<div class="lang-switcher" role="group" aria-label="Language switcher">
  <span
    class="slider"
    style="transform: translateX({activeIndex * 38}px)"
    aria-hidden="true"
  ></span>

  {#each options as opt}
    <button
      type="button"
      class="lang-btn"
      class:active={lang.current === opt.code}
      onclick={() => lang.set(opt.code)}
      aria-label={opt.label}
      aria-pressed={lang.current === opt.code}
      title={opt.label}
    >
      {#if opt.code === "en"}
        <!-- UK Union Jack -->
        <svg viewBox="0 0 24 24" class="flag" aria-hidden="true">
          <defs>
            <clipPath id="clip-uk">
              <circle cx="12" cy="12" r="12" />
            </clipPath>
          </defs>
          <g clip-path="url(#clip-uk)">
            <rect width="24" height="24" fill="#012169" />
            <path d="M0 0 L24 24 M24 0 L0 24" stroke="#ffffff" stroke-width="4.2" />
            <path d="M0 0 L24 24 M24 0 L0 24" stroke="#C8102E" stroke-width="2" />
            <path d="M12 0 V24 M0 12 H24" stroke="#ffffff" stroke-width="6.5" />
            <path d="M12 0 V24 M0 12 H24" stroke="#C8102E" stroke-width="3.6" />
          </g>
        </svg>
      {:else if opt.code === "id"}
        <!-- Indonesia Red & White -->
        <svg viewBox="0 0 24 24" class="flag" aria-hidden="true">
          <defs>
            <clipPath id="clip-id">
              <circle cx="12" cy="12" r="12" />
            </clipPath>
          </defs>
          <g clip-path="url(#clip-id)">
            <rect width="24" height="12" y="0" fill="#CE1126" />
            <rect width="24" height="12" y="12" fill="#ffffff" />
          </g>
        </svg>
      {:else}
        <!-- Japan Hinomaru -->
        <svg viewBox="0 0 24 24" class="flag" aria-hidden="true">
          <defs>
            <clipPath id="clip-jp">
              <circle cx="12" cy="12" r="12" />
            </clipPath>
          </defs>
          <g clip-path="url(#clip-jp)">
            <rect width="24" height="24" fill="#ffffff" />
            <circle cx="12" cy="12" r="6" fill="#BC002D" />
          </g>
        </svg>
      {/if}
    </button>
  {/each}
</div>

<style>
  .lang-switcher {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px;
    border-radius: 999px;
    background: rgba(27, 36, 54, 0.85);
    border: 1px solid var(--border);
  }

  .slider {
    position: absolute;
    left: 4px;
    top: 4px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 2px solid var(--accent);
    background: rgba(125, 211, 252, 0.16);
    box-shadow: 0 0 12px rgba(125, 211, 252, 0.35);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    pointer-events: none;
  }

  .lang-btn {
    position: relative;
    z-index: 1;
    width: 32px;
    height: 32px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    opacity: 0.65;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  .lang-btn:hover {
    opacity: 0.95;
  }

  .lang-btn.active {
    opacity: 1;
  }

  .flag {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: block;
  }
</style>
