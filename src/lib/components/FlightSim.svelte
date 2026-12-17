<script lang="ts">
    import { viewport } from '$lib/actions';
    import FlightPlayer from './FlightPlayer.svelte';
</script>

<section id="flight-sim" class="py-20 relative border-t border-zinc-800 overflow-hidden">
    <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>

    <div class="container mx-auto px-6 relative z-10">
        <h2
            class="text-2xl sm:text-3xl font-bold font-mono text-white flex items-center gap-4 mb-12 animate-on-scroll"
            use:viewport
        >
            <span class="text-[var(--color-schematic-primary)]">04.</span> Showcase: Browser Flight Simulator
        </h2>

        <div class="grid lg:grid-cols-12 gap-8 items-start">

            <!-- Left Panel: About -->
            <div
                class="lg:col-span-3 space-y-6 animate-on-scroll delay-100"
                use:viewport
            >
                <div class="border border-zinc-800 bg-zinc-900/80 p-6 backdrop-blur-sm">
                    <h3 class="text-white font-mono font-bold mb-4 flex items-center gap-2">
                        <span class="w-2 h-2 bg-[var(--color-schematic-primary)] rounded-full"></span>
                        About
                    </h3>
                    <p class="font-mono text-sm text-zinc-300 leading-relaxed mb-4">
                        I modeled the Cessna 172 one surface at a time. Move the controls and the simulator calculates how the forces on each wing and tail surface change.
                    </p>
                    <p class="font-mono text-sm text-zinc-300 leading-relaxed mb-5">
                        The physics run in your browser as WebAssembly. A Rust server relays aircraft positions so pilots can fly together.
                    </p>
                    <div class="flex gap-2 flex-wrap">
                        {#each ["Rust", "Bevy 0.18", "Avian3D", "bevy_egui", "WASM", "Tokio", "Axum"] as tech}
                            <span class="px-2 py-0.5 border border-zinc-700 text-zinc-400 bg-zinc-950 font-mono text-xs">{tech}</span>
                        {/each}
                    </div>

                    <a
                        href="https://github.com/eliperez-dev/browser-flight-sim"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="mt-5 block border-t border-zinc-800 pt-5 text-xs font-mono uppercase tracking-wider text-[var(--color-schematic-primary)] hover:underline"
                    >View source ↗</a>
                </div>
            </div>

            <!-- Right Panel: Sim -->
            <div
                class="lg:col-span-9 animate-on-scroll delay-200"
                use:viewport
            >
                <FlightPlayer />
            </div>

        </div>
    </div>
</section>
