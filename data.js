// ─── EDITABLE COMPANY DATA ───────────────────────────────────────────────────
// Edit this file to update contact info, series, and placeholders site-wide.

const COMPANY = {
  name: "Sunny Aluminium",
  tagline: "Slim Frames. Wide Views.",
  subTagline: "Aluminium doors, windows and railings, crafted in Morbi.",
  whatsapp: "919978059639",
  whatsappDisplay: "+91 99780 59639",
  phone: "+91 99780 59639",
  address: "Behind Umiy Market, Shri Ram Steel Street, Panchasar Road, Morbi, Gujarat, India",
  mapEmbed: "https://maps.google.com/maps?q=Behind+Umiy+Market+Shri+Ram+Steel+Street+Panchasar+Road+Morbi+Gujarat+India&output=embed",
  mapLink: "https://maps.google.com/?q=Behind+Umiy+Market+Shri+Ram+Steel+Street+Panchasar+Road+Morbi+Gujarat+India",
  logo: "company logo.png",
};

const SERIES = [
  {
    id: "ultra-slim",
    name: "Ultra Slim",
    label: "ULTRA SLIM",
    category: "Windows",
    color: "#1a1a2e",
    accent: "#c9a84c",
    desc: "Minimal sightlines, maximum light. Our thinnest aluminium frame system.",
    finishes: ["Black", "Grey", "Silver", "Wood"],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
  {
    id: "sliding-folding",
    name: "Sliding Folding",
    label: "SLIDING FOLDING",
    category: "Sliding Doors",
    color: "#16213e",
    accent: "#b8860b",
    desc: "Fold away entire walls. Seamless indoor-outdoor living.",
    finishes: ["Black", "Grey", "Silver"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    id: "26mm",
    name: "26mm Sliding",
    label: "26MM SLIDING",
    category: "Sliding Doors",
    color: "#0f3460",
    accent: "#c9a84c",
    desc: "Slim 26mm profile. Smooth glide, strong seal.",
    finishes: ["Black", "Grey", "Silver", "Wood"],
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80",
  },
  {
    id: "32mm",
    name: "32mm Sliding",
    label: "32MM SLIDING",
    category: "Sliding Doors",
    color: "#1b1b2f",
    accent: "#a0a0a0",
    desc: "Robust 32mm profile for wider spans and heavier glass.",
    finishes: ["Black", "Grey", "Silver"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
  },
  {
    id: "35mm",
    name: "35mm Sliding",
    label: "35MM SLIDING",
    category: "Windows",
    color: "#2c2c54",
    accent: "#c9a84c",
    desc: "Our widest sliding profile. Ideal for large commercial openings.",
    finishes: ["Black", "Grey", "Silver", "Wood"],
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80",
  },
  {
    id: "office-partition",
    name: "Office Partition",
    label: "OFFICE PARTITION",
    category: "Office Partition",
    color: "#1a1a1a",
    accent: "#c9a84c",
    desc: "Glass and aluminium partitions for modern workspaces.",
    finishes: ["Black", "Grey", "Silver"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  },
  {
    id: "railing",
    name: "Railing System",
    label: "RAILING SYSTEM",
    category: "Railing",
    color: "#2d2d2d",
    accent: "#c9a84c",
    desc: "Sleek aluminium and glass railings for staircases, balconies and terraces.",
    finishes: ["Black", "Grey", "Silver"],
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&q=80",
  },
];

const SPACES = [
  { name: "Living Room", scene: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80", components: ["Ultra Slim Sliding Window", "Tempered Clear Glass", "Brushed Silver Handle", "Multi-point Lock"] },
  { name: "Balcony Slider", scene: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80", components: ["Sliding Folding Door", "Tinted Glass", "Flush Handle", "Floor Guide"] },
  { name: "Office", scene: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80", components: ["Office Partition", "Frosted Glass", "Aluminium Frame", "Swing Door"] },
  { name: "Bedroom", scene: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80", components: ["26mm Sliding Window", "Clear Glass", "Slim Handle", "Security Lock"] },
  { name: "Shopfront", scene: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=80", components: ["35mm Sliding Door", "Toughened Glass", "Pull Handle", "Floor Spring"] },
  { name: "Staircase", scene: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=900&q=80", components: ["Glass Railing", "Aluminium Post", "Handrail", "Base Clamp"] },
  { name: "Terrace", scene: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80", components: ["32mm Sliding Door", "UV Glass", "Flush Handle", "Weather Seal"] },
  { name: "Boardroom", scene: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&q=80", components: ["Office Partition", "Acoustic Glass", "Aluminium Frame", "Pivot Door"] },
];

const TICKER = ["ULTRA SLIM", "SLIDING FOLDING", "26MM SLIDING", "32MM SLIDING", "35MM SLIDING", "OFFICE PARTITION", "RAILING SYSTEM"];

const SIGNATURE = [
  { name: "Glass Balcony Railing", material: "Aluminium + Tempered Glass", finish: "Matte Black", image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&q=80", popular: true },
  { name: "Full-Height Partition", material: "Aluminium Frame + Frosted Glass", finish: "Brushed Silver", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80", popular: false },
  { name: "Frameless Glass Door", material: "Toughened Glass + Aluminium", finish: "Anodised Grey", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", popular: true },
  { name: "Staircase Railing", material: "Aluminium Post + Glass Panel", finish: "Powder Coated Black", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", popular: false },
  { name: "Terrace Partition", material: "Aluminium + Tinted Glass", finish: "Wood Grain", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80", popular: false },
];
