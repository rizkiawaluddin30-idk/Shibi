<script lang="ts">
  import { lang } from "$lib/stores/lang.svelte";
  import { getProfile } from "$lib/data/profile";

  const p = $derived(getProfile(lang.current));
  const links = $derived([
    { href: "#about", label: p.ui.nav.about },
    { href: "#experience", label: p.ui.nav.experience },
    { href: "#projects", label: p.ui.nav.projects },
    { href: "#certifications", label: p.ui.nav.certs },
    { href: "#contact", label: p.ui.nav.contact }
  ]);
</script>

<header class="navbar">
  <div class="container nav-inner">
    <a href="#top" class="brand">~/miki</a>
    <nav class="nav-links" aria-label="Primary navigation">
      {#each links as link}
        <a href={link.href} class="nav-link">{link.label}</a>
      {/each}
    </nav>
  </div>
</header>

<style>
  .navbar {
    position: sticky;
    top: 0;
    z-index: 40;
    background: rgba(12, 19, 19, 0.82);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border);
  }

  .nav-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 60px;
    gap: 16px;
  }

  .brand {
    font-family: var(--font-mono);
    font-size: 1rem;
    font-weight: 500;
    color: var(--arctic-text);
    letter-spacing: -0.02em;
  }

  .brand:hover {
    color: var(--accent);
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
  }

  .nav-link {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    color: var(--arctic-prim);
    transition: color 0.18s ease;
  }

  .nav-link:hover {
    color: var(--arctic-text);
  }

  @media (max-width: 768px) {
    .navbar {
      display: none;
    }
  }
</style>
