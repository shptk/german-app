<script lang="ts">
  import { getLocale, setLocale, type Locale } from '$lib/i18n/index.svelte';

  // Text codes rather than flags: a flag names a country, not a language, and a
  // German flag reads as excluding Austrian and Swiss learners.
  const options: { locale: Locale; label: string }[] = [
    { locale: 'en', label: 'English' },
    { locale: 'de', label: 'Deutsch' },
  ];

  const current = $derived(getLocale());
</script>

<div class="lang-toggle">
  {#each options as option, i (option.locale)}
    {#if i > 0}
      <span class="sep" aria-hidden="true">|</span>
    {/if}
    <button
      type="button"
      data-lang-option={option.locale}
      aria-label={option.label}
      aria-pressed={current === option.locale}
      onclick={() => setLocale(option.locale)}
    >
      {option.locale.toUpperCase()}
    </button>
  {/each}
</div>

<style>
  .lang-toggle {
    pointer-events: auto;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    height: 40px;
    padding: 0 var(--s-3);
    border-radius: var(--r-pill);
    border: 1px solid var(--border);
    background: color-mix(in srgb, var(--surface) 92%, transparent);
    backdrop-filter: blur(12px);
    font: var(--t-small);
    line-height: 1;
  }

  .lang-toggle:hover {
    border-color: var(--accent-dim);
  }

  .lang-toggle button {
    background: none;
    border: 0;
    padding: 2px;
    font: inherit;
    color: var(--text-muted);
    cursor: pointer;
    transition: color var(--dur-fast) var(--ease);
  }

  .lang-toggle button:hover {
    color: var(--accent);
  }

  .lang-toggle button[aria-pressed='true'] {
    color: var(--accent);
    font-weight: 700;
  }

  .sep {
    color: var(--border);
  }
</style>
