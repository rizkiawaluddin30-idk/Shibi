<script lang="ts">
  import { lang } from "$lib/stores/lang.svelte";
  import { getProfile } from "$lib/data/profile";
  import TerminalWindow from "./TerminalWindow.svelte";

  const p = $derived(getProfile(lang.current));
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
</style>
