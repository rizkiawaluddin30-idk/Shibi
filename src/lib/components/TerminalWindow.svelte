<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    title?: string;
    children: Snippet;
  }

  let { title = "shell", children }: Props = $props();
</script>

<div class="terminal">
  <div class="terminal-bar">
    <div class="dots" aria-hidden="true">
      <span class="dot red"></span>
      <span class="dot yellow"></span>
      <span class="dot green"></span>
    </div>
    <span class="terminal-title">{title}</span>
  </div>
  <div class="terminal-body">
    {@render children()}
  </div>
</div>

<style>
  .terminal {
    background-color: var(--arctic-bg);
    border: 1px solid var(--border);
    border-radius: 6px;
    overflow: hidden;
    font-family: var(--font-mono);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.32);
  }

  .terminal-bar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background-color: rgba(12, 19, 19, 0.45);
    border-bottom: 1px solid var(--border);
  }

  .dots {
    display: flex;
    gap: 6px;
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    opacity: 0.85;
  }

  .dot.red {
    background-color: #f87171;
  }

  .dot.yellow {
    background-color: #fbbf24;
  }

  .dot.green {
    background-color: #4ade80;
  }

  .terminal-title {
    font-size: 0.78rem;
    color: var(--arctic-prim);
  }

  .terminal-body {
    padding: 18px 20px;
    font-size: 0.88rem;
    line-height: 1.65;
    color: var(--arctic-text);
  }
</style>
