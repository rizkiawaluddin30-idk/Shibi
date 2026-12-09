<script lang="ts">
  import { lang } from "$lib/stores/lang.svelte";
  import { getProfile } from "$lib/data/profile";

  const p = $derived(getProfile(lang.current));
  const year = new Date().getFullYear();
</script>

<footer class="footer">
  <div class="container footer-inner">
    <span>&copy; {year} {p.fullName}</span>
  </div>
</footer>

<style>
  .footer {
    padding: 28px 0 36px;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--arctic-prim);
  }

  .footer-inner {
    display: flex;
    justify-content: center;
    text-align: center;
  }
</style>
