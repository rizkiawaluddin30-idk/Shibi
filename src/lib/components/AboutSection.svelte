<script lang="ts">
  import { lang } from "$lib/stores/lang.svelte";
  import { getProfile } from "$lib/data/profile";
  import TerminalWindow from "./TerminalWindow.svelte";

  const p = $derived(getProfile(lang.current));
</script>

<section id="about" class="section">
  <div class="container">
    <h2 class="section-header"><span class="hex">0x00</span>- {p.ui.sections.about}</h2>

    <div class="about-grid">
      <div class="about-story">
        {#each p.aboutParagraphs as paragraph}
          <p>{paragraph}</p>
        {/each}
      </div>

      <div class="about-skills">
        <TerminalWindow title="skills.sh">
          <div class="cmd-line">
            <span class="prompt">$</span> ls --skills
          </div>
          <div class="skill-groups">
            {#each p.skills as group}
              <div class="skill-group">
                <div class="skill-cat">{group.category}:</div>
                <div class="skill-items">
                  {#each group.items as item}
                    <span class="skill-pill">{item}</span>
                  {/each}
                </div>
              </div>
            {/each}
          </div>
        </TerminalWindow>
      </div>
    </div>
  </div>
</section>

<style>
  .about-grid {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 36px;
    align-items: start;
  }

  .about-story p {
    margin: 0 0 16px;
    color: rgba(241, 246, 249, 0.86);
    font-size: 0.98rem;
  }

  .cmd-line {
    color: var(--arctic-prim);
    margin-bottom: 14px;
  }

  .prompt {
    color: var(--green);
    margin-right: 6px;
  }

  .skill-groups {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .skill-cat {
    color: var(--accent);
    font-size: 0.82rem;
    margin-bottom: 8px;
  }

  .skill-items {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .skill-pill {
    padding: 3px 9px;
    font-size: 0.78rem;
    color: var(--arctic-text);
    background-color: rgba(12, 19, 19, 0.45);
    border: 1px solid var(--border);
    border-radius: 4px;
  }

  @media (max-width: 900px) {
    .about-grid {
      grid-template-columns: 1fr;
      gap: 28px;
    }
  }
</style>
