// =======================================
// AXO Studios – Product Catalog (v0.8)
// =======================================
// Single source of truth for the entire site. Every card on the
// homepage (Custom UI Packages, Templates, Scripts, Free Stuff) AND
// every card in the Store are rendered from this same array – a
// product exists exactly once, no duplicates anywhere.
//
// The homepage sections render a filtered subset per category
// (their "featured" view); the Store section renders the full
// catalog with search + filters. Both use the same card component
// and the same product modal (js/store.js).
//
// Prepared for future extensions (v0.9/v1.0):
// - `id` will later be referenced by user accounts / download history
// - `price` is currently display-only text; a numeric `priceValue` +
//   `currency` field will be added once Stripe/PayPal is integrated
//
// Fields:
// id          stable unique identifier (never change, referenced later)
// title       product name
// shortDesc   short text for the card
// description longer text for the product modal
// category    "ui" | "scripts" | "bundles"
// type        "free" | "premium"
// price       display price, e.g. "FREE", "25€", "750 R$"
// rating      0–5 for the star rating (optional, null = not shown)
// icon        emoji placeholder for the preview image (until real images exist)
// features    bullet points shown in the modal
// file        only for type "free": path to the ZIP file
// badge       optional extra tag, e.g. "BEST VALUE"
// comingSoon  true = product isn't purchasable yet, modal shows info only

const PRODUCTS = [
    {
        id: "hud-starter-kit",
        title: "HUD Starter Kit",
        shortDesc: "~12 assets to get started fast.",
        description: "A compact HUD pack with the essential UI building blocks to kick off your Roblox project. Cleanly organized and easy to customize.",
        category: "ui",
        type: "premium",
        price: "25€",
        rating: 4.5,
        icon: "🎛️",
        image: "assets/products/hud-starter-kit.png",
        features: ["~12 UI elements", "Figma source file included", "Easy color customization", "Mobile-optimized"]
    },
    {
        id: "essential-game-pack",
        title: "Essential Game Pack",
        shortDesc: "~25 assets for a complete game UI.",
        description: "Everything a Roblox game needs UI-wise – from menus to shop interfaces. Ideal for solo developers and small teams.",
        category: "ui",
        type: "premium",
        price: "45€",
        rating: 4.7,
        icon: "🎮",
        image: "assets/products/essential-game-pack.png",
        features: ["~25 UI elements", "Figma source file included", "Consistent design system", "Documentation included"]
    },
    {
        id: "advanced-simulator-pack",
        title: "Advanced Simulator Pack",
        shortDesc: "~45 assets, built for simulator games.",
        description: "An extensive UI pack tailored to simulator games: shops, inventory, leaderboards and more.",
        category: "ui",
        type: "premium",
        price: "85€",
        rating: 4.8,
        icon: "⚙️",
        image: "assets/products/advanced-simulator-pack.png",
        features: ["~45 UI elements", "Shop & inventory screens", "Figma source file included", "Priority support"]
    },
    {
        id: "ultimate-overhaul",
        title: "Ultimate Overhaul",
        shortDesc: "75+ assets – the complete UI overhaul.",
        description: "The biggest AXO package: a complete visual overhaul for your game with over 75 matching assets.",
        category: "ui",
        type: "premium",
        price: "145€",
        rating: 5,
        icon: "💎",
        image: "assets/products/ultimate-overhaul.png",
        badge: "BEST VALUE",
        features: ["75+ UI elements", "Full design system", "Figma source file included", "1 revision included"]
    },
    {
        id: "stud-style-hud",
        title: "Stud Style HUD",
        shortDesc: "Classic Roblox stud-style design.",
        description: "A HUD in the classic stud style, perfect for nostalgic or minimalist Roblox experiences.",
        category: "bundles",
        type: "premium",
        price: "750 R$",
        rating: 4.3,
        icon: "🟨",
        features: ["Ready-to-use HUD template", "Easy to import into your game", "Roblox-native design"]
    },
    {
        id: "mega-shop-kit",
        title: "Mega Shop Kit",
        shortDesc: "Extensive shop interface bundle.",
        description: "A complete shop system interface with categories, item cards and purchase confirmation – ready to plug in.",
        category: "bundles",
        type: "premium",
        price: "1500 R$",
        rating: 4.6,
        icon: "🛍️",
        features: ["Categories & filters", "Item card layout", "Purchase confirmation popup"]
    },
    {
        id: "clean-minimalist",
        title: "Clean Minimalist",
        shortDesc: "Reduced, modern UI bundle.",
        description: "For developers who like it reduced: a clean, minimalist UI set without visual clutter.",
        category: "bundles",
        type: "premium",
        price: "2000 R$",
        rating: 4.4,
        icon: "◻️",
        features: ["Minimalist design", "High contrast, great readability", "Easy to extend"]
    },
    {
        id: "scifi-cyberpunk",
        title: "Sci-Fi Cyberpunk",
        shortDesc: "Futuristic bundle in a cyberpunk look.",
        description: "Neon, glow effects and sharp edges – a UI bundle for sci-fi and cyberpunk experiences.",
        category: "bundles",
        type: "premium",
        price: "3000 R$",
        rating: 4.9,
        icon: "🌆",
        features: ["Neon/glow accents", "Futuristic layout", "Matching icon sets"]
    },
    {
        id: "stud-style-shop-pack",
        title: "Stud-Style Shop Pack",
        shortDesc: "Classic Roblox layout for your store.",
        description: "A clean, classic Roblox stud-style shop interface bundle. Perfect for simulator games!",
        category: "ui",
        type: "free",
        price: "FREE",
        rating: null,
        icon: "🎁",
        features: ["RBXM file", "Assets included", "Documentation included"],
        file: "downloads/stud_style_shop_pack.zip"
    },
    {
        id: "leaderboard-system",
        title: "Free Leaderboard System",
        shortDesc: "Optimized core script for player stats.",
        description: "An optimized, lag-free leaderboard script to display player stats seamlessly.",
        category: "scripts",
        type: "free",
        price: "FREE",
        rating: null,
        icon: "📊",
        features: ["Lua script", "Loader included", "Ready to use instantly"],
        file: "downloads/leaderboard_system.zip"
    },
    {
        id: "inventory-system",
        title: "Inventory System",
        shortDesc: "Modern inventory with filtering & categories.",
        description: "Modern inventory system with filtering, categories and drag & drop support.",
        category: "scripts",
        type: "premium",
        price: "Coming Soon",
        rating: null,
        icon: "🎒",
        features: ["Filtering & categories", "Drag & drop support", "Easy integration"],
        comingSoon: true
    },
    {
        id: "quest-system",
        title: "Quest System",
        shortDesc: "Flexible quests with rewards & tracking.",
        description: "Flexible quest system with objectives, rewards and progress tracking.",
        category: "scripts",
        type: "premium",
        price: "Coming Soon",
        rating: null,
        icon: "🗺️",
        features: ["Objectives & rewards", "Progress tracking", "Easy integration"],
        comingSoon: true
    },
    {
        id: "combat-system",
        title: "Combat System",
        shortDesc: "Modular combat for PvP and PvE.",
        description: "Modular combat framework, ready for PvP and PvE experiences.",
        category: "scripts",
        type: "premium",
        price: "Coming Soon",
        rating: null,
        icon: "⚔️",
        features: ["PvP & PvE ready", "Modular design", "Easy integration"],
        comingSoon: true
    },
    {
        id: "pet-system",
        title: "Pet System",
        shortDesc: "Equip, level, and manage pets.",
        description: "Equip, level and manage pets with an optimized backend.",
        category: "scripts",
        type: "premium",
        price: "Coming Soon",
        rating: null,
        icon: "🐾",
        features: ["Equip & leveling", "Optimized backend", "Easy integration"],
        comingSoon: true
    },
    {
        id: "dialogue-system",
        title: "Dialogue System",
        shortDesc: "Interactive NPC conversations.",
        description: "Create interactive NPC conversations with branching options.",
        category: "scripts",
        type: "premium",
        price: "Coming Soon",
        rating: null,
        icon: "💬",
        features: ["Branching dialogue", "NPC-ready", "Easy integration"],
        comingSoon: true
    },
    {
        id: "data-saving",
        title: "Data Saving",
        shortDesc: "Reliable DataStore with autosave.",
        description: "Reliable DataStore solution with autosave and backup support.",
        category: "scripts",
        type: "premium",
        price: "Coming Soon",
        rating: null,
        icon: "💾",
        features: ["Autosave", "Backup support", "Easy integration"],
        comingSoon: true
    }
];
