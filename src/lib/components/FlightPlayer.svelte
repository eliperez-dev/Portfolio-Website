<script lang="ts">
	import { tick } from 'svelte';

	let running = $state(false);
	let launchButton = $state<HTMLButtonElement>();
	let frame = $state<HTMLIFrameElement>();

	function launch() {
		running = true;
	}

	async function exit() {
		running = false;
		await tick();
		launchButton?.focus({ preventScroll: true });
	}

	function handleKey(event: KeyboardEvent) {
		if (running && event.key === 'Escape') exit();
	}

	function handleLoad() {
		// Keyboard events from the same-origin game don't bubble to the parent.
		// Removing the iframe also discards its window and this listener.
		frame?.contentDocument?.addEventListener('keydown', handleKey, true);
		frame?.focus({ preventScroll: true });
	}
</script>

<svelte:window onkeydown={handleKey} />

<div class="relative aspect-video w-full overflow-hidden border border-zinc-700 bg-black font-mono">
	<div class="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
		{#each ['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'] as corner}
			<span class="absolute h-4 w-4 border-[var(--color-schematic-primary)] {corner}"></span>
		{/each}
	</div>

	{#if running}
		<iframe
			bind:this={frame}
			src="/flight-sim/index.html"
			title="Browser Flight Simulator"
			allow="fullscreen"
			onload={handleLoad}
			class="absolute inset-0 h-full w-full border-0"
		></iframe>
	{:else}
		<div class="launch-panel absolute inset-0 flex flex-col items-center justify-center gap-3 sm:gap-5">
			<svg
				viewBox="0 0 240 84" fill="none" stroke="currentColor" stroke-width="1.5"
				class="h-[27%] max-h-28 text-[var(--color-schematic-primary)]" aria-hidden="true"
			>
				<path opacity=".45" d="M0 44h67m106 0h67M23 40v8m18-8v8m18-8v8m122-8v8m18-8v8m18-8v8M94 17h19m14 0h19M103 28h10m14 0h10m-34 32h10m14 0h10M94 71h19m14 0h19"/>
				<path stroke-width="3" d="M73 44h26l9 8 12-10 12 10 9-8h26"/>
				<path fill="currentColor" d="M116 2h8l-4 5z"/>
			</svg>
			<button
				type="button"
				bind:this={launchButton}
				onclick={launch}
				class="flex items-center gap-3 bg-[var(--color-schematic-primary)] px-5 py-3 text-xs font-bold tracking-wider text-black uppercase transition-colors hover:bg-white sm:px-7 sm:text-sm"
			>
				<svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
					<path d="M0 0v14l12-7z" />
				</svg>
				Launch simulator
			</button>
			<p class="text-xs text-zinc-400 sm:text-sm">Cessna 172 · Keyboard required</p>
		</div>
	{/if}
</div>

<div class="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-zinc-400">
	{#if running}
		<button
			type="button"
			onclick={exit}
			class="border border-zinc-700 px-4 py-2 font-bold tracking-wider text-[var(--color-schematic-primary)] uppercase transition-colors hover:border-[var(--color-schematic-primary)]"
		>
			Exit simulator (Esc)
		</button>
	{/if}
	<ul class="flex flex-wrap gap-x-5 gap-y-2">
		<li><kbd class="text-zinc-200">+ / −</kbd> throttle</li>
		<li><kbd class="text-zinc-200">W / S</kbd> pitch</li>
		<li><kbd class="text-zinc-200">A / D</kbd> roll</li>
		<li><kbd class="text-zinc-200">H</kbd> handbook</li>
	</ul>
</div>

<style>
	.launch-panel {
		background:
			linear-gradient(#ffffff08 1px, transparent 1px) center / 48px 48px,
			linear-gradient(90deg, #ffffff08 1px, transparent 1px) center / 48px 48px,
			radial-gradient(ellipse at 50% 36%, #11252b, #080a0c 72%);
	}
</style>
