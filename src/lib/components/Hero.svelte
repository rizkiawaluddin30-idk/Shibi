<script lang="ts">
  import { lang } from "$lib/stores/lang.svelte";
  import { getProfile } from "$lib/data/profile";
  import TerminalWindow from "./TerminalWindow.svelte";
  import LanguageSwitcher from "./LanguageSwitcher.svelte";

  const p = $derived(getProfile(lang.current));
  let typedGreeting = $state("");

  $effect(() => {
    const full = p.greeting;
    let index = 0;
    typedGreeting = "";

    const timer = setInterval(() => {
      if (index >= full.length) {
        clearInterval(timer);
        return;
      }
      typedGreeting += full[index];
      index += 1;
    }, 45);

    return () => clearInterval(timer);
  });
</script>

<section id="top" class="hero">
  <div class="container hero-grid">
    <div class="hero-left">
      <div class="hero-intro">
        <img
          src={p.avatar.src}
          alt={p.avatar.alt}
          class="avatar-img"
          width="124"
          height="124"
        />
        <div class="hero-copy">
          <h1 class="hero-title" class:ja={lang.current === "ja"} aria-label={p.greeting}>
            <span>{typedGreeting}</span><span class="cursor" aria-hidden="true"></span>
          </h1>
          <p class="hero-summary">{p.heroSummary}</p>
        </div>
      </div>

      <div class="cta-row">
        <a href="#projects" class="btn btn-ghost">{p.ui.hero.viewProjects}</a>
        <a href="#experience" class="btn btn-ghost">{p.ui.hero.experience}</a>
        <a href={p.githubUrl} target="_blank" rel="noreferrer" class="btn btn-ghost">
          {p.ui.hero.github}
        </a>
        <a href="#contact" class="btn btn-ghost">{p.ui.hero.contact}</a>
      </div>

      <div class="lang-row">
        <LanguageSwitcher />
      </div>
    </div>

    <div class="hero-right">
      <TerminalWindow title="whoami.sh">
        <div class="cmd-line">
          <span class="prompt">$</span> cat profile.json
        </div>
        <div class="facts">
          {#each p.quickFacts as fact}
            <div class="fact-row">
              <span class="fact-key">{fact.key}</span>
              <span class="fact-sep">:</span>
              <span class="fact-val">"{fact.value}"</span>
            </div>
          {/each}
        </div>
      </TerminalWindow>
    </div>
  </div>
</section>

<style>
  .hero {
    padding: 72px 0 80px;
  }

  .hero-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 40px;
    align-items: center;
  }

  .hero-intro {
    display: flex;
    align-items: center;
    gap: 22px;
    margin-bottom: 28px;
  }

  .avatar-img {
    width: 124px;
    height: 124px;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    object-fit: cover;
    object-position: 50% 42%;
    border: 2px solid var(--arctic-fg);
    box-shadow: 0 0 20px rgba(125, 211, 252, 0.14);
    flex-shrink: 0;
  }

  .hero-copy {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
  }

  .hero-title {
    margin: 0;
    font-family: var(--font-sans);
    font-size: clamp(2.1rem, 4.8vw, 3.3rem);
    font-weight: 500;
    line-height: 1.15;
    letter-spacing: -0.02em;
    min-height: 1.2em;
    color: var(--arctic-text);
  }

  .hero-title.ja {
    font-size: clamp(1.55rem, 3.4vw, 2.45rem);
    letter-spacing: -0.03em;
    white-space: nowrap;
  }

  .cursor {
    display: inline-block;
    width: 2px;
    height: 0.9em;
    margin-left: 4px;
    vertical-align: -0.08em;
    background-color: var(--accent);
    animation: blink 900ms steps(2, start) infinite;
  }

  @keyframes blink {
    to {
      opacity: 0;
    }
  }

  .hero-summary {
    margin: 0;
    color: rgba(241, 246, 249, 0.82);
    font-size: 1.02rem;
    max-width: 56ch;
  }

  .cta-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  .lang-row {
    margin-top: 14px;
    display: flex;
    align-items: center;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 9px 15px;
    white-space: nowrap;
    font-family: var(--font-mono);
    font-size: 0.84rem;
    border-radius: 4px;
    border: 1px solid var(--border);
    transition:
      background-color 0.2s ease,
      color 0.2s ease,
      border-color 0.2s ease;
  }

  .btn-ghost {
    background-color: transparent;
    color: var(--arctic-text);
  }

  .btn-ghost:hover {
    background-color: var(--arctic-text);
    color: #0c1313;
    border-color: var(--arctic-text);
  }

  .cmd-line {
    color: var(--arctic-prim);
    margin-bottom: 12px;
  }

  .prompt {
    color: var(--green);
    margin-right: 6px;
  }

  .facts {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .fact-row {
    display: flex;
    flex-wrap: nowrap;
    align-items: baseline;
    gap: 6px;
    font-size: 0.83rem;
  }

  .fact-key {
    color: var(--accent);
    flex-shrink: 0;
  }

  .fact-sep {
    color: var(--arctic-prim);
    flex-shrink: 0;
  }

  .fact-val {
    color: var(--arctic-text);
  }

  @media (max-width: 900px) {
    .hero {
      padding: 48px 0 56px;
    }

    .hero-grid {
      grid-template-columns: 1fr;
      gap: 28px;
    }
  }

  @media (max-width: 540px) {
    .hero-intro {
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
    }

    .avatar-img {
      width: 104px;
      height: 104px;
    }
  }

  @media (max-width: 400px) {
    .hero-title.ja {
      white-space: normal;
    }
  }
</style>
