<script lang="ts">
  import { profile } from "$lib/data/profile";
  const year = new Date().getFullYear();
</script>

<footer class="footer">
  <div class="container footer-inner">
    <span>&copy; {year} {profile.fullName}</span>
  </div>
</footer>

<style>
  .footer {
    border-top: 1px solid var(--border);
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
