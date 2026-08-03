<script lang="ts">
  import { t } from '$lib/i18n/index.svelte';
  // 404 fallback route.
</script>

<header>
  <h1>{t('notFound.notFound', 'Not found')}</h1>
  <p>{t('notFound.thatPageDoesnT', 'That page doesn\'t exist.')}</p>
</header>

<a class="back" href="#/today">{t('notFound.goToToday', 'Go to Today')}</a>

<style>
  .back {
    display: inline-flex;
    align-items: center;
    min-height: var(--tap-min);
    padding: 0 var(--s-4);
    border-radius: var(--r-pill);
    background: var(--accent-weak);
    color: var(--accent);
    font-weight: 600;
  }
</style>
