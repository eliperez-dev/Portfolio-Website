export interface Project {
    id: number;
    slug: string;
    title: string;
    category: string;
    subtitle: string;
    description: string;
    technologies: string[];
    features: string[];
    links: {
        live?: string;
        github?: string;
        embed?: string;
    };
    overview: string;
    decisions: {
        title: string;
        detail: string;
    }[];
    outcomes: string[];
    gallery?: {
        path: string;
        images: string[];
    };
}

export const projects: Project[] = [
    {
        id: 2,
        slug: "electron-redstone-cpu",
        title: "Electron Redstone CPU",
        category: "Computer architecture",
        subtitle: "An 8-bit processor built in Minecraft",
        description: "I designed an instruction set, wired the processor in redstone and wrote a Rust assembler and emulator. You can step through a program one clock cycle at a time on this site.",
        technologies: ["Rust", "Assembly", "WebAssembly", "SvelteKit", "Redstone"],
        features: [
            "Four-stage instruction pipeline",
            "Assembler warnings for register dependencies",
            "Browser debugger with registers, RAM and I/O"
        ],
        links: {
            github: "https://github.com/eliperez-dev/Electron"
        },
        overview: "I built Electron from logic gates in Minecraft. I designed the Electron 2 instruction set and wired an 8-bit processor to execute it. The interesting part came when I started writing programs. Even a pair of valid instructions could produce the wrong result if I put them too close together.",
        decisions: [
            {
                title: "Overlap instructions",
                detail: "I split execution into fetch, decode, execute and writeback. That lets several instructions move through the CPU at once. It also means one instruction can read a register before the previous one has written its result."
            },
            {
                title: "Check dependencies in the assembler",
                detail: "I made the assembler warn when an instruction immediately reads a register the preceding instruction writes. The programmer can move independent work into the gap or spend a cycle on a NOOP. That choice stays visible in the source."
            },
            {
                title: "Expose each clock cycle",
                detail: "I compiled the Rust emulator to WebAssembly and exposed the state of all four stages to the debugger. Stepping through a program shows exactly when a value changes and which instructions are still in flight."
            }
        ],
        outcomes: [
            "I can run the same instruction set in Minecraft and in the browser.",
            "The debugger includes a Fibonacci program and a memory test. The intro program uses eight output ports to draw a sequence of pixel images."
        ],
        gallery: {
            path: "cpu-emulator",
            images: ["Video.mp4", "gui-example.png", "image0.jpeg", "image1.jpeg", "image2.png", "image3.png", "image4.jpeg", "image5.jpeg"]
        }
    },
    {
        id: 5,
        slug: "browser-flight-sim",
        title: "Browser Flight Simulator",
        category: "Simulation",
        subtitle: "A multiplayer Cessna 172 in WebAssembly",
        description: "I built a flight simulator in Rust and compiled it to WebAssembly. Each browser runs the flight physics and builds the terrain while a server connects pilots in the same world.",
        technologies: ["Rust", "Bevy", "Avian3D", "WebAssembly", "Tokio", "Axum", "WebSocket"],
        features: [
            "Ground effect, servo lag and engine startup",
            "Seeded terrain with four levels of detail",
            "Multiple flight sessions in one server process"
        ],
        links: {
            github: "https://github.com/eliperez-dev/browser-flight-sim",
            embed: "/flight-sim/index.html"
        },
        overview: "What happens between moving the controls and watching a plane turn? I adapted Khan and Nahon’s 2015 aerodynamic model to a Cessna 172 in Bevy. The browser has to calculate forces on the aircraft, draw the world and keep up with other pilots at the same time.",
        decisions: [
            {
                title: "Calculate forces at each surface",
                detail: "I calculate lift and drag separately for the wings, ailerons, elevator, rudder and flaps. That takes more work per physics step, but I can change how a single surface responds and see how it affects the entire aircraft."
            },
            {
                title: "Keep flight physics in the browser",
                detail: "Each pilot’s browser runs its own aircraft simulation and sends updates over WebSocket. The controls respond locally. The server has to trust each client’s account of its own flight."
            },
            {
                title: "Share a seed for the terrain",
                detail: "The server sends a seed when a pilot joins. Each browser generates the same landscape from that seed, so no heightmaps cross the network. I limit the number of terrain chunks built per frame to spread that work out."
            }
        ],
        outcomes: [
            "Pilots can fly together in a shared world. One Tokio and Axum process manages separate sessions and removes idle worlds.",
            "I can tune flight parameters from the debug panel while the simulation runs and see the effect without recompiling."
        ]
    },
    {
        id: 1,
        slug: "nuclear-telemetry-sprint",
        title: "Nuclear Telemetry Prototype",
        category: "Industrial telemetry",
        subtitle: "Reading industrial controllers with async Rust",
        description: "During a nine-hour engineering sprint at Valar Atomics, I built a Rust client that read telemetry from an Allen-Bradley controller and exposed the readings through a JSON API.",
        technologies: ["Rust", "Tokio", "Axum", "EtherNet/IP", "CIP"],
        features: [
            "Communication with a physical PLC",
            "Custom decoder for controller tags",
            "Side-by-side voltage readings for diagnostics"
        ],
        links: {},
        overview: "At Valar Atomics, I had a day to get measurements from a programmable logic controller (PLC) into a form that other software could use. I could communicate with the controller, but the layout of the tags holding the readings was undocumented.",
        decisions: [
            {
                title: "Decode the tags in Rust",
                detail: "I wrote an EtherNet/IP client and worked out how the controller packed its readings into tags. A custom decoder gave me direct access to the measurements. It also tied the decoder to that particular tag layout."
            },
            {
                title: "Keep the readings separate",
                detail: "I exposed all three voltage readings through an Axum endpoint. A diagnostic client could compare the channels directly and see when one differed from the others."
            }
        ],
        outcomes: [
            "By the end of the sprint, my client was exchanging messages with the physical PLC.",
            "I could inspect the three channels through a JSON request without decoding industrial protocol messages by hand."
        ],
        gallery: {
            path: "valar-sprint",
            images: ["floor.jpg", "plc.jpg", "control_panel.jpg", "code.jpg"]
        }
    },
    {
        id: 3,
        slug: "until-every-cage-is-empty",
        title: "Until Every Cage Is Empty",
        category: "Open source",
        subtitle: "A public map for animal rights research",
        description: "I lead development of an open-source map of facilities that use animals. I work across the product, from cleaning public records in Python to serving them through a Rust API and displaying them in Leaflet.",
        technologies: ["Python", "Rust", "Axum", "Leaflet", "Brotli"],
        features: [
            "Public records standardized across sources",
            "Compressed and cached map data",
            "Interactive facility map for researchers"
        ],
        links: {
            live: "https://untileverycage.org/",
            github: "https://github.com/eliperez-dev/UntilEveryCage"
        },
        overview: "A journalist looking at a region might need records from dozens of different sources. I led the development of Until Every Cage Is Empty to bring those records together on one map. My work spans the data pipeline, the API, the map and coordination with open-source contributors.",
        decisions: [
            {
                title: "Standardize records before serving them",
                detail: "I wrote Python import pipelines to clean and convert records into a common format. Each new source needs its own import logic, but the API and map can handle every facility the same way."
            },
            {
                title: "Compress and cache the map data",
                detail: "I used Brotli compression and caching in the Rust API to reduce the cost of sending the dataset to browsers. That puts the work of refreshing cached data on the server when the underlying records change."
            }
        ],
        outcomes: [
            "Journalists, researchers and advocates can explore facilities from multiple public sources on a single map.",
            "I worked with contributors to secure a seed grant from The Pollination Project. Individual donations also helped fund development."
        ],
        gallery: {
            path: "geospatial",
            images: ["5.png", "6.png", "7.png", "4.png", "2.png", "3.png"]
        }
    }
];
