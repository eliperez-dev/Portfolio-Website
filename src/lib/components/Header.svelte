<header class="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm">
    <div class="container mx-auto px-4 sm:px-6 h-20 flex flex-col md:flex-row items-center justify-center gap-1 md:justify-between relative">
        <a href="/" class="text-xl font-bold font-mono text-white flex items-center gap-2 group z-10">
            <span class="text-[var(--color-schematic-primary)] group-hover:animate-pulse">></span>
            <span>eliperez.dev</span>
        </a>

        <nav aria-label="Main" class="flex items-center justify-between w-full max-w-sm md:max-w-none md:w-auto md:gap-8 font-mono text-[11px] sm:text-sm uppercase tracking-wider lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <a href="/#about" class="nav-link text-zinc-400 hover:text-[var(--color-schematic-primary)] transition-colors">About</a>
            <a href="/#experience" class="nav-link text-zinc-400 hover:text-[var(--color-schematic-primary)] transition-colors">Experience</a>
            <a href="/#projects" class="nav-link text-zinc-400 hover:text-[var(--color-schematic-primary)] transition-colors">Projects</a>
            <a href="/#contact" class="nav-link text-zinc-400 hover:text-[var(--color-schematic-primary)] transition-colors">Contact</a>
        </nav>

    </div>
</header>

<style>
    .nav-link {
        position: relative;
        padding-block: 0.375rem;
    }
    
    .nav-link::after {
        content: '';
        position: absolute;
        width: 100%;
        height: 1px;
        bottom: 2px;
        left: 0;
        background-color: var(--color-schematic-primary);
        transform: scaleX(0);
        transform-origin: bottom right;
        transition: transform 0.3s ease-out;
    }

    .nav-link:hover::after,
    .nav-link:focus-visible::after {
        transform: scaleX(1);
        transform-origin: bottom left;
    }
</style>
