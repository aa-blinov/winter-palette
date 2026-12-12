<script>
  import { Badge, Button, Toaster, toast } from '@monos/ui';
  import { Check, Copy, Download, Moon, Sun } from 'lucide-svelte';
  import {
    PALETTES,
    ROLES,
    bestTextOn,
    clonePalette,
    contrastRatio,
    contrastReport,
    cssVariables,
    normalizeHex,
    paletteById,
    paletteListText,
    passesAA,
  } from './lib/palettes.js';
  import { CARD_H, CARD_W, drawPaletteCard } from './lib/card.js';

  const MODE_KEY = 'winter-palette:mode';

  let mode = typeof document !== 'undefined' ? document.documentElement.getAttribute('data-mode') || 'dark' : 'dark';
  let selectedId = 'first-snow';
  let draft = clonePalette(paletteById(selectedId));
  let copiedCss = false;
  let copiedList = false;

  $: report = contrastReport(draft);
  $: cssText = cssVariables(draft);
  $: listText = paletteListText(draft);
  $: isCustom = ROLES.some(({ id }) => draft.colors[id] !== paletteById(selectedId).colors[id]);

  function selectPalette(id) {
    selectedId = id;
    draft = clonePalette(paletteById(id));
  }

  function updateRole(role, value) {
    const hex = normalizeHex(value);
    if (!hex) return;
    draft = { ...draft, colors: { ...draft.colors, [role]: hex } };
  }

  async function copyText(text, kind) {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      area.remove();
    }
    if (kind === 'css') {
      copiedCss = ok;
      if (ok) setTimeout(() => (copiedCss = false), 1800);
      toast(ok ? { title: 'CSS variables copied', duration: 1800 } : { title: 'Clipboard blocked', tone: 'danger', duration: 2000 });
    } else {
      copiedList = ok;
      if (ok) setTimeout(() => (copiedList = false), 1800);
      toast(ok ? { title: 'Palette copied', duration: 1800 } : { title: 'Clipboard blocked', tone: 'danger', duration: 2000 });
    }
  }

  async function copyHex(hex) {
    try {
      await navigator.clipboard.writeText(hex);
      toast({ title: `${hex} copied`, duration: 1400 });
    } catch {
      toast({ title: 'Clipboard blocked', tone: 'danger', duration: 2000 });
    }
  }

  function downloadPng() {
    const offscreen = document.createElement('canvas');
    offscreen.width = CARD_W;
    offscreen.height = CARD_H;
    const ctx = offscreen.getContext('2d');
    drawPaletteCard(ctx, draft);
    offscreen.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${draft.id}-palette.png`;
      link.click();
      URL.revokeObjectURL(url);
      toast({ title: 'Downloaded palette card PNG', duration: 1800 });
    }, 'image/png');
  }

  function toggleMode() {
    mode = mode === 'light' ? 'dark' : 'light';
    const root = document.documentElement;
    root.classList.add('theme-switching');
    root.setAttribute('data-mode', mode);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }
</script>

<div class="flex min-h-screen flex-col bg-canvas font-mono text-ink">
  <header class="border-b border-line bg-canvas px-3 py-2.5 sm:px-5">
    <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
      <div class="flex min-w-0 items-center gap-2.5">
        <span class="text-sm font-semibold sm:text-base">winter-palette</span>
        <span class="hidden text-xs text-ink-faint md:inline">| Winter Mood Palettes for Creators</span>
      </div>
      <Button variant="secondary" size="sm" class="px-2" on:click={toggleMode} aria-label="Toggle color mode" title="Toggle light / dark">
        {#if mode === 'light'}
          <Moon class="h-3.5 w-3.5" />
        {:else}
          <Sun class="h-3.5 w-3.5" />
        {/if}
      </Button>
    </div>
  </header>

  <main class="mx-auto w-full max-w-7xl flex-1 px-3 py-4 sm:px-5">
    <section aria-label="Mood palettes">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {#each PALETTES as palette}
          <button
            type="button"
            on:click={() => selectPalette(palette.id)}
            aria-pressed={selectedId === palette.id}
            class="rounded-ui border bg-surface p-3.5 text-left transition-colors duration-fast {selectedId === palette.id ? 'border-ink' : 'border-line hover:border-ink-soft'}"
          >
            <span class="flex items-baseline justify-between gap-2">
              <span class="text-sm font-bold uppercase tracking-wider">{palette.name}</span>
              <span class="text-xs text-ink-faint">{palette.mood}</span>
            </span>
            <span class="mt-3 grid grid-cols-4 gap-2">
              {#each ROLES as role}
                <span
                  role="button"
                  tabindex="0"
                  title="Copy {palette.colors[role.id]}"
                  aria-label="Copy {role.label} {palette.colors[role.id]}"
                  class="block h-16 rounded-[6px] border border-line"
                  style="background: {palette.colors[role.id]};"
                  on:click|stopPropagation={() => copyHex(palette.colors[role.id])}
                  on:keydown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      copyHex(palette.colors[role.id]);
                    }
                  }}
                ></span>
              {/each}
            </span>
            <span class="mt-2 grid grid-cols-4 gap-2 text-center text-[11px] text-ink-soft tabular-nums">
              {#each ROLES as role}
                <span>{palette.colors[role.id]}</span>
              {/each}
            </span>
          </button>
        {/each}
      </div>
      <p class="mt-2 text-xs text-ink-faint">Click a palette to preview it below. Click a swatch to copy its hex.</p>
    </section>

    <section class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start" aria-label="Palette preview and export">
      <div class="rounded-ui border border-line bg-surface p-4 sm:p-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 class="text-base font-bold">{draft.name}</h1>
            <p class="text-xs text-ink-faint">
              {draft.mood}{isCustom ? ' · tweaked by you' : ''}
            </p>
          </div>
          <Badge tone={passesAA(report.inkOnPaper) ? 'success' : 'warning'} dot>
            Ink on paper {report.inkOnPaper.toFixed(1)}:1 {passesAA(report.inkOnPaper) ? 'AA' : 'below AA'}
          </Badge>
        </div>

        <div class="mt-4 rounded-ui border border-line p-5 sm:p-6" style="background: {draft.colors.paper}; color: {draft.colors.ink};">
          <p class="text-[11px] font-bold uppercase tracking-[0.18em]" style="color: {draft.colors.accent};">The Sunday Post</p>
          <h2 class="mt-2 text-3xl font-bold leading-tight sm:text-4xl" style="font-family: Georgia, 'Times New Roman', serif;">Winter, written weekly.</h2>
          <p class="mt-3 max-w-xl text-sm leading-relaxed" style="color: {draft.colors.ink};">
            A short letter on making things in the cold months: what<rsquo/>s playing in the studio, what got cut from this
            week<rsquo/>s draft, and one idea worth stealing before spring.
          </p>
          <div class="mt-5 flex flex-wrap items-center gap-3">
            <span class="inline-flex items-center rounded-full px-4 py-2 text-sm font-bold" style="background: {draft.colors.accent}; color: {bestTextOn(draft.colors.accent)};">
              Subscribe free
            </span>
            <span class="text-sm font-semibold underline decoration-2 underline-offset-4" style="color: {draft.colors.accent};">Read the archive</span>
          </div>
          <div class="mt-6 rounded-[8px] p-4" style="background: {draft.colors.mist}; color: {draft.colors.ink};">
            <p class="text-xs font-bold uppercase tracking-widest" style="color: {draft.colors.accent};">Card preview</p>
            <p class="mt-1 text-sm font-semibold">Episode 42: mixing the quiet tracks</p>
            <p class="mt-1 text-xs opacity-80">Show notes, chapters and the palette used for this season<rsquo/>s artwork.</p>
          </div>
        </div>

        <div class="mt-4 space-y-2">
          {#each ROLES as role}
            <div class="flex items-center gap-3">
              <input
                type="color"
                value={draft.colors[role.id]}
                aria-label="{role.label} color"
                class="h-9 w-12 shrink-0 cursor-pointer rounded-[6px] border border-line bg-surface p-0.5"
                on:input={(e) => updateRole(role.id, e.currentTarget.value)}
              />
              <span class="w-16 text-xs text-ink-soft">{role.label}</span>
              <span class="text-xs tabular-nums">{draft.colors[role.id]}</span>
              <span class="ml-auto text-[11px] text-ink-faint tabular-nums">
                vs paper {contrastRatio(draft.colors[role.id], draft.colors.paper).toFixed(1)}:1
              </span>
            </div>
          {/each}
        </div>
      </div>

      <div class="space-y-4">
        <section class="rounded-ui border border-line bg-surface p-4" aria-label="Copy palette">
          <h2 class="text-xs font-semibold uppercase tracking-wider">Ready to post</h2>
          <div class="mt-3 flex gap-2">
            <Button variant="primary" size="sm" class="flex-1" on:click={downloadPng}>
              <Download class="h-3.5 w-3.5" />
              <span>Download PNG card</span>
            </Button>
            <Button variant="secondary" size="sm" class="flex-1" on:click={() => copyText(cssText, 'css')}>
              {#if copiedCss}
                <Check class="h-3.5 w-3.5" />
              {:else}
                <Copy class="h-3.5 w-3.5" />
              {/if}
              <span>{copiedCss ? 'Copied' : 'Copy CSS vars'}</span>
            </Button>
          </div>
          <Button variant="secondary" size="sm" full class="mt-2" on:click={() => copyText(listText, 'list')}>
            {#if copiedList}
              <Check class="h-3.5 w-3.5" />
            {:else}
              <Copy class="h-3.5 w-3.5" />
            {/if}
            <span>{copiedList ? 'Copied' : 'Copy palette text'}</span>
          </Button>
          <pre class="mt-3 overflow-auto whitespace-pre rounded-ui bg-canvas p-3 text-xs leading-relaxed text-ink-soft">{cssText}</pre>
          <p class="mt-2 text-xs leading-relaxed text-ink-faint">
            The PNG carries the swatches, hex codes and a preview mock on a 1200x800 card: drop it straight into show notes or a post.
          </p>
        </section>
      </div>
    </section>
  </main>

  <footer class="px-5 pb-4 text-center text-xs text-ink-faint">
    Four hexes per mood: Paper, Ink, Accent, Mist. Contrast is WCAG ratio of ink on paper.
  </footer>

  <Toaster position="bottom-right" />
</div>
