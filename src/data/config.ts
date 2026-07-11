import { BusinessInfo, Equipment, PortfolioItem, PricingPackage, ClientGallery } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Elijah In Motion",
  owner: "Elijah Hicks",
  location: "Tazewell, Virginia",
  email: "elijahinmotion276@gmail.com",
  phone: "(276) 385-4456",
  socials: {
    instagram: "@elijah.inmotion276",
    tiktok: "@elijah.inmotion276"
  }
};

export const EQUIPMENT: Equipment = {
  camera: "Canon EOS R50",
  lenses: [
    "Canon RF-S 18-45mm IS STM (Versatile Everyday)",
    "Canon RF-S 55-210mm IS STM (Sports & Distant)",
    "Canon EF 70-200mm f/4L (Reach & Telephoto)"
  ],
  software: [
    "Adobe Lightroom (Professional Editing & Management)"
  ],
  workstations: [
    "iPad Air (5th Generation) - Mobile Management",
    "Custom PC: i5-12600K • RTX 4060 Ti • 16GB RAM • NVMe SSD"
  ],
  narrative: "I use carefully selected equipment to ensure every client receives high-quality, professionally edited images. My primary camera is the Canon EOS R50, paired with the Canon RF-S 18-45mm lens for versatile everyday shooting and the Canon RF-S 55-210mm lens for sports and distant subjects. I also have access to a Canon EF 70-200mm f/4L lens, giving me additional reach and professional-quality telephoto performance when needed. For editing and managing my photography, I use an iPad Air (5th Generation) and a fully custom-built desktop PC powered by an Intel Core i5-12600K, NVIDIA GeForce RTX 4060 Ti, 16GB DDR4 3600MHz RAM, and fast NVMe SSD storage, allowing me to efficiently edit, organize, and deliver high-quality images using Adobe Lightroom. Every piece of equipment in my workflow helps me capture memorable moments and deliver the best possible experience for my clients."
};

// Pricing Packages for Sports and Portraits
export const PRICING_PACKAGES: PricingPackage[] = [
  // Sports Packages
  {
    id: "sports-starter",
    category: "Sports",
    name: "Starter Package",
    price: "$15",
    inclusions: [
      "7–10 professionally edited images",
      "Full digital delivery in high resolution",
      "Adobe Lightroom color correction",
      "Licensed for personal use & sharing"
    ]
  },
  {
    id: "sports-pro",
    category: "Sports",
    name: "Pro Package",
    price: "$25",
    inclusions: [
      "15–20 professionally edited images",
      "Full digital delivery in high resolution",
      "Adobe Lightroom advanced grading",
      "Faster delivery turnaround",
      "Licensed for personal & athletic recruitment use"
    ],
    isPopular: true
  },
  // Portrait Packages
  {
    id: "portrait-basic",
    category: "Portraits",
    name: "Basic Session",
    price: "$20",
    duration: "15–20 minutes",
    locationsCount: "One location",
    outfitLimit: "One outfit",
    inclusions: [
      "7–10 professionally edited photos",
      "15–20 minutes session length",
      "1 location in Tazewell area",
      "1 signature outfit",
      "Digital delivery within 1 week"
    ]
  },
  {
    id: "portrait-standard",
    category: "Portraits",
    name: "Standard Session",
    price: "$35",
    duration: "30–40 minutes",
    locationsCount: "One or two locations",
    outfitLimit: "Multiple outfits",
    inclusions: [
      "15–20 professionally edited photos",
      "30–40 minutes session length",
      "1 or 2 beautiful locations",
      "Multiple outfit changes allowed",
      "Priority digital delivery (3-5 days)"
    ],
    isPopular: true
  },
  // Inquire for pricing
  {
    id: "wedding-custom",
    category: "Weddings",
    name: "Wedding Sessions",
    price: "Contact for Pricing",
    inclusions: [
      "Full ceremony & reception coverage",
      "Detailed bridal party & groom portraits",
      "Meticulous post-processing in Adobe Lightroom",
      "Digital delivery with full print rights",
      "Custom timeline consultation"
    ]
  }
];

// Price Extras
export const PRICING_EXTRAS = [
  {
    name: "Remove Watermark",
    price: "+$15",
    description: "Receive all delivered images in full resolution without the signature watermarks."
  },
  {
    name: "Black & White Edits",
    price: "+$5",
    description: "Receive duplicate monochromatic black & white Lightroom conversions of every delivered image."
  }
];

// Image Placeholder Configuration - using local dynamic rendering instead of fragile external image URLs
export const HERO_BG_IMAGE = "placeholder:Home Hero Background [2560x1440]";

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // --- REAL SPORTS ACTION SECTION (35 CURATED HIGH-QUALITY PHOTOS) ---
  {
    id: "sports-1",
    url: "https://lh3.googleusercontent.com/d/1_LA_mw7Y4Gh4Y2SQvoSkCEnR1zduzbdg",
    category: "sports",
    title: "Defensive Strategy",
    description: "Varsity coach and teammates drawing up key defensive coverage during a critical timeout.",
    aspectRatio: "3:4",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/5.6 • ISO 3200"
  },
  {
    id: "sports-2",
    url: "https://lh3.googleusercontent.com/d/1vkAMvHxIvrD_bF8Mi5ZetijzpnkDR5ti",
    category: "sports",
    title: "Dynamic Breakaway",
    description: "Midfielder bursting through the defensive line with superb speed and ball control.",
    aspectRatio: "4:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1250s • f/6.3 • ISO 1600"
  },
  {
    id: "sports-3",
    url: "https://lh3.googleusercontent.com/d/1S_E4ih_XnPSyPj7ReK3OWG0cLlc1AJOR",
    category: "sports",
    title: "Mid-Field Duel",
    description: "High-intensity physical battle for possession in the central third of the field.",
    aspectRatio: "1:1",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1600s • f/5.0 • ISO 800"
  },
  {
    id: "sports-4",
    url: "https://lh3.googleusercontent.com/d/1lU65AFy1Euk92Ad03Ks4T-hC39g3zqq9",
    category: "sports",
    title: "Pre-Snap Tension",
    description: "Linemen set in ready stance right before the play execution under evening lights.",
    aspectRatio: "16:9",
    location: "Tazewell High Football Field",
    cameraSettings: "1/2000s • f/4.5 • ISO 1600"
  },
  {
    id: "sports-5",
    url: "https://lh3.googleusercontent.com/d/1PV0nyrS3vQGXo7vWLzzvPPEvr8x4rwtR",
    category: "sports",
    title: "Touchdown Pass",
    description: "Perfect aerial release tracking the ball receiver into the endzone corner.",
    aspectRatio: "3:2",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/4.0 • ISO 3200"
  },
  {
    id: "sports-6",
    url: "https://lh3.googleusercontent.com/d/10zeZeoMkN2anW2m-nIYzchvbHohjo_Wt",
    category: "sports",
    title: "Varsity Sprint",
    description: "High-speed offensive breakaway down the sideline with excellent pacing.",
    aspectRatio: "2:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/5.6 • ISO 3200"
  },
  {
    id: "sports-7",
    url: "https://lh3.googleusercontent.com/d/1tX9Klivnjp4lx9_Fb-DTwPLOHv-gwk96",
    category: "sports",
    title: "Yardage Push",
    description: "Fullback driving hard up the middle to secure a crucial first-down marker.",
    aspectRatio: "4:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1250s • f/6.3 • ISO 1600"
  },
  {
    id: "sports-8",
    url: "https://lh3.googleusercontent.com/d/1c-iwe1_BjTMDj10ouI5cDjYc_lxBNIvW",
    category: "sports",
    title: "Defensive Tackle",
    description: "Superb dynamic stop showcasing clean timing and defensive alignment.",
    aspectRatio: "3:4",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1600s • f/5.0 • ISO 800"
  },
  {
    id: "sports-9",
    url: "https://lh3.googleusercontent.com/d/1eaU8lsqU2srVp7OKuLc3u4shQ9xdsezq",
    category: "sports",
    title: "Endzone Defense",
    description: "Tight secondary coverage contesting a high-lofted pass in the corner.",
    aspectRatio: "1:1",
    location: "Tazewell High Football Field",
    cameraSettings: "1/2000s • f/4.5 • ISO 1600"
  },
  {
    id: "sports-10",
    url: "https://lh3.googleusercontent.com/d/1wEgQ83yJhq4yyrZTGbgaIvI167JMFzT2",
    category: "sports",
    title: "Gridiron Gathering",
    description: "Team huddle before marching back onto the grass with full energy.",
    aspectRatio: "3:2",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/4.0 • ISO 3200"
  },
  {
    id: "sports-11",
    url: "https://lh3.googleusercontent.com/d/1H-Lw3FgReZtmcKbWjX01UaLd621UaL01",
    category: "sports",
    title: "First Down Celebration",
    description: "Celebrating a crucial fourth-down conversion that keeps the drive alive.",
    aspectRatio: "16:9",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/5.6 • ISO 3200"
  },
  {
    id: "sports-12",
    url: "https://lh3.googleusercontent.com/d/1dQVz-TWm4sNoMkCUlzk8fNI-UP5olevD",
    category: "sports",
    title: "Sideline Strategy",
    description: "Coaches and players examining play formations during a fast transition.",
    aspectRatio: "2:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1250s • f/6.3 • ISO 1600"
  },
  {
    id: "sports-13",
    url: "https://lh3.googleusercontent.com/d/1XSEG1VSlX1gqiV55FfSOESQZtsmrAX1g",
    category: "sports",
    title: "Aerial Reception",
    description: "Spectacular extension on a sideline catch, keeping toes inside bounds.",
    aspectRatio: "3:4",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1600s • f/5.0 • ISO 800"
  },
  {
    id: "sports-14",
    url: "https://lh3.googleusercontent.com/d/1Nirw1F8CvnYgFRse770RQL1QrQMGui1Z",
    category: "sports",
    title: "Offensive Drive",
    description: "Excellent ball handling and protection while cutting past the primary linebacker.",
    aspectRatio: "4:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/2000s • f/4.5 • ISO 1600"
  },
  {
    id: "sports-15",
    url: "https://lh3.googleusercontent.com/d/1K2-Rdkpi5cjsZGN7BbuFQOoRyiSxipxr",
    category: "sports",
    title: "The Hand-Off",
    description: "Flawless quarterback-to-running-back exchange on a classic option play.",
    aspectRatio: "1:1",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/4.0 • ISO 3200"
  },
  {
    id: "sports-16",
    url: "https://lh3.googleusercontent.com/d/1kzadeOdkuADqqsZwFyLqIoO1wLhDceZ1",
    category: "sports",
    title: "Corner Sweep",
    description: "Speed sweep execution around the edge, seeking open field yardage.",
    aspectRatio: "16:9",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/5.6 • ISO 3200"
  },
  {
    id: "sports-17",
    url: "https://lh3.googleusercontent.com/d/1lInWRf6k6fNbLhLRecUPVlRaum5RNJj0",
    category: "sports",
    title: "Active Scrimmage",
    description: "Intense line confrontation at the snap, blocking with complete resolve.",
    aspectRatio: "3:2",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1250s • f/6.3 • ISO 1600"
  },
  {
    id: "sports-18",
    url: "https://lh3.googleusercontent.com/d/1EeqZzm1mfYOi1iszaEM1bkBaDeuLKx2r",
    category: "sports",
    title: "Special Teams Focus",
    description: "Kicking unit aligning perfectly for a critical long-range field goal.",
    aspectRatio: "2:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1600s • f/5.0 • ISO 800"
  },
  {
    id: "sports-19",
    url: "https://lh3.googleusercontent.com/d/1fuKtV0DR-4fD_nka_SKZYN0cYKiuQbiv",
    category: "sports",
    title: "Coaching Pointer",
    description: "In-game adjustment coaching with defensive secondary players.",
    aspectRatio: "4:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/2000s • f/4.5 • ISO 1600"
  },
  {
    id: "sports-20",
    url: "https://lh3.googleusercontent.com/d/1a82cMi0XWdqVRfz2rzzTK6W6DEhqg9bU",
    category: "sports",
    title: "Team Walkout",
    description: "Players entering the field through the smoke screen to high fan applause.",
    aspectRatio: "3:4",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/4.0 • ISO 3200"
  },
  {
    id: "sports-21",
    url: "https://lh3.googleusercontent.com/d/1LeoX7RFV9Gyib1JBVH9bayMgXLMXqy0q",
    category: "sports",
    title: "Tazewell Huddle",
    description: "Deep focus in the defensive huddle, synchronizing assignments.",
    aspectRatio: "1:1",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/5.6 • ISO 3200"
  },
  {
    id: "sports-22",
    url: "https://lh3.googleusercontent.com/d/1lr0e-ZRnm4BQ_t83jSkLfEK-27b27Q1o",
    category: "sports",
    title: "Red Zone Attack",
    description: "Sprinting toward the pylon to seal an aggressive drive.",
    aspectRatio: "3:2",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1250s • f/6.3 • ISO 1600"
  },
  {
    id: "sports-23",
    url: "https://lh3.googleusercontent.com/d/1_6-v2Fc-yni65N2dBapEZGdDTUU-4zaQ",
    category: "sports",
    title: "Shifty Cutback",
    description: "Sudden lateral cut leaving the defender off-balance in the open field.",
    aspectRatio: "16:9",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1600s • f/5.0 • ISO 800"
  },
  {
    id: "sports-24",
    url: "https://lh3.googleusercontent.com/d/1i6MfLLzG0L39Sxt6-S9Uj_NmMBPob3hk",
    category: "sports",
    title: "Under the Floodlights",
    description: "Cinematic night atmosphere illuminating high-energy sports action.",
    aspectRatio: "2:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/2000s • f/4.5 • ISO 1600"
  },
  {
    id: "sports-25",
    url: "https://lh3.googleusercontent.com/d/1rVmiup4aiUytNZgD4jxtxntpudXHxSEZ",
    category: "sports",
    title: "Passing Lane Focus",
    description: "Quarterback scanning the secondary deep for an open vertical route.",
    aspectRatio: "3:4",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/4.0 • ISO 3200"
  },
  {
    id: "sports-26",
    url: "https://lh3.googleusercontent.com/d/1zL7jLR6XYKBljGSY86NXYV1_T1PJyBM-",
    category: "sports",
    title: "Tackling Technique",
    description: "Perfect form tackle stopping the ball-carrier instantly.",
    aspectRatio: "4:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/5.6 • ISO 3200"
  },
  {
    id: "sports-27",
    url: "https://lh3.googleusercontent.com/d/158UUYOp7EfQfK4cI4u-z5QymECVLpgyQ",
    category: "sports",
    title: "Sideline Support",
    description: "Teammates bringing high energy and cheering on the active unit.",
    aspectRatio: "1:1",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1250s • f/6.3 • ISO 1600"
  },
  {
    id: "sports-28",
    url: "https://lh3.googleusercontent.com/d/1j4krALJbGDda7jo3e-DjAOxGPdDJHgA2",
    category: "sports",
    title: "Game Time Drive",
    description: "An intense focused sprint with full acceleration into the flat.",
    aspectRatio: "16:9",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1600s • f/5.0 • ISO 800"
  },
  {
    id: "sports-29",
    url: "https://lh3.googleusercontent.com/d/1T_7dT_YGq6uFRjwksONm0n9AJlcUAXsT",
    category: "sports",
    title: "Quarterback Keeper",
    description: "Executing a quick fake and turning upfield to exploit the defensive gap.",
    aspectRatio: "3:2",
    location: "Tazewell High Football Field",
    cameraSettings: "1/2000s • f/4.5 • ISO 1600"
  },
  {
    id: "sports-30",
    url: "https://lh3.googleusercontent.com/d/1D-DCpxFcBzb39RwmIUAPYsAS4OwmNSDt",
    category: "sports",
    title: "Defensive Pursuit",
    description: "Linebacker flying to the football with incredible pursuit speed.",
    aspectRatio: "2:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/4.0 • ISO 3200"
  },
  {
    id: "sports-31",
    url: "https://lh3.googleusercontent.com/d/1Xui0Vb1VXIbDwGmmmtL0RwFFxSKDKrGU",
    category: "sports",
    title: "Victory Form",
    description: "Taking a knee in the final seconds to seal an amazing home game win.",
    aspectRatio: "4:3",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/5.6 • ISO 3200"
  },
  {
    id: "sports-32",
    url: "https://lh3.googleusercontent.com/d/1NGbpm2KcieEcSKMs6_4Heuc4bHw8T1SS",
    category: "sports",
    title: "Pre-Game Stretch",
    description: "Warmup runs and agility drills prior to kickoff.",
    aspectRatio: "3:4",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1250s • f/6.3 • ISO 1600"
  },
  {
    id: "sports-33",
    url: "https://lh3.googleusercontent.com/d/1gr5l7uJYde9TQaaDsq7-0ovmiEkGYjGb",
    category: "sports",
    title: "Kick Return Sprint",
    description: "Securing the kickoff and finding the seam in the coverage wall.",
    aspectRatio: "1:1",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1600s • f/5.0 • ISO 800"
  },
  {
    id: "sports-34",
    url: "https://lh3.googleusercontent.com/d/1nveSMCPBmObI_8yiS-F86-d6h9LmG8QH",
    category: "sports",
    title: "Safety Coverage",
    description: "Free safety reading the play from deep and closing on the ball.",
    aspectRatio: "3:2",
    location: "Tazewell High Football Field",
    cameraSettings: "1/2000s • f/4.5 • ISO 1600"
  },
  {
    id: "sports-35",
    url: "https://lh3.googleusercontent.com/d/1i5rnWSG8hWwkRk0l61szMnunbyVVo8SE",
    category: "sports",
    title: "Victory Celebration",
    description: "Helmets raised in joy as the final whistle blows over a great victory.",
    aspectRatio: "16:9",
    location: "Tazewell High Football Field",
    cameraSettings: "1/1000s • f/4.0 • ISO 3200"
  },

  // --- OTHER PORTFOLIO SECTIONS (PRESERVED COHERENTLY) ---
    // Portrait Photography
  {
    id: "portraits-1",
    url: "https://lh3.googleusercontent.com/d/1bJ7touUO9hAaEu_XheNi5kLHmhJj-mmL",
    category: "portraits",
    title: "Golden Hour Warmth",
    description: "A beautifully back-lit portrait capturing natural golden hour illumination and a warm, inviting smile.",
    aspectRatio: "2:3",
    location: "Tazewell Studio, VA",
    cameraSettings: "1/250s • f/1.8 • ISO 100"
  },
  {
    id: "portraits-2",
    url: "https://lh3.googleusercontent.com/d/1InOjyptZPnRvN45Bn_CCpgpFvY50ouDJ",
    category: "portraits",
    title: "Classic Studio Portrait",
    description: "Clean studio lighting with soft shadows, highlighting refined facial details and authentic expression.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/200s • f/2.2 • ISO 200"
  },
  {
    id: "portraits-3",
    url: "https://lh3.googleusercontent.com/d/17iHOJ7o_idF7feA2Ih4Y6BooySKZoFzS",
    category: "portraits",
    title: "Appalachian Portrait",
    description: "Styled outdoors against the scenic rolling hills of Tazewell County, utilizing soft natural canopy light.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/320s • f/2.0 • ISO 160"
  },
  {
    id: "portraits-4",
    url: "https://lh3.googleusercontent.com/d/1mD0IOU6sra1ptY0oBz1xQh76UZCsIYuX",
    category: "portraits",
    title: "Monochrome Reflection",
    description: "Rich, high-contrast black and white portrait focusing on expressive eyes and cinematic depth.",
    aspectRatio: "1:1",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/400s • f/2.8 • ISO 100"
  },
  {
    id: "portraits-5",
    url: "https://lh3.googleusercontent.com/d/1lk4ptVovvkB4sYZ6WE0UlQAmnqlaxiV0",
    category: "portraits",
    title: "Editorial Studio Shoot",
    description: "Structured studio key light and filled shadows, projecting a confident, professional stance.",
    aspectRatio: "2:3",
    location: "Tazewell Studio, VA",
    cameraSettings: "1/160s • f/1.4 • ISO 400"
  },
  {
    id: "portraits-6",
    url: "https://lh3.googleusercontent.com/d/1wBdQ9WgpUBCgcrjwGo1d9-F6MPUQN0j5",
    category: "portraits",
    title: "Meadow Glow",
    description: "Captured in Burkes Garden during sunset, blending scenic green pastures with a warm ambient backlight.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/250s • f/1.8 • ISO 100"
  },
  {
    id: "portraits-7",
    url: "https://lh3.googleusercontent.com/d/1kjdFd-ISewsoU8h19sapmYAjHzvxr_am",
    category: "portraits",
    title: "Rustic Outdoor Capture",
    description: "An authentic outdoor session set against historical timber textures and soft ambient shadows.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/200s • f/2.2 • ISO 200"
  },
  {
    id: "portraits-8",
    url: "https://lh3.googleusercontent.com/d/1uNrPy8siUViQVW4BxLaj3wpI35WgHJvn",
    category: "portraits",
    title: "Chiaroscuro Expression",
    description: "Dramatic side-lighting casting beautiful deep shadows, showcasing a modern artistic feel.",
    aspectRatio: "1:1",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/320s • f/2.0 • ISO 160"
  },
  {
    id: "portraits-9",
    url: "https://lh3.googleusercontent.com/d/1t5HMT7gO_TR1VdyS11nsSuUBxoLX18n0",
    category: "portraits",
    title: "Sunkissed Serenity",
    description: "Soft golden flares framing a relaxed, candid expression in the beautiful VA afternoon breeze.",
    aspectRatio: "2:3",
    location: "Tazewell Studio, VA",
    cameraSettings: "1/400s • f/2.8 • ISO 100"
  },
  {
    id: "portraits-10",
    url: "https://lh3.googleusercontent.com/d/1p0XYIzrS29ZmYe2wo6Stc2no6sNv475z",
    category: "portraits",
    title: "Cinematic Silhouette",
    description: "A highly artistic silhouette against the vibrant, colorful evening sky of Clinch Mountain.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/160s • f/1.4 • ISO 400"
  },
  {
    id: "portraits-11",
    url: "https://lh3.googleusercontent.com/d/1SHX0_5CWmfyNena4DtIMT3gyrsW_w91x",
    category: "portraits",
    title: "Sophisticated Frame",
    description: "A modern editorial portrait showcasing high poise, tailored contrast, and pristine lens sharpness.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/250s • f/1.8 • ISO 100"
  },
  {
    id: "portraits-12",
    url: "https://lh3.googleusercontent.com/d/1oCS2bFkXg4nxoYQ3i2IifGBdhbqKyTG9",
    category: "portraits",
    title: "Soft Focus Candid",
    description: "Extremely shallow depth of field rendering a dreamy background bokeh with perfect facial focus.",
    aspectRatio: "1:1",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/200s • f/2.2 • ISO 200"
  },
  {
    id: "portraits-13",
    url: "https://lh3.googleusercontent.com/d/1QaN4HpFRN1Rhs2GLsbEbPf-RTqRgc1zZ",
    category: "portraits",
    title: "Appalachian Summer",
    description: "Captured along the green, lush woodland pathways of Cavitts Creek Park.",
    aspectRatio: "2:3",
    location: "Tazewell Studio, VA",
    cameraSettings: "1/320s • f/2.0 • ISO 160"
  },
  {
    id: "portraits-14",
    url: "https://lh3.googleusercontent.com/d/1IHdoob9D2uaF-C7vJLaR6ryj0MauO_GY",
    category: "portraits",
    title: "Modern Minimalist",
    description: "Clean, neutral-toned background highlighting simple styling, subtle smiles, and timeless grace.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/400s • f/2.8 • ISO 100"
  },
  {
    id: "portraits-15",
    url: "https://lh3.googleusercontent.com/d/1FVIJmNuD87UApaW_UFBECzmNuDTBskJP",
    category: "portraits",
    title: "Sunset Glow Portrait",
    description: "Radiant warm sunset rays lighting up a joyful laugh, preserved in rich, authentic color.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/160s • f/1.4 • ISO 400"
  },
  {
    id: "portraits-16",
    url: "https://lh3.googleusercontent.com/d/1ysD9fdYgz1PDR2JYAB7TfnEDodG-or_W",
    category: "portraits",
    title: "Vibrant High-Key Shoot",
    description: "Crisp, brightly illuminated studio portrait highlighting lively energy and cheerful presence.",
    aspectRatio: "1:1",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/250s • f/1.8 • ISO 100"
  },
  {
    id: "portraits-17",
    url: "https://lh3.googleusercontent.com/d/1CDmG2CR-ehbn8Wp-dg5y6XXHLUE6Nvvh",
    category: "portraits",
    title: "Autumnal Textures",
    description: "Beautiful warm outdoor portrait utilizing rich copper leaves and earth tones as a natural frame.",
    aspectRatio: "2:3",
    location: "Tazewell Studio, VA",
    cameraSettings: "1/200s • f/2.2 • ISO 200"
  },
  {
    id: "portraits-18",
    url: "https://lh3.googleusercontent.com/d/1-Hsxhu63EF2tsg4I9HbEYeb3prKXi3a-",
    category: "portraits",
    title: "Gaze in the Woodlands",
    description: "Deep, focused look captured among the towering trees of Clinch Mountain, VA.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/320s • f/2.0 • ISO 160"
  },
  {
    id: "portraits-19",
    url: "https://lh3.googleusercontent.com/d/165B2s-_tqDPrSZ4w8EU7dsy7RfcMmOCd",
    category: "portraits",
    title: "Classic Black & White",
    description: "A timeless monochrome study focusing entirely on texture, form, and pure emotion.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/400s • f/2.8 • ISO 100"
  },
  {
    id: "portraits-20",
    url: "https://lh3.googleusercontent.com/d/1JdKiy-2dYT4aQ2stZ4IEaDpEVvAzmTj4",
    category: "portraits",
    title: "Burkes Garden Evening",
    description: "Golden light descending over God's Thumbprint, highlighting a serene and contemplative gaze.",
    aspectRatio: "1:1",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/160s • f/1.4 • ISO 400"
  },
  {
    id: "portraits-21",
    url: "https://lh3.googleusercontent.com/d/1zQwLdKzZhHOUjIVZWwI9njySRoMbg_4i",
    category: "portraits",
    title: "Bold Contrast Studio",
    description: "Strong directional light separating the subject from a deep charcoal background.",
    aspectRatio: "2:3",
    location: "Tazewell Studio, VA",
    cameraSettings: "1/250s • f/1.8 • ISO 100"
  },
  {
    id: "portraits-22",
    url: "https://lh3.googleusercontent.com/d/15M8gOT8KYfqINusA0lzaggenWKRELoEo",
    category: "portraits",
    title: "Canopy Softlight",
    description: "Filtered sunlight through a gentle forest canopy creating extremely soft, flattering skin tones.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/200s • f/2.2 • ISO 200"
  },
  {
    id: "portraits-23",
    url: "https://lh3.googleusercontent.com/d/1XIG9auLAV3z1yfY3IaWj57Nk1qN42vKk",
    category: "portraits",
    title: "Dusk Atmosphere",
    description: "Ambient cool tones of twilight contrasted with a subtle, warm hair-light accent.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/320s • f/2.0 • ISO 160"
  },
  {
    id: "portraits-24",
    url: "https://lh3.googleusercontent.com/d/1ZvwYRt93Q0tfXczrtavoEV3UD1LRZ7kI",
    category: "portraits",
    title: "Gentle Expression",
    description: "Clean, bright, and heartwarming headshot capturing true personality in natural light.",
    aspectRatio: "1:1",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/400s • f/2.8 • ISO 100"
  },
  {
    id: "portraits-25",
    url: "https://lh3.googleusercontent.com/d/1OgHyXClfZnzL3zMqkznTnAh90aQzZH0y",
    category: "portraits",
    title: "Scenic Overlook Portrait",
    description: "Posing atop the windy peak of Clinch Mountain during a magnificent golden hour sunset.",
    aspectRatio: "2:3",
    location: "Tazewell Studio, VA",
    cameraSettings: "1/160s • f/1.4 • ISO 400"
  },
  {
    id: "portraits-26",
    url: "https://lh3.googleusercontent.com/d/1xfoe8E608mM1b-jWsJPvqAGTFc1kNQGa",
    category: "portraits",
    title: "Urban Contrast Portrait",
    description: "Sleek, structural background lines pairing elegantly with standard outdoor lighting.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/250s • f/1.8 • ISO 100"
  },
  {
    id: "portraits-27",
    url: "https://lh3.googleusercontent.com/d/1XipvYB8v20hP2HbfDnxznf2qmUbIeLvX",
    category: "portraits",
    title: "Candid Joy",
    description: "A completely natural, unposed laugh captured in a split-second of authentic happiness.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/200s • f/2.2 • ISO 200"
  },
  {
    id: "portraits-28",
    url: "https://lh3.googleusercontent.com/d/1Z54cio2XHmf17Hh0xvLVwvr2nmmqDmP5",
    category: "portraits",
    title: "Warm Studio Silhouette",
    description: "A subtle studio light setup highlighting precise contours and professional framing.",
    aspectRatio: "1:1",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/320s • f/2.0 • ISO 160"
  },
  {
    id: "portraits-29",
    url: "https://lh3.googleusercontent.com/d/1bPnoaQOH5I9VJUlKqTnV94ODyArUPF0h",
    category: "portraits",
    title: "Cavitts Creek Riverside",
    description: "Waterfront portrait capturing soft reflections and a tranquil, peaceful atmosphere.",
    aspectRatio: "2:3",
    location: "Tazewell Studio, VA",
    cameraSettings: "1/400s • f/2.8 • ISO 100"
  },
  {
    id: "portraits-30",
    url: "https://lh3.googleusercontent.com/d/1oB7uThjlIulrT4LgovUClbeo4xvcOdFJ",
    category: "portraits",
    title: "Moody Studio Capture",
    description: "Intense, narrative-driven portrait utilizing selective shadows for depth and character.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/160s • f/1.4 • ISO 400"
  },
  {
    id: "portraits-31",
    url: "https://lh3.googleusercontent.com/d/1izNbbT-gyRn4UxkmFvahXkUD7Xnhkezw",
    category: "portraits",
    title: "Lush Path Portrait",
    description: "A beautiful green backdrop of mountain laurels framing a brilliant, radiant smile.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/250s • f/1.8 • ISO 100"
  },
  {
    id: "portraits-32",
    url: "https://lh3.googleusercontent.com/d/1ddBbs1q4TtK-ZexxIYVnungMxaSiD2RT",
    category: "portraits",
    title: "Soft Breeze Candid",
    description: "Wind-swept hair and a relaxed, natural expression under the soft overcast sky of Tazewell.",
    aspectRatio: "1:1",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/200s • f/2.2 • ISO 200"
  },
  {
    id: "portraits-33",
    url: "https://lh3.googleusercontent.com/d/1JUJUcy1bNTxDDYOZNKM0nQHbEveEHc3x",
    category: "portraits",
    title: "Elegant Evening Session",
    description: "Capturing the last lingering ambient blue hour light for a rich, cinematic portrait.",
    aspectRatio: "2:3",
    location: "Tazewell Studio, VA",
    cameraSettings: "1/320s • f/2.0 • ISO 160"
  },
  {
    id: "portraits-34",
    url: "https://lh3.googleusercontent.com/d/1XKTGjrFRWd_9LGNdWolQYGBGcBANhR4t",
    category: "portraits",
    title: "High-End Corporate Headshot",
    description: "Confident, approachable expression styled with clean lighting and neutral studio tones.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/400s • f/2.8 • ISO 100"
  },
  {
    id: "portraits-35",
    url: "https://lh3.googleusercontent.com/d/1uagHeOYMvE4eZABOkElN9EOP9a9CFmgR",
    category: "portraits",
    title: "Fireside Warmth",
    description: "Cozy, atmospheric portrait with rich amber tones and deep, inviting comfort.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/160s • f/1.4 • ISO 400"
  },

    // Nature Photography
  {
    id: "nature-1",
    url: "https://lh3.googleusercontent.com/d/1n225s4SWFa8dyIYu_wohcpw58Ck0nnz5",
    category: "nature",
    title: "Appalachian Ridge",
    description: "Deep green ridges folding into the horizon under a clear mountain sky.",
    aspectRatio: "3:2",
    location: "Burkes Garden, VA",
    cameraSettings: "1/125s • f/8.0 • ISO 100"
  },
  {
    id: "nature-2",
    url: "https://lh3.googleusercontent.com/d/1hBVhLXyxqszvOXCpjf-bHY9lB4oulXof",
    category: "nature",
    title: "Burkes Garden Mist",
    description: "Early morning fog sitting low in the majestic valley basin of Burkes Garden.",
    aspectRatio: "4:3",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/250s • f/5.6 • ISO 200"
  },
  {
    id: "nature-3",
    url: "https://lh3.googleusercontent.com/d/1iX0S82sY57Bt04WbaCADlrJeewfHwkDi",
    category: "nature",
    title: "Clinch Mountain Vista",
    description: "A wide sweeping vista looking out over the endless southern Appalachian mountains.",
    aspectRatio: "3:4",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/160s • f/11 • ISO 100"
  },
  {
    id: "nature-4",
    url: "https://lh3.googleusercontent.com/d/13GtNfWTlsmxAojnYUmRkakWoN9kywDCK",
    category: "nature",
    title: "Forest Floor Moss",
    description: "Macro detail of ancient velvet moss growing on a fallen woodland timber.",
    aspectRatio: "2:3",
    location: "Tazewell, VA",
    cameraSettings: "1/400s • f/4.0 • ISO 400"
  },
  {
    id: "nature-5",
    url: "https://lh3.googleusercontent.com/d/1GeOZmnz6rZu6eWdJ0dpIUOxjuV3y2GYT",
    category: "nature",
    title: "Cavitts Creek Falls",
    description: "A slow shutter capture of cascading mountain streams flowing over smooth rocks.",
    aspectRatio: "1:1",
    location: "Burkes Garden, VA",
    cameraSettings: "1/80s • f/16 • ISO 100"
  },
  {
    id: "nature-6",
    url: "https://lh3.googleusercontent.com/d/1FhxFxmmZIeqGCb-lFjeLC4dc7RF4fLIE",
    category: "nature",
    title: "Golden Hour Horizon",
    description: "Vibrant orange and pink hues painting the skies above Tazewell County at dusk.",
    aspectRatio: "3:2",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/125s • f/8.0 • ISO 100"
  },
  {
    id: "nature-7",
    url: "https://lh3.googleusercontent.com/d/19NqxIhBf8CSjvDMtUJQeQJJg4Vb0GLkj",
    category: "nature",
    title: "Tranquil Lake Reflection",
    description: "Perfect mirror reflection of pine forests on the still waters of Cavitts Creek.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/250s • f/5.6 • ISO 200"
  },
  {
    id: "nature-8",
    url: "https://lh3.googleusercontent.com/d/1MR4QkCDcmjkZAALuTnCVFLIjU_NMK5oW",
    category: "nature",
    title: "Overcast Mountain Peak",
    description: "An atmospheric, moody perspective of high elevation ridges under blanket clouds.",
    aspectRatio: "3:4",
    location: "Tazewell, VA",
    cameraSettings: "1/160s • f/11 • ISO 100"
  },
  {
    id: "nature-9",
    url: "https://lh3.googleusercontent.com/d/1A9OLF4IL7Hs9tpLim89h3QSYtEoPaDbs",
    category: "nature",
    title: "Rustic Barn View",
    description: "A historic weathered wooden structure resting among rolling pasture lands.",
    aspectRatio: "2:3",
    location: "Burkes Garden, VA",
    cameraSettings: "1/400s • f/4.0 • ISO 400"
  },
  {
    id: "nature-10",
    url: "https://lh3.googleusercontent.com/d/1Gsso6VjR10v4OrWlZ06bsPA7Vo7Cxc1v",
    category: "nature",
    title: "Cove Whispers",
    description: "Soft afternoon light filtering down into a hidden mountain valley cove.",
    aspectRatio: "1:1",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/80s • f/16 • ISO 100"
  },
  {
    id: "nature-11",
    url: "https://lh3.googleusercontent.com/d/1L1Rz6h_RZM8u_AxaqdwtREcpPyR1cwR7",
    category: "nature",
    title: "Autumn Canopy",
    description: "Brilliant copper, red, and golden yellow leaves framing a serene forest view.",
    aspectRatio: "3:2",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/125s • f/8.0 • ISO 100"
  },
  {
    id: "nature-12",
    url: "https://lh3.googleusercontent.com/d/1ec07QszmKHN6_jJqqTeAfQf-6obP05Vu",
    category: "nature",
    title: "Fading Light Over Tazewell",
    description: "The final radiant rays of sun dipping behind the southwestern Virginia mountains.",
    aspectRatio: "4:3",
    location: "Tazewell, VA",
    cameraSettings: "1/250s • f/5.6 • ISO 200"
  },
  {
    id: "nature-13",
    url: "https://lh3.googleusercontent.com/d/1DYApxCmieN7uDl7R-yI_4o8rR887bsJQ",
    category: "nature",
    title: "Highland Meadow",
    description: "A high-altitude open pasture filled with wildflowers and gentle summer breezes.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/160s • f/11 • ISO 100"
  },
  {
    id: "nature-14",
    url: "https://lh3.googleusercontent.com/d/1IB960S29gwOs6gAVpa4RrWst7U6TVJw2",
    category: "nature",
    title: "Whispering Pines",
    description: "Sunbeams piercing through a dense stand of towering native white pines.",
    aspectRatio: "2:3",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/400s • f/4.0 • ISO 400"
  },
  {
    id: "nature-15",
    url: "https://lh3.googleusercontent.com/d/1rf_1ItF2oMwG65UUuyUIw8FP6VDevYNs",
    category: "nature",
    title: "Lush Valley Stream",
    description: "Clear, cold spring-fed brook babbling over colorful pebbles.",
    aspectRatio: "1:1",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/80s • f/16 • ISO 100"
  },
  {
    id: "nature-16",
    url: "https://lh3.googleusercontent.com/d/1fm6vSZrVzEnSU3LgiyVfYesOVfSK0KdI",
    category: "nature",
    title: "Summer Solstice Skyline",
    description: "Spectacular wide-angle sunset capturing rich layers of the Appalachian range.",
    aspectRatio: "3:2",
    location: "Tazewell, VA",
    cameraSettings: "1/125s • f/8.0 • ISO 100"
  },
  {
    id: "nature-17",
    url: "https://lh3.googleusercontent.com/d/1_aHE7AT8DPneGyOqo2OPTvPhsuFbXO60",
    category: "nature",
    title: "Mountain Laurel Path",
    description: "Bright blossoms of mountain laurel lining a winding hiking trail.",
    aspectRatio: "4:3",
    location: "Burkes Garden, VA",
    cameraSettings: "1/250s • f/5.6 • ISO 200"
  },
  {
    id: "nature-18",
    url: "https://lh3.googleusercontent.com/d/1NlCDce_1N8E1cmeF5NG3njRUHpmAEbTI",
    category: "nature",
    title: "Deep Hollow Stream",
    description: "A secluded hollow where water trickles down rocky cliffside mosses.",
    aspectRatio: "3:4",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/160s • f/11 • ISO 100"
  },
  {
    id: "nature-19",
    url: "https://lh3.googleusercontent.com/d/19GKZAvNFZeIXhfHwxih0MkJAOVtPqpt-",
    category: "nature",
    title: "Emerald Canopy",
    description: "Looking up into a dense, vibrant green summer tree canopy.",
    aspectRatio: "2:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/400s • f/4.0 • ISO 400"
  },
  {
    id: "nature-20",
    url: "https://lh3.googleusercontent.com/d/13q_hGiouX1QPL3gHO8OrJ6lCpYSMbAp8",
    category: "nature",
    title: "Granite Overlook",
    description: "A dramatic rocky ledge providing panoramic views of the entire county.",
    aspectRatio: "1:1",
    location: "Tazewell, VA",
    cameraSettings: "1/80s • f/16 • ISO 100"
  },
  {
    id: "nature-21",
    url: "https://lh3.googleusercontent.com/d/1nvUBlE01oTszIkNV4nuLqpRxoncMuCAk",
    category: "nature",
    title: "Dusk on the Ridges",
    description: "Cool purple and deep indigo hues setting over the distant mountain folds.",
    aspectRatio: "3:2",
    location: "Burkes Garden, VA",
    cameraSettings: "1/125s • f/8.0 • ISO 100"
  },
  {
    id: "nature-22",
    url: "https://lh3.googleusercontent.com/d/1p6-n25ERbSR6GD_lDceTekZOad52wOfE",
    category: "nature",
    title: "Morning Dew Wildflowers",
    description: "Glistening water droplets resting on delicate early spring petals.",
    aspectRatio: "4:3",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/250s • f/5.6 • ISO 200"
  },
  {
    id: "nature-23",
    url: "https://lh3.googleusercontent.com/d/15WI8VZcOOEyodIQUobl4HBDGW_jjdnXq",
    category: "nature",
    title: "Spring Thaw Cascade",
    description: "A rushing stream active with fresh spring rainwater runoff.",
    aspectRatio: "3:4",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/160s • f/11 • ISO 100"
  },
  {
    id: "nature-24",
    url: "https://lh3.googleusercontent.com/d/1mOSJFzh6qyUZ2XGOEi_28I-vkQIvTf4G",
    category: "nature",
    title: "Ancient Oak Canopy",
    description: "The massive branches of a centuries-old white oak stretching outward.",
    aspectRatio: "2:3",
    location: "Tazewell, VA",
    cameraSettings: "1/400s • f/4.0 • ISO 400"
  },
  {
    id: "nature-25",
    url: "https://lh3.googleusercontent.com/d/1Ja9u4xYJCHxQZRQfnG8JkUqSoeTEASMo",
    category: "nature",
    title: "Rolling Hills Sunset",
    description: "Peaceful grazing lands painted with the warm golden tones of sunset.",
    aspectRatio: "1:1",
    location: "Burkes Garden, VA",
    cameraSettings: "1/80s • f/16 • ISO 100"
  },
  {
    id: "nature-26",
    url: "https://lh3.googleusercontent.com/d/1efU2OlBAypyUh_wSW2OaHC7svXlGnZ_r",
    category: "nature",
    title: "Shadowed Ravine",
    description: "A cool, shady forest gorge filled with rhododendrons and ferns.",
    aspectRatio: "3:2",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/125s • f/8.0 • ISO 100"
  },
  {
    id: "nature-27",
    url: "https://lh3.googleusercontent.com/d/18YMw3ZugzhUiQ40z415gTWz4H0RsVnsg",
    category: "nature",
    title: "Stonewall Meadow",
    description: "An old limestone wall tracing the border of a lush mountain meadow.",
    aspectRatio: "4:3",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/250s • f/5.6 • ISO 200"
  },
  {
    id: "nature-28",
    url: "https://lh3.googleusercontent.com/d/1YiZtRDiuP6tefgJtlH1gTlhFk-ubfCS8",
    category: "nature",
    title: "Sun-Dappled Ferns",
    description: "Delicate fronds of wild ferns illuminated by spotlights of filtered sun.",
    aspectRatio: "3:4",
    location: "Tazewell, VA",
    cameraSettings: "1/160s • f/11 • ISO 100"
  },
  {
    id: "nature-29",
    url: "https://lh3.googleusercontent.com/d/151oF7rLr3VMQefp32zbtCAsndbHgfV7N",
    category: "nature",
    title: "Mist-Shrouded Peak",
    description: "Low clouds hugging the high peaks of Clinch Mountain in the morning.",
    aspectRatio: "2:3",
    location: "Burkes Garden, VA",
    cameraSettings: "1/400s • f/4.0 • ISO 400"
  },
  {
    id: "nature-30",
    url: "https://lh3.googleusercontent.com/d/1Z04rchGcQbGZXCjFvcFEahJNWeETSuq-",
    category: "nature",
    title: "Mountain Sunset",
    description: "Breathtaking crimson sky over the silhouette of the mountain horizon.",
    aspectRatio: "1:1",
    location: "Clinch Mountain, VA",
    cameraSettings: "1/80s • f/16 • ISO 100"
  },
  {
    id: "nature-31",
    url: "https://lh3.googleusercontent.com/d/1vOGZ7rZeZjbDhiS1xahxRKLoVbrDmRrw",
    category: "nature",
    title: "River Stones Flow",
    description: "Water dynamic long exposure highlighting smooth, ancient river stones.",
    aspectRatio: "3:2",
    location: "Cavitts Creek, VA",
    cameraSettings: "1/125s • f/8.0 • ISO 100"
  },
  {
    id: "nature-32",
    url: "https://lh3.googleusercontent.com/d/1niTwfZM9CXzc4Fi-Q5un-UmNt9EuhCUU",
    category: "nature",
    title: "Winding Forest Path",
    description: "An inviting dirt trail disappearing into a dense, beautiful forest.",
    aspectRatio: "4:3",
    location: "Tazewell, VA",
    cameraSettings: "1/250s • f/5.6 • ISO 200"
  },
  {
    id: "nature-33",
    url: "https://lh3.googleusercontent.com/d/17KrVCizKqgGLLmP0rs0dPfq8MWCZ6Bei",
    category: "nature",
    title: "Silent Woodland",
    description: "The peaceful, absolute quiet of a remote mountain wilderness.",
    aspectRatio: "3:4",
    location: "Burkes Garden, VA",
    cameraSettings: "1/160s • f/11 • ISO 100"
  },

];

// Client Galleries database. Every item can be updated with a custom Dropbox link
export const CLIENT_GALLERIES: ClientGallery[] = [
  {
    id: "client-carter-sports",
    clientName: "Carter Family",
    event: "Youth Soccer Championship",
    date: "June 24, 2026",
    coverUrl: "placeholder:Carter Soccer [800x600]",
    dropboxUrl: "https://www.dropbox.com" // Update this link with your custom Dropbox folder link
  },
  {
    id: "client-sarah-portrait",
    clientName: "Sarah Jenkins",
    event: "Spring Portrait Session",
    date: "May 18, 2026",
    coverUrl: "placeholder:Sarah Portrait [800x600]",
    dropboxUrl: "https://www.dropbox.com" // Update this link with your custom Dropbox folder link
  },
  {
    id: "client-miller-wedding",
    clientName: "Miller Couple",
    event: "Burkes Garden Wedding Session",
    date: "April 12, 2026",
    coverUrl: "placeholder:Miller Wedding [800x600]",
    dropboxUrl: "https://www.dropbox.com" // Update this link with your custom Dropbox folder link
  },
  {
    id: "client-richlands-track",
    clientName: "Richlands Athletics",
    event: "District Track & Field Meet",
    date: "April 05, 2026",
    coverUrl: "placeholder:Track Meet [800x600]",
    dropboxUrl: "https://www.dropbox.com" // Update this link with your custom Dropbox folder link
  }
];

// Highlight Coordinates for Southern Scenic Shoots around Tazewell County
export const SCENIC_LOCATIONS = [
  {
    name: "Burkes Garden",
    description: "Known as God's Thumbprint, this natural bowl offers incredible 360-degree mountain backdrops and beautiful rustic barns.",
    coordinates: "37.0943° N, 81.3361° W"
  },
  {
    name: "Clinch Mountain",
    description: "Spectacular sweeping vistas and golden hour skylines, ideal for scenic outdoor portraits and vibrant landscape photography.",
    coordinates: "36.9632° N, 81.8212° W"
  },
  {
    name: "Cavitts Creek Park",
    description: "Pristine streams, tranquil lakesides, and wood-canopied trails creating a perfect backdrop for portrait sessions.",
    coordinates: "37.1664° N, 81.5034° W"
  }
];
