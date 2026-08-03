<script lang="ts">
  import { app, updateSettings } from '$lib/stores/store.svelte';
  import { t } from '$lib/i18n/index.svelte';

  // Track the OS preference so a 'system' setting resolves to the right glyph and
  // live-updates if the user flips their OS theme while on 'system'.
  let systemDark = $state(
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches,
  );
  $effect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => (systemDark = e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  });

  const stored = $derived(app.state?.settings.theme ?? 'system');
  const isDark = $derived(stored === 'dark' || (stored === 'system' && systemDark));

  // Quick switch flips to an explicit light/dark; the full Light/Dark/System
  // dropdown in You → Appearance still owns the 'system' (follow-OS) choice.
  function toggle() {
    void updateSettings({ theme: isDark ? 'light' : 'dark' });
  }

  const label = $derived(
    isDark
      ? t('theme.switchToLight', 'Switch to light theme')
      : t('theme.switchToDark', 'Switch to dark theme'),
  );
</script>

<button
  class="theme-toggle"
  type="button"
  onclick={toggle}
  aria-label={label}
  title={label}
>
  <span class="icon" aria-hidden="true">{isDark ? '☀' : '☾'}</span>
</button>

<style>
  .theme-toggle {
    pointer-events: auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: var(--r-pill);
    border: 1px solid var(--border);
    background: color-mix(in srgb, var(--surface) 92%, transparent);
    backdrop-filter: blur(12px);
    color: var(--text-muted);
    cursor: pointer;
    transition:
      color var(--dur-fast) var(--ease),
      border-color var(--dur-fast) var(--ease);
  }

  .theme-toggle:hover {
    color: var(--accent);
    border-color: var(--accent-dim);
  }

  .icon {
    font-size: 1.15rem;
    line-height: 1;
  }
</style>
