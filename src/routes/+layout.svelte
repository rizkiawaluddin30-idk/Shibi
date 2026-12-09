<script lang="ts">
  import "../app.css";
  import { lang } from "$lib/stores/lang.svelte";
  import type { Snippet } from "svelte";

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();

  $effect(() => {
    lang.init();
  });
</script>

{@render children()}
