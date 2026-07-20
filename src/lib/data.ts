export interface Project {
    id: number;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    technologies: string[];
    features: string[];
    links: {
        live?: string;
        github?: string;
        embed?: string;
    };
    // Case Study specific fields
    overview?: string;
    challenges?: string[];
    architecture?: string; // Markdown or description
    outcomes?: string[];
    gallery?: {
        path: string;
        images: string[];
    };
}

export const projects: Project[] = [
    {
        id: 1,
        slug: "nuclear-telemetry-sprint",
        title: "Nuclear Safety Telemetry System",
        subtitle: "High-frequency Async Rust interface for Industrial PLCs",
        description: "A mission-critical telemetry interface built during a 9-hour engineering sprint for Valar Atomics. The system interfaces with triple-redundant safety PLCs to stream real-time data from neutron flux detectors and seismometers.",
        technologies: ["Rust", "Tokio (Async)", "Axum", "EtherNet/IP (CIP)", "Allen Bradley PLCs"],
        features: [
            "Engineered a custom EtherNet/IP client in Async Rust",
            "Achieved sub-10ms latency communication with Safety PLCs",
            "Reverse-engineered proprietary tag structures by implementing a custom Rust decoder"
        ],
        links: {
            
        },
        overview: "During an intensive on-site engineering sprint at Valar Atomics, I was tasked with building a fault-tolerant bridge between modern software infrastructure and industrial hardware. In under 9 hours, I reverse-engineered the undocumented tag structure of an Allen Bradley Safety PLC and wrote a resilient Async Rust driver to extract critical telemetry data.",
        challenges: [
            "Interfacing modern Async Rust (Tokio) with the synchronous, legacy EtherNet/IP industrial protocol",
            "Parsing proprietary EtherNet/IP data streams without standard vendor drivers",
            "Delivering a working, crash-resistant prototype within a strict single-day deadline"
        ],
        outcomes: [
            "Successfully established two-way communication with the Safety PLC hardware",
            "Demonstrated the viability of using Rust for safety-critical nuclear instrumentation",
            "Built a diagnostic JSON API to visualize 'Alpha', 'Beta', and 'Gamma' redundant voltage readings in real-time"
        ],
        gallery: {
            path: "valar-sprint",
            images: ["floor.jpg", "plc.jpg", "control_panel.jpg",  "code.jpg"]
        }
    },
    {
        id: 2,
        slug: "electron-redstone-cpu",
        title: "Electron Redstone CPU",
        subtitle: "4-Stage Pipelined 8-bit RISC CPU",
        description: "A custom 8-bit ISA with a raw pipeline architecture, hand-wired using Redstone digital logic gates. Includes a custom Rust toolchain for static analysis and emulation.",
        technologies: ["Rust", "Custom Assembly", "WebAssembly", "SvelteKit", "Redstone Logic"],
        features: [
            "Custom 8-bit ISA ('Electron 2') with raw pipeline architecture",
            "Rust toolchain (Assembler/Emulator) performing static analysis for data hazards",
            "In-browser visual debugger via WebAssembly and SvelteKit"
        ],
        links: {
            github: "https://github.com/eliperez-dev/Electron"
        },
        overview: "Designed 'Electron 2', a custom 8-bit ISA with a raw pipeline architecture, and hand-wired the implementation using Redstone digital logic gates in a simulation environment. The project includes a comprehensive toolchain engineered in Rust.",
        challenges: [
            "Engineering a Rust toolchain that performs static analysis to detect data hazards inherent to the hardware design",
            "Resolving interlocking constraints within a raw pipeline architecture",
            "Porting the emulator to WebAssembly (WASM) to provide a performant in-browser visual debugger"
        ],
        outcomes: [
            "Successfully modeled a functional CPU that runs complex algorithms within a logic-gate environment",
            "Delivered a comprehensive Rust-based ecosystem for emulation and assembly development",
            "Demonstrated deep systems engineering capabilities by bridging high-level software with low-level hardware design"
        ],
        gallery: {
            path: "cpu-emulator",
            images: ["Video.mp4", "gui-example.png", "image0.jpeg", "image1.jpeg", "image2.png", "image3.png", "image4.jpeg", "image5.jpeg"]
        }
    },
    {
        id: 3,
        slug: "until-every-cage-is-empty",
        title: "Until Every Cage is Empty",
        subtitle: "Full-stack geospatial platform for animal rights",
        description: "An open-source geospatial platform that aggregates data from dozens of public sources. It serves over 56,000 documented facilities to 3,000+ monthly users, including journalists and researchers.",
        technologies: ["Rust", "Axum", "Python", "Shuttle", "Leaflet.js", "ETL Pipelines"],
        features: [
            "Serves 56,000+ documented facilities to 3,000+ monthly users",
            "High-performance Rust API utilizing Brotli compression and aggressive caching",
            "Delivers massive geospatial datasets in a highly optimized 2.7MB payload"
        ],
        links: {
            live: "https://www.untileverycage.org/",
            github: "https://github.com/eliperez-dev/UntilEveryCage"
        },
        overview: "Architected and led the development of a full-stack, open-source geospatial platform. The project engineered a high-performance RESTful API in Rust (Axum) to serve over 56,000 documented facilities to journalists, activists, and researchers, deployed on Shuttle.",
        challenges: [
            "Developing robust Python ETL pipelines to aggregate, clean, and standardize data from dozens of disparate public sources",
            "Engineering a high-performance API in Rust to handle thousands of concurrent requests",
            "Managing open-source development and collaborating with a global team to secure a seed grant from the Pollination Project"
        ],
        outcomes: [
            "Drove project adoption through social media outreach, achieving over 100k views",
            "Gained recognition from key organizations in the non-profit sector and mentioned in animal rights newsletters",
            "Secured crowd-funded donations and a seed grant to sustain development"
        ],
        gallery: {
            path: "geospatial",
            images: ["5.png", "6.png", "7.png", "4.png", "2.png", "3.png"]
        }
    },
    {
        id: 5,
        slug: "browser-flight-sim",
        title: "Browser Flight Simulator",
        subtitle: "Physics-accurate Cessna 172 with live multiplayer, running in WebAssembly",
        description: "A research-grade aerodynamic flight simulator built in Rust with Bevy and Avian3D, compiled to WebAssembly. Features a per-surface Cessna 172 flight model, an infinite procedurally generated world, and a client-authoritative multiplayer backend running on Tokio and Axum.",
        technologies: ["Rust", "Bevy 0.18 (ECS)", "Avian3D", "WebAssembly", "Tokio", "Axum", "bincode", "Trunk", "bevy_egui"],
        features: [
            "Khan & Nahon 2015 aerodynamic model: ailerons, elevator, rudder, flaps, and body lift surfaces each computed independently",
            "Live multiplayer over WebSocket with client-authoritative physics and a 150ms interpolation buffer to smooth remote aircraft through network jitter",
            "One Tokio/Axum server process hosts multiple in-memory worlds at once, each addressed by a server ID, with idle worlds auto-reaped after 5 minutes",
            "Infinite procedural terrain from layered Perlin noise, a temperature/humidity biome climate map, and 4-level LOD streaming",
            "Deterministic world generation from a single seed means the server never transmits heightmap data, just the seed on join",
            "Dual-camera pipeline rendering to a 640x360 texture upscaled with integer pixel scaling for a retro aesthetic"
        ],
        links: {
            github: "https://github.com/eliperez-dev/browser-flight-sim",
            embed: "/flight-sim/index.html"
        },
        overview: "A full aerodynamic simulation of a Cessna 172, ported from an academic flight model (Khan & Nahon 2015) and running entirely in the browser via WebAssembly, with live multiplayer. Built on Bevy's ECS architecture, the simulator models each control surface independently, generates an infinite procedural world with biome-aware terrain and streamed LOD chunks, and syncs players in real time through a Rust server built on Tokio and Axum.",
        challenges: [
            "Implementing a per-surface aerodynamic model with ground effect, servo lag, and a full engine state machine in a real-time ECS architecture",
            "Designing a client-authoritative netcode model over WebSocket, since browsers can't open raw TCP/UDP sockets from WASM, and smoothing remote players through jitter with a delayed interpolation buffer instead of assuming fixed-interval delivery",
            "Streaming infinite procedural terrain on the WASM main thread without stalls: rate-limited chunk generation and async mesh baking on AsyncComputeTaskPool",
            "Multiplexing multiple concurrent game worlds in a single server process, with a lightweight directory service for server discovery and hosting"
        ],
        outcomes: [
            "Shipped a client-authoritative multiplayer system with sub-200ms perceived latency for remote aircraft on a public deployment",
            "Built a Rust server (Tokio + Axum + WebSocket) that multiplexes many concurrent worlds in one process, keyed by server ID, with automatic idle-world cleanup",
            "Kept the server nearly stateless by making world generation fully deterministic from a seed, eliminating heightmap network traffic entirely",
            "Achieved stable fixed-timestep physics with smooth visual interpolation in a WASM environment"
        ]
    },
];