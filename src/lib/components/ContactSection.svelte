<script lang="ts">
  import { lang } from "$lib/stores/lang.svelte";
  import { getProfile } from "$lib/data/profile";
  import TerminalWindow from "./TerminalWindow.svelte";

  const p = $derived(getProfile(lang.current));
  let copiedLabel = $state<string | null>(null);

  async function copyText(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      copiedLabel = label;
      setTimeout(() => {
        if (copiedLabel === label) {
          copiedLabel = null;
        }
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  }
</script>

<section id="contact" class="section">
  <div class="container">
    <h2 class="section-header"><span class="hex">0x04</span>- {p.ui.sections.contact}</h2>

    <div class="contact-wrap">
      <TerminalWindow title="contacts.sh">
        <div class="cmd-line">
          <span class="prompt">$</span> cat contacts.txt
        </div>

        <div class="contact-list">
          {#each p.contacts as item}
            <div class="contact-row">
              <span class="contact-label">{item.label}</span>
              <span class="contact-sep">:</span>

              {#if item.url}
                <a
                  href={item.url}
                  target={item.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.url.startsWith("mailto:") ? undefined : "noreferrer"}
                  class="contact-link"
                >
                  {item.handle}
                </a>
              {:else}
                <span class="contact-plain">{item.handle}</span>
              {/if}

              {#if item.copyValue}
                <button
                  type="button"
                  class="copy-btn"
                  onclick={() => copyText(item.label, item.copyValue!)}
                >
                  {copiedLabel === item.label ? p.ui.contact.copied : p.ui.contact.copy}
                </button>
              {/if}
            </div>
          {/each}
        </div>
      </TerminalWindow>
    </div>
  </div>
</section>

<style>
  .contact-wrap {
    max-width: 680px;
  }

  .cmd-line {
    color: var(--arctic-prim);
    margin-bottom: 14px;
  }

  .prompt {
    color: var(--green);
    margin-right: 6px;
  }

  .contact-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .contact-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-size: 0.88rem;
  }

  .contact-label {
    min-width: 92px;
    color: var(--accent);
  }

  .contact-sep {
    color: var(--arctic-prim);
  }

  .contact-link {
    color: var(--arctic-text);
    border-bottom: 1px dashed rgba(155, 164, 181, 0.4);
    transition: color 0.18s ease, border-color 0.18s ease;
  }

  .contact-link:hover {
    color: var(--accent);
    border-color: var(--accent);
  }

  .contact-plain {
    color: var(--arctic-text);
  }

  .copy-btn {
    margin-left: auto;
    padding: 3px 10px;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--arctic-prim);
    background-color: rgba(12, 19, 19, 0.5);
    border: 1px solid var(--border);
    border-radius: 4px;
    cursor: pointer;
    transition:
      color 0.18s ease,
      border-color 0.18s ease;
  }

  .copy-btn:hover {
    color: var(--arctic-text);
    border-color: var(--arctic-prim);
  }
</style>
