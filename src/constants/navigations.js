// =========================
// NavbarActions
// =========================

import cartIcon from "@/assets/icons/cart_icon.svg";
import profileIcon from "@/assets/icons/profile_icon.svg";
import wishIcon from "@/assets/icons/heart_icon.svg";

export const navbarActions = [
    {
        id: "wishlist",
        src: wishIcon,
    },
    {
        id: "cart",
        src: cartIcon,
    },
    {
        id: "profile",
        src: profileIcon,
    },
];


// =========================
// NavigationCategories
// =========================

export const navigationCategoriesData = [
    // =========================
    // Furniture
    // =========================
    {
        id: "seating",
        label: "Seating",
        subCategories: [
            { id: "chairs", label: "Chairs", options: [] },
            { id: "sofas", label: "Sofas", options: [] },
            { id: "recliners", label: "Recliners", options: [] },
            { id: "benches", label: "Benches", options: [] },
            { id: "ottomans", label: "Ottomans", options: [] },
            { id: "bean-bags", label: "Bean Bags", options: [] },
            { id: "stools", label: "Stools", options: [] }
        ]
    },
    {
        id: "tables",
        label: "Tables",
        subCategories: [
            { id: "desks", label: "Desks", options: [] },
            { id: "dining-tables", label: "Dining Tables", options: [] },
            { id: "side-tables", label: "Side Tables", options: [] },
            { id: "console-tables", label: "Console Tables", options: [] },
            { id: "center-tables", label: "Center Tables", options: [] },
            { id: "nesting-tables", label: "Nesting Tables", options: [] }
        ]
    },
    {
        id: "bedroom",
        label: "Bedroom",
        subCategories: [
            { id: "beds", label: "Beds", options: [] },
            { id: "wardrobes", label: "Wardrobes", options: [] },
            { id: "dressers", label: "Dressers", options: [] },
            { id: "nightstands", label: "Nightstands", options: [] }
        ]
    },
    {
        id: "storage-organization",
        label: "Storage & Organization",
        subCategories: [
            { id: "cabinets", label: "Cabinets", options: [] },
            { id: "shelves", label: "Shelves", options: [] },
            { id: "tv-units", label: "TV Units", options: [] },
            { id: "bookcases", label: "Bookcases", options: [] },
            { id: "shoe-racks", label: "Shoe Racks", options: [] }
        ]
    },

    // =========================
    // Furnishings & Home Decor
    // =========================
    {
        id: "window-furnishings",
        label: "Window Furnishings",
        subCategories: [
            { id: "curtains", label: "Curtains", options: [] },
            { id: "blinds", label: "Blinds", options: [] },
            { id: "curtain-rods", label: "Curtain Rods", options: [] },
            { id: "tiebacks", label: "Tiebacks", options: [] }
        ]
    },
    {
        id: "bedding",
        label: "Bedding",
        subCategories: [
            { id: "bedsheets", label: "Bedsheets", options: [] },
            { id: "comforters", label: "Comforters", options: [] },
            { id: "blankets", label: "Blankets", options: [] },
            { id: "pillows", label: "Pillows", options: [] },
            { id: "mattress-protectors", label: "Mattress Protectors", options: [] }
        ]
    },
    {
        id: "rugs-mats",
        label: "Rugs & Mats",
        subCategories: [
            { id: "rugs", label: "Rugs", options: [] },
            { id: "carpets", label: "Carpets", options: [] },
            { id: "doormats", label: "Doormats", options: [] },
            { id: "floor-mats", label: "Floor Mats", options: [] }
        ]
    },
    {
        id: "decor",
        label: "Decor",
        subCategories: [
            { id: "lighting", label: "Lighting", options: [] },
            { id: "mirrors", label: "Mirrors", options: [] },
            { id: "wall-decor", label: "Wall Decor", options: [] },
            { id: "clocks", label: "Clocks", options: [] },
            { id: "vases-plants", label: "Vases & Plants", options: [] },
            { id: "photo-frames", label: "Photo Frames", options: [] },
            { id: "deco-objects", label: "Deco Objects", options: [] }
        ]
    },
    {
        id: "home-worship",
        label: "Home Worship",
        subCategories: [
            { id: "mandirs", label: "Mandirs", options: [] },
            { id: "idols-figurines", label: "Idols & Figurines", options: [] },
            { id: "pooja-essentials", label: "Pooja Essentials", options: [] },
            { id: "diyas-lamps", label: "Diyas & Lamps", options: [] },
            { id: "incense-holders", label: "Incense Holders", options: [] }
        ]
    }
];


// =========================
// NavigationAreas
// =========================

export const navigationAreasData = [
    { id: "living-room", label: "Living Room" },
    { id: "bedroom", label: "Bedroom" },
    { id: "dining-room", label: "Dining Room" },
    { id: "home-office", label: "Home Office" },
    { id: "entryway", label: "Entryway" },
    { id: "outdoor", label: "Outdoor" },
    { id: "kitchen", label: "Kitchen" },
    { id: "kids-room", label: "Kids Room" },
    { id: "bathroom", label: "Bathroom" },
    { id: "laundry", label: "Laundry" },
];


// =========================
// NavigationDiscover
// =========================

export const navigationDiscoverData = [
    {
        id: "trending",
        value: "Trending",
    },
    {
        id: "hot-deals",
        value: "Hot deals",
    },
    {
        id: "new-releases",
        value: "New releases",
    },
];

export const navigationHelpSettingsData = [
    {
        id: "your-account",
        value: "Your Account",
    },
    {
        id: "customer-service",
        value: "Customer Service",
    },
    {
        id: "sign-in",
        value: "Sign in",
    },
];

// DiscoverFeatured
export const featuredCarouselSlides = [
    { src: "https://placehold.co/600x400", alt: "slide 1" },
    { src: "https://placehold.co/600x400", alt: "slide 2" },
    { src: "https://placehold.co/600x400", alt: "slide 3" },
    { src: "https://placehold.co/600x400", alt: "slide 4" },
];

export const featuredEcGrid = [
    { src: "https://placehold.co/600x400", alt: "slide 1" },
    { src: "https://placehold.co/600x400", alt: "slide 2" },
    { src: "https://placehold.co/600x400", alt: "slide 3" },
    { src: "https://placehold.co/600x400", alt: "slide 4" },
];

export const featuredEcHorScb = [
    { src: "https://placehold.co/280x380", alt: "slide 1" },
    { src: "https://placehold.co/280x380", alt: "slide 2" },
    { src: "https://placehold.co/280x380", alt: "slide 3" },
    { src: "https://placehold.co/280x380", alt: "slide 4" },
    { src: "https://placehold.co/280x380", alt: "slide 5" },
    { src: "https://placehold.co/280x380", alt: "slide 6" },
    { src: "https://placehold.co/280x380", alt: "slide 7" },
    { src: "https://placehold.co/280x380", alt: "slide 8" },
];

// =========================
// Footer
// =========================

export const footerData = [
    {
        id: "careers",
        label: "Careers",
        links: [
            { id: "our-culture", label: "Our Culture" },
            { id: "benefits-perks", label: "Benefits & Perks" },
            { id: "internship", label: "Internship" },
            { id: "openings", label: "Openings" },
        ],
    },
    {
        id: "business",
        label: "Business",
        links: [
            { id: "sell-on-wannatie", label: "Sell on Wannatie" },
            { id: "delivery-partner", label: "Delivery Partner" },
            { id: "affiliate-program", label: "Affiliate Program" },
            { id: "professional-program", label: "Professional Program" },
        ],
    },
    {
        id: "social",
        label: "Social",
        links: [
            { id: "instagram", label: "Instagram" },
            { id: "facebook", label: "Facebook" },
            { id: "linkedin", label: "Linkedin" },
            { id: "youtube", label: "Youtube" },
        ],
    },
    {
        id: "support",
        label: "Support",
        links: [
            { id: "my-account", label: "My Account" },
            { id: "faqs", label: "FAQs" },
            { id: "shipping-returns", label: "Shipping & Returns" },
            { id: "bulk-orders", label: "Bulk Orders" },
        ],
    },
];