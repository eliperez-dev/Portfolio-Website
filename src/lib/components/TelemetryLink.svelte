<script lang="ts">
    import { viewport } from '$lib/actions';

    const mapOrigin = 'https://untileverycage.org';
    const defaultView = { lat: 38.0265, lng: -95.00781, zoom: 3 };
    let map: HTMLIFrameElement;
    let requested = $state(defaultView);
    let center = $state(defaultView);
    let locating = $state(false);
    let notice = $state('');

    const mapUrl = $derived(
        `${mapOrigin}/?` + new URLSearchParams({
            lat: String(requested.lat),
            lng: String(requested.lng),
            zoom: String(requested.zoom),
            country: 'all',
            state: 'all',
            layers: 'slaughter,processing,labs,breeders,dealers,exhibitors'
        })
    );

    function updateCenter(event: MessageEvent) {
        if (event.origin !== mapOrigin || event.source !== map?.contentWindow) return;
        if (event.data?.type !== 'map-update') return;

        const { lat, lng, zoom } = event.data;
        if (
            !Number.isFinite(lat) || Math.abs(lat) > 90 ||
            !Number.isFinite(lng) || Math.abs(lng) > 180 ||
            !Number.isFinite(zoom) || zoom < 0 || zoom > 24
        ) return;

        // Panning updates the readout without reloading the embedded map.
        center = { lat, lng, zoom };
    }

    function locateUser() {
        if (locating) return;
        if (!navigator.geolocation) {
            notice = 'Location is unavailable. Use the map search instead.';
            return;
        }

        locating = true;
        notice = '';
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                // City-scale zoom only needs approximate coordinates.
                requested = {
                    lat: Number(coords.latitude.toFixed(2)),
                    lng: Number(coords.longitude.toFixed(2)),
                    zoom: 10
                };
                center = requested;
                locating = false;
            },
            () => {
                notice = 'Couldn’t get your location. Use the map search instead.';
                locating = false;
            },
            { timeout: 10000 }
        );
    }
</script>

<svelte:window onmessage={updateCenter} />

<section id="telemetry" class="py-20 relative border-t border-zinc-800 overflow-hidden">
    <!-- Background grid decoration -->
    <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>

    <div class="container mx-auto px-6 relative z-10">
        <h2 
            class="text-2xl sm:text-3xl font-bold font-mono text-white flex items-center gap-4 mb-12 animate-on-scroll"
            use:viewport
        >
            <span class="text-[var(--color-schematic-primary)]">05.</span> Showcase: Until Every Cage Is Empty
        </h2>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div class="min-w-0 lg:col-span-3 space-y-6 animate-on-scroll delay-100" use:viewport>
                <div class="border border-zinc-800 bg-zinc-900/80 p-4 sm:p-6 backdrop-blur-sm">
                    <h3 class="text-white font-mono font-bold mb-4 flex items-center gap-2">
                        <span class="w-2 h-2 bg-[var(--color-schematic-primary)] rounded-full"></span>
                        Explore the map
                    </h3>
                    <p class="font-mono text-sm text-zinc-300 leading-relaxed mb-5">
                        I maintain this open-source map of animal agriculture and research facilities. I bring public records from different agencies into one searchable view.
                    </p>
                    <div class="space-y-4 font-mono text-xs text-zinc-400">
                        <div class="flex flex-wrap gap-2 justify-between border-b border-zinc-800 pb-2">
                            <span>Website</span>
                            <a
                                href="https://untileverycage.org/"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="text-[var(--color-schematic-primary)] hover:underline"
                            >untileverycage.org ↗</a>
                        </div>
                        <div class="flex justify-between border-b border-zinc-800 pb-2">
                            <span>Source</span>
                            <a
                                href="https://github.com/eliperez-dev/UntilEveryCage"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="text-[var(--color-schematic-primary)] hover:underline"
                            >GitHub ↗</a>
                        </div>
                    </div>
                    <button
                        type="button"
                        onclick={locateUser}
                        disabled={locating}
                        class="mt-6 w-full py-3 bg-[var(--color-schematic-primary)]/10 border border-[var(--color-schematic-primary)] text-[var(--color-schematic-primary)] font-mono text-xs font-bold hover:bg-[var(--color-schematic-primary)] hover:text-black transition-all uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {locating ? 'Locating…' : 'Find Local Facilities'}
                    </button>
                    <p class="mt-3 font-mono text-xs text-zinc-400 leading-relaxed">
                        This shares your approximate location with untileverycage.org.
                    </p>
                    <p role="status" class="font-mono text-xs text-amber-300 empty:hidden mt-3">{notice}</p>
                </div>
            </div>

            <div class="min-w-0 lg:col-span-9 animate-on-scroll delay-200" use:viewport>
                <div class="relative w-full border border-zinc-700 bg-black/50 overflow-hidden h-[clamp(24rem,70svh,36rem)] lg:h-auto lg:aspect-video">
                    <div class="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
                        {#each ['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'] as corner}
                            <span class="absolute h-4 w-4 border-[var(--color-schematic-primary)] {corner}"></span>
                        {/each}
                    </div>
                    <iframe
                        bind:this={map}
                        src={mapUrl}
                        title="Until Every Cage Is Empty"
                        loading="lazy"
                        referrerpolicy="no-referrer"
                        class="absolute inset-0 w-full h-full border-0"
                    ></iframe>
                </div>
                <div class="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-zinc-400">
                    <span>Map center</span>
                    <span class="text-[var(--color-schematic-primary)]">{center.lat.toFixed(3)}°, {center.lng.toFixed(3)}°</span>
                    <span>Zoom {center.zoom}</span>
                </div>
            </div>
        </div>
    </div>
</section>
