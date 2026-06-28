<script lang="ts">
    import { viewport } from '$lib/actions';
</script>

<section id="flight-sim" class="py-20 relative border-t border-zinc-800 overflow-hidden">
    <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>

    <div class="container mx-auto px-6 relative z-10">
        <h2
            class="text-3xl font-bold font-mono text-white flex items-center gap-4 mb-12 animate-on-scroll"
            use:viewport
        >
            <span class="text-[var(--color-schematic-primary)]">03.</span> Showcase: Browser Flight Simulator
        </h2>

        <div class="grid lg:grid-cols-12 gap-8 items-start">

            <!-- Left Panel: About -->
            <div
                class="lg:col-span-3 space-y-6 animate-on-scroll delay-100"
                use:viewport
            >
                <div class="border border-zinc-800 bg-zinc-900/80 p-6 backdrop-blur-sm">
                    <h3 class="text-white font-mono font-bold mb-4 flex items-center gap-2">
                        <div class="w-2 h-2 bg-[var(--color-schematic-primary)] animate-pulse rounded-full"></div>
                        About
                    </h3>
                    <p class="font-mono text-xs text-zinc-400 leading-relaxed mb-5">
                        Written in <span class="text-white font-bold">pure Rust</span>, compiled to WebAssembly. Physics-accurate Cessna 172 aerodynamic model based on Khan & Nahon (2015) — no JavaScript, no backend.
                    </p>
                    <div class="flex gap-2 flex-wrap">
                        {#each ["Rust", "Bevy 0.18", "Avian3D", "bevy_egui", "WASM", "Trunk"] as tech}
                            <span class="px-2 py-0.5 border border-zinc-700 text-zinc-400 bg-zinc-950 font-mono text-xs">{tech}</span>
                        {/each}
                    </div>

                    <div class="mt-5 pt-5 border-t border-zinc-800 space-y-1 font-mono text-[11px] text-zinc-500">
                        <div><span class="text-zinc-400">W/S</span> — elevator</div>
                        <div><span class="text-zinc-400">A/D</span> — ailerons</div>
                        <div><span class="text-zinc-400">Q/E</span> — rudder</div>
                        <div><span class="text-zinc-400">+/-</span> — throttle</div>
                        <div><span class="text-zinc-400">E</span> — engine start</div>
                        <div><span class="text-zinc-400">B</span> — brakes</div>
                        <div><span class="text-zinc-400">K/L</span> — mixture</div>
                        <div><span class="text-zinc-400">F</span> — camera mode</div>
                        <div><span class="text-zinc-400">P</span> — pause</div>
                        <div><span class="text-zinc-400">F3</span> — debug menu</div>
                        <div><span class="text-zinc-400">F4</span> — map</div>
                        <div><span class="text-zinc-400">G</span> — physics gizmos</div>
                    </div>
                </div>
            </div>

            <!-- Right Panel: Sim -->
            <div
                class="lg:col-span-9 animate-on-scroll delay-200"
                use:viewport
            >
                <div class="relative w-full border border-zinc-700 bg-black overflow-hidden" style="aspect-ratio: 16/9;">

                    <!-- Corner decorations -->
                    <div class="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[var(--color-schematic-primary)] z-30 pointer-events-none"></div>
                    <div class="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-[var(--color-schematic-primary)] z-30 pointer-events-none"></div>
                    <div class="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-[var(--color-schematic-primary)] z-30 pointer-events-none"></div>
                    <div class="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[var(--color-schematic-primary)] z-30 pointer-events-none"></div>

                    <iframe
                        src="/flight-sim/index.html"
                        title="Browser Flight Simulator"
                        class="absolute inset-0 w-full h-full border-0"
                        allow="fullscreen"
                    ></iframe>
                </div>
            </div>

        </div>
    </div>
</section>
