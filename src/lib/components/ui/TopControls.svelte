<script lang="ts">
  // The fixed top-right control cluster: language, then theme.
  //
  // The anchor used to live inside ThemeToggle. It moved here when the language
  // switcher arrived so both controls share one positioning context and stay
  // aligned with the content column.
  import LangToggle from './LangToggle.svelte';
  import ThemeToggle from './ThemeToggle.svelte';
</script>

<div class="anchor">
  <LangToggle />
  <ThemeToggle />
</div>

<style>
  /* Pin to the right edge of the centered content column (mirrors the tabbar's
     max-width + margin-inline:auto trick) so it lines up with content on wide screens. */
  .anchor {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 20;
    max-width: var(--content-max);
    margin-inline: auto;
    padding: calc(var(--safe-t) + var(--s-3)) var(--s-4) 0;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: var(--s-2);
    pointer-events: none;
  }
</style>
