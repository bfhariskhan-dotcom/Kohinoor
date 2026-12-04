import { BusinessPartner, Product } from '../types';

export const CATEGORIES = [
  {
    id: 'interactive-led-displays',
    name: 'Interactive LED Displays',
    slug: 'interactive-led-displays',
    tagline: '4K Ultra HD Multi-Touch Smart Displays from 55" to 110"',
    description: 'Ready-stock 4K UHD anti-glare interactive LED panels available in 55", 65", 75", 85", 86", 98", and 110" with dual OS (Android & Windows OPS) and 20-point multi-touch.',
    heroImage: '/images/products/product_6.jpg',
    features: ['55", 65", 75", 85", 86", 98", 110" Sizes', 'True 4K UHD & 20-Point Touch', 'Dual OS (Android + Windows OPS)', 'Whiteboard & Annotation Suite', 'Heavy-Duty Mobile Trolley Carts']
  },
  {
    id: 'multimedia-projectors',
    name: 'Multimedia Projectors',
    slug: 'multimedia-projectors',
    tagline: 'Mitsubishi 8000 Series & Casio XJ-S400UN LampFree Projectors',
    description: 'Ready-stock genuine installation and classroom projectors including Mitsubishi Electric 8000 Series (UD8900U, UD8850U, WD8700U, XD8600U White & Black BL) and Casio XJ-S400UN LampFree Superior Series.',
    heroImage: '/images/real-stock/casio-xj-s400un.jpg',
    features: ['Mitsubishi 8000 Series (7,300–8,500 Lumens)', 'Casio XJ-S400UN (4,000 Lumens WUXGA)', 'Laser & LED R-Hybrid Mercury Free', 'Dual-Lamp Auditorium Reliability', 'Optional Interchangeable Lenses']
  },
  {
    id: 'projection-screens',
    name: 'Projection Screens',
    slug: 'projection-screens',
    tagline: 'Wall-Mounted, Portable Tripod / Stand & Motorized Screens',
    description: 'High-gain matte white projection screens stocked in Wall-Mounted Pull-Down, Portable Tripod / Floor Stand, and Electric Motorized configurations across 6×6 to 13×10 ft.',
    heroImage: '/images/real-stock/wall-screen-clean.jpg',
    features: ['Wall-Mounted Projection Screens', 'Portable Tripod / Stand Screens', 'Electric Motorized RF Screens', 'Sizes: 6×6, 8×6, 10×8, 12×9, 13×10 ft', 'Anti-Crease Matte White Surface']
  },
  {
    id: 'digital-podiums',
    name: 'Digital Podiums',
    slug: 'digital-podiums',
    tagline: 'Black & White Digital Podiums with 60W Audio, Gooseneck & Wireless Mics',
    description: 'Ready-stock Black and White Digital Podiums featuring dual gooseneck microphones, 2 wireless handheld mics, built-in 60W audio output, MP3/USB/SD/AUX control panel, and 580×420×1100 mm chassis (29 kg).',
    heroImage: '/images/real-stock/digital-podium-black.jpg',
    features: ['Black & White Finish Variants', 'Dual Gooseneck + 2 Wireless Mics', '60W Audio Output (100W Consumed)', 'MP3 / USB / SD / AUX Control Panel', '580 × 420 × 1100 mm · 29 kg Build']
  },
  {
    id: 'conference-systems',
    name: 'Video Conferencing & Conference Systems',
    slug: 'conference-systems',
    tagline: 'Tenveo TEVO-VA3000 / TEVO-VA3000E & BETERVA BE-2300 Series',
    description: 'All-in-one Tenveo TEVO-VA3000 / TEVO-VA3000E HD 1080p 10X Zoom video conferencing kits with speakerphone & expansion mics, plus BETERVA BE-2300 Chairman & Delegate audio units.',
    heroImage: '/images/real-stock/tenveo-va3000e.jpg',
    features: ['Tenveo TEVO-VA3000 / TEVO-VA3000E Kit', '10X Lossless Zoom PTZ & 1080p @ 30fps', 'Speakerphone, Bluetooth & Expansion Mics', 'Zoom / Teams / WebEx / Polycom Ready', 'BETERVA BE-2300 Chairman & Delegate Units']
  },
  {
    id: 'teleprompters',
    name: 'Teleprompters (Stage & Floor Series)',
    slug: 'teleprompters',
    tagline: 'Stage Monitor / Floor Captioner Series: TP27 to TP100 (27"–100")',
    description: 'Professional Stage Monitor / Floor Captioner teleprompters from 27-inch to 100-inch (TP27, TP32, TP43, TP55, TP65, TP75, TP85, TP100) with 1920×1080 Full HD panels, foot pedal, remote, and HDMI/SDI/Wireless inputs.',
    heroImage: '/images/products/product_2.jpg',
    features: ['Models: TP27, TP32, TP43, TP55, TP65, TP75, TP85, TP100', '1920×1080 Full HD Resolution Panels', 'Stage Monitor / Floor Captioner Style', 'Foot Pedal & Wireless Remote Control', 'HDMI / SDI / Wireless Video Support']
  },
  {
    id: 'audio-equipment',
    name: 'Audio Equipment',
    slug: 'audio-equipment',
    tagline: 'CMX EA-120 / EA-240A Amplifiers, Wireless Mics & Acoustic PA Systems',
    description: 'Commercial PA mixer amplifiers (CMX EA Series), dual-channel UHF wireless microphones, wired podium/conference mics, and portable classroom sound systems.',
    heroImage: '/images/real-stock/cmx-ea-amplifier.png',
    features: ['CMX Audio EA-120 / EA-240A Amplifiers', 'UHF Dual-Channel Wireless Mics', 'Wired Gooseneck & Vocal Mics', '100V/70V & 4–16Ω Zone Support', 'USB, Bluetooth & Aux Playback']
  },
  {
    id: 'projector-mounting-kits',
    name: 'Projector Mounting Kits',
    slug: 'projector-mounting-kits',
    tagline: 'Heavy-Duty Ceiling Brackets, Telescopic Poles & Wall Mounts',
    description: 'Commercial cold-rolled steel universal ceiling mounts, telescopic extension drops, and short-throw wall brackets with concealed cable routing.',
    heroImage: '/images/real-stock/projector-ceiling-mount.jpg',
    features: ['Universal 4-Arm Spider Plate', 'Telescopic Height Adjustment', '360° Swivel & +/-15° Tilt Alignment', 'Concealed Internal Cable Routing', 'Heavy-Duty Steel Load Support']
  }
];

export const BUSINESS_PARTNERS: BusinessPartner[] = [
  {
    id: 'ingcreen',
    name: 'Ingcreen Interactive Displays',
    origin: 'Authorized Distributor',
    specialty: '4K Interactive LED Flat Panels & Digital Standees for Pakistan',
    shortCode: 'INGCREEN'
  },
  {
    id: 'sonnoc',
    name: 'Sonnoc Laser Projectors',
    origin: 'Authorized Dealer',
    specialty: 'High-Brightness Laser Multimedia & Auditorium Projectors',
    shortCode: 'SONNOC'
  },
  {
    id: 'mitsubishi',
    name: 'Mitsubishi Electric Japan',
    origin: 'Japan',
    specialty: '8000 Series High-Lumen Data & Video Projectors',
    shortCode: 'MITSUBISHI'
  },
  {
    id: 'casio',
    name: 'CASIO Computer Ltd Japan',
    origin: 'Japan',
    specialty: 'Lamp-Free Laser & LED Multimedia Projectors',
    shortCode: 'CASIO'
  },
  {
    id: 'tenveo',
    name: 'Tenveo Video Conference Systems',
    origin: 'International',
    specialty: 'TEVO-VA3000 All-in-One PTZ Video & Audio Kits',
    shortCode: 'TENVEO'
  },
  {
    id: 'beterva',
    name: 'Beterva Audio Visual Company',
    origin: 'International',
    specialty: 'BE-2300 Audio Conference Discussion Systems',
    shortCode: 'BETERVA'
  },
  {
    id: 'qomo',
    name: 'QOMO International USA',
    origin: 'United States',
    specialty: 'Interactive Displays, Document Cameras & EdTech',
    shortCode: 'QOMO'
  },
  {
    id: 'cmx',
    name: 'CMX Audio',
    origin: 'International',
    specialty: 'PA Equipment, Sound Systems, Amplifiers, Mics & Speakers',
    shortCode: 'CMX AUDIO'
  },
  {
    id: 'dahua',
    name: 'Dahua Cables & AV Accessories',
    origin: 'Connectivity',
    specialty: 'High-Speed 4K Dahua (Dauha) HDMI Cables & Pro Interconnects',
    shortCode: 'DAHUA'
  },
  {
    id: 'huangsheng',
    name: 'Shaoguan Huangsheng Audio / King Prompter',
    origin: 'International',
    specialty: 'Stage Monitor & Floor Captioner Teleprompters (TP27–TP100)',
    shortCode: 'TP SERIES'
  }
];

export const PRODUCTS: Product[] = [
  // =========================================================================
  // PRIORITY 1: INTERACTIVE LED DISPLAYS
  // =========================================================================
  {
    id: 'interactive-led-55-65',
    name: 'Interactive LED Display (55" & 65")',
    category: 'interactive-led-displays',
    categoryLabel: 'Interactive LED Displays',
    tagline: '4K Smart Touch Screen · Ingcreen / QOMO Distributor Series',
    modelNumber: 'KAV-IFP-55 / 65',
    brand: 'Ingcreen / Kohinoor / QOMO',
    availableSizes: ['55"', '65"'],
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Simple, high-clarity 55-inch and 65-inch 4K interactive LED touch displays for smart classrooms and corporate rooms. Contact Kohinoor AV—distributor of Interactive LED and Ingcreen panels in Pakistan—for best interactive LED prices in Pakistan.',
    image: '/images/products/product_6.jpg',
    fallbackImage: '/images/products/product_7.jpg',
    gallery: ['/images/products/product_6.jpg', '/images/products/product_7.jpg'],
    keyFeatures: [
      'Available Sizes: 55-Inch and 65-Inch Diagonal 4K IPS Panels',
      '20-Point High-Precision Multi-Touch Writing with Dual Stylus Pens',
      'Dual OS: Android 13 Built-In + Optional Intel Core Windows OPS PC',
      '4mm Anti-Glare, Anti-Scratch Mohs-7 Tempered Safety Glass',
      '4-Way Wireless Screen Sharing for Laptops, iOS & Android Devices'
    ],
    specs: {
      'Available Sizes': '55" (121 × 68 cm active) & 65" (143 × 80 cm active)',
      'Resolution': '3840 × 2160 4K Ultra HD @ 60Hz',
      'Touch Points': '20-Point Infrared Multi-Touch (< 5ms response)',
      'Brightness': '400 cd/m² High-Luminance Commercial IPS',
      'Audio': '2 × 20W Front-Facing Integrated Stereo Speakers',
      'Connectivity': '3× HDMI, USB 3.0, Touch USB, Type-C, RJ-45 LAN, Audio Out'
    },
    applications: [
      'School & College Smart Classrooms',
      'Faculty Briefing & Seminar Rooms',
      'Huddle & Executive Meeting Spaces'
    ]
  },
  {
    id: 'interactive-led-75-85-86',
    name: 'Interactive LED Display (75", 85" & 86")',
    category: 'interactive-led-displays',
    categoryLabel: 'Interactive LED Displays',
    tagline: 'University Standard 4K Smart Board · Authorized Pakistan Distributor',
    modelNumber: 'KAV-IFP-75 / 85 / 86',
    brand: 'Ingcreen / Kohinoor / QOMO',
    availableSizes: ['75"', '85"', '86"'],
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Widely deployed 75", 85", and 86" interactive flat panels across Pakistani universities and boardrooms. Inquire for interactive LED screen prices in Pakistan, Ingcreen distributor supply, and mobile trolley packages.',
    image: '/images/products/product_7.jpg',
    fallbackImage: '/images/products/product_6.jpg',
    gallery: ['/images/products/product_7.jpg', '/images/products/product_6.jpg'],
    keyFeatures: [
      'Available Sizes: 75", 85", and 86" Commercial 4K UHD Displays',
      'Built-in Smart Whiteboard Software with QR Code Note Export',
      'Dual OS Switching: Built-in Android 13 + Pluggable Windows OPS Slot',
      'Supports Heavy-Duty Dual-Column Mobile Trolley Cart with Lockable Wheels',
      'Front Access Ports: HDMI, USB 3.0, Touch USB, and USB Type-C'
    ],
    specs: {
      'Available Sizes': '75", 85", and 86" Diagonal',
      'Resolution': '3840 × 2160 True 4K Ultra HD',
      'Glass': '4mm Anti-Glare Tempered Glass',
      'Touch Accuracy': '±1mm with Zero-Lag Ink Rendering',
      'Operating System': 'Android 13 + Windows 11 Pro OPS Support',
      'Mounting': 'Standard Heavy-Duty Wall Bracket or Mobile Floor Cart'
    },
    applications: [
      'University Lecture Halls',
      'Corporate Executive Boardrooms',
      'Medical & Engineering Teaching Labs'
    ]
  },
  {
    id: 'interactive-led-98-110',
    name: 'Interactive LED Display (98" & 110")',
    category: 'interactive-led-displays',
    categoryLabel: 'Interactive LED Displays',
    tagline: 'Auditorium & Command Center 4K Touch Panel',
    modelNumber: 'KAV-IFP-98 / 110',
    brand: 'Ingcreen / Kohinoor Commercial',
    availableSizes: ['98"', '110"'],
    stockStatus: 'Institutional Supply · Islamabad',
    description: 'Ultra-large 98-inch and 110-inch interactive LED screens for conference halls, ministries, and university amphitheaters. Request best interactive LED prices in Pakistan from our Islamabad head office.',
    image: '/images/products/product_6.jpg',
    fallbackImage: '/images/products/product_7.jpg',
    gallery: ['/images/products/product_6.jpg', '/images/products/product_7.jpg'],
    keyFeatures: [
      'Massive 98-Inch and 110-Inch Uninterrupted 4K Touch Panels',
      '178° Wide Viewing Angle Ideal for Tiered Auditoriums',
      '20-Point Touch Interaction with Palm Rejection & Dual-Color Stylus',
      'Reinforced Aluminum Bezel & Commercial 24/7 Duty Cycle Rating',
      'Seamless Video Conferencing Ready (Tenveo TEVO-VA3000 Sync)'
    ],
    specs: {
      'Available Sizes': '98" (216 × 122 cm) & 110" (243 × 137 cm)',
      'Resolution': '3840 × 2160 4K Ultra HD',
      'Contrast Ratio': '4000:1 High Dynamic Contrast',
      'Speakers': 'Integrated Front Soundbar Audio Dispersion',
      'OS Support': 'Android Embedded + Intel i5/i7 OPS Windows Module'
    },
    applications: [
      'Grand Auditoriums & Convocation Centers',
      'National Command & Operations Rooms',
      'Ministry & Executive Cabinet Boardrooms'
    ]
  },
  {
    id: 'digital-standee-kiosk',
    name: 'Floor-Standing Digital Standee (43" & 55")',
    category: 'interactive-led-displays',
    categoryLabel: 'Interactive LED Displays',
    subType: 'Digital Standee & Signage',
    tagline: 'Commercial Floor Signage Kiosk · Islamabad & Pakistan Dealer',
    modelNumber: 'KAV-STANDEE-43 / 55',
    brand: 'Kohinoor / Ingcreen Commercial',
    availableSizes: ['43"', '55"', 'Touch / Non-Touch'],
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Commercial floor-standing digital standee for university corridors, hospitals, banks, and corporate lobbies. Trusted digital standee dealer in Pakistan & Islamabad—inquire on WhatsApp for latest digital standee price in Pakistan.',
    image: '/images/products/product_1.jpg',
    fallbackImage: '/images/products/product_6.jpg',
    gallery: ['/images/products/product_1.jpg'],
    keyFeatures: [
      'Slim Floor-Standing Aluminum & Tempered Glass Enclosure',
      'Portrait Full HD / 4K Bright Commercial Signage Panel',
      'USB Plug-and-Play, Wi-Fi & Android Content Scheduling Support',
      'Available in Non-Touch Information Display & Interactive Touch Editions'
    ],
    specs: {
      'Screen Sizes': '43" and 55" Vertical Portrait',
      'Installation': 'Free-Standing Heavy Weighted Steel Floor Base',
      'Playback': 'USB Auto-Loop, Wi-Fi LAN Signage CMS, HDMI Input',
      'Supply': 'Digital Standee Dealer in Islamabad & Nationwide Pakistan'
    },
    applications: [
      'University Campuses & Notice Boards',
      'Corporate Lobbies & Banks',
      'Hotels, Hospitals & Exhibitions'
    ]
  },

  // =========================================================================
  // PRIORITY 2: MULTIMEDIA PROJECTORS (ACTUAL READY-STOCK MODELS)
  // =========================================================================
  {
    id: 'mitsubishi-8000-series-projector',
    name: 'Mitsubishi 8000 Series Projector',
    category: 'multimedia-projectors',
    categoryLabel: 'Multimedia Projectors',
    tagline: '7,300–8,500 ANSI Lumens · Dual-Lamp · UD8900U / UD8850U / WD8700U / XD8600U',
    modelNumber: 'UD8900U / UD8850U / WD8700U / XD8600U',
    brand: 'Mitsubishi Electric Japan',
    availableSizes: ['White Finish', 'Black (BL) Finish'],
    stockStatus: 'Ready Stock · Islamabad',
    description: 'High-brightness dual-lamp auditorium projectors by Mitsubishi Electric Japan (7,300–8,500 ANSI lumens, 2800:1 contrast). Supplied by Kohinoor AV, a trusted projector dealer in Islamabad—contact us for projector price in Pakistan.',
    image: '/images/real-stock/mitsubishi-ud8900u.jpg',
    fallbackImage: '/images/real-stock/casio-xj-s400un.jpg',
    gallery: ['/images/real-stock/mitsubishi-ud8900u.jpg'],
    keyFeatures: [
      'Models Stocked: UD8900U, UD8850U, WD8700U & XD8600U in White & Black (BL)',
      'High Output 7,300 to 8,500 ANSI Lumens with 2800:1 High Contrast Ratio',
      'Redundant Dual-Lamp System prevents interruption during live events',
      'Supports 5 Optional Interchangeable Lenses with Motorized Lens Shift',
      'WUXGA (1920×1200), WXGA (1280×800) & XGA (1024×768) High-Clarity Optics'
    ],
    specs: {
      'Manufacturer': 'Mitsubishi Electric Japan',
      'Models Available': 'UD8900U, UD8850U, WD8700U, XD8600U (White & Black BL)',
      'Brightness': '7,300 – 8,500 ANSI Lumens',
      'Contrast Ratio': '2800:1',
      'Lamp Architecture': 'Dual-Lamp Failover System (Standard / Single-Lamp Relay)',
      'Lens Options': 'Optional Short, Standard, Long & Ultra-Long Throw Lenses',
      'Connectivity': 'HDMI, DVI-D, 5-BNC, VGA D-Sub, RJ-45 LAN, RS-232C'
    },
    applications: [
      'Large University Auditoriums & Amphitheaters',
      'Government & Ministry Conference Halls',
      'Long-Throw Convention & Convocation Stages'
    ]
  },
  {
    id: 'casio-xj-s400un-projector',
    name: 'Casio XJ-S400UN Laser Projector',
    category: 'multimedia-projectors',
    categoryLabel: 'Multimedia Projectors',
    tagline: '4,000 ANSI Lumens · WUXGA Real · Laser & LED Hybrid · 1.7x Optical Zoom',
    modelNumber: 'CASIO XJ-S400UN',
    brand: 'CASIO Computer Ltd Japan',
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Genuine Casio Superior Series XJ-S400UN Mercury-Free Laser & LED R-Hybrid projector delivering 4,000 ANSI lumens and WUXGA (1920 × 1200) clarity with 20,000-hour life. Contact our Islamabad dealership for laser projector price in Pakistan (Casio & Sonnoc range).',
    image: '/images/real-stock/casio-xj-s400un.jpg',
    fallbackImage: '/images/real-stock/casio-xj-v100w.jpg',
    gallery: ['/images/real-stock/casio-xj-s400un.jpg', '/images/real-stock/casio-xj-v100w.jpg'],
    keyFeatures: [
      '4,000 ANSI Lumens high brightness engineered for lit classrooms',
      'WUXGA Real (1920 × 1200) widescreen ultra-crisp resolution',
      'Laser & LED R-Hybrid Light Source (20,000 hours life, 100% Mercury Free)',
      'Flexible 1.7x Optical Zoom Lens with Vertical Lens Shift & Keystone',
      'Instant 5-second power-on & shutdown with network RJ-45 & Wireless support'
    ],
    specs: {
      'Manufacturer': 'CASIO Computer Ltd Japan',
      'Model Number': 'XJ-S400UN (Superior Series)',
      'Brightness': '4,000 ANSI Lumens',
      'Native Resolution': 'WUXGA Real (1920 × 1200, 16:10)',
      'Light Source': 'Laser & LED R-Hybrid (20,000 Hours, Mercury Free)',
      'Optical Zoom': '1.7x Manual Optical Zoom',
      'Interfaces': '2× HDMI, RGB/VGA, RJ-45 Wired LAN, USB-A, Audio In/Out'
    },
    applications: [
      'Modern Smart University Lecture Rooms',
      'Corporate Executive Boardrooms',
      'High-Duty Continuous Daily Academic Operation'
    ]
  },
  {
    id: 'casio-xj-v100w-projector',
    name: 'Casio XJ-V100W Laser Projector',
    category: 'multimedia-projectors',
    categoryLabel: 'Multimedia Projectors',
    tagline: '3,000 ANSI Lumens · WXGA (1280×800) · 20,000-Hour Light Source · 1.5x Zoom',
    modelNumber: 'CASIO XJ-V100W',
    brand: 'CASIO Computer Ltd Japan',
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Japanese-engineered Casio Core Series widescreen LampFree Laser & LED projector featuring a 1.5x optical zoom lens and 20,000-hour illumination. Also ask our Islamabad team about Sonnoc laser projector price in Pakistan and full classroom kits.',
    image: '/images/real-stock/casio-xj-v100w.jpg',
    fallbackImage: '/images/real-stock/casio-xj-s400un.jpg',
    gallery: ['/images/real-stock/casio-xj-v100w.jpg', '/images/real-stock/casio-xj-s400un.jpg'],
    keyFeatures: [
      '3,000 ANSI Lumens widescreen WXGA (1280 × 800) native clarity',
      'Flexible 1.5x manual optical zoom simplifies existing mount retrofits',
      '20,000-hour Laser & LED hybrid light source eliminates lamp changes',
      'Dust-resistant Japanese chassis ideal for high-uptime classrooms'
    ],
    specs: {
      'Manufacturer': 'CASIO Computer Ltd Japan',
      'Model Number': 'XJ-V100W',
      'Brightness': '3,000 ANSI Lumens',
      'Native Resolution': 'WXGA (1280 × 800), 16:10',
      'Optical Zoom': '1.5x Manual Optical Zoom',
      'Light Source Life': 'Up to 20,000 Hours (Mercury Free)',
      'Inputs': 'HDMI Type-A, VGA Mini D-Sub 15-pin, RS-232C, Audio Out'
    },
    applications: [
      'School & College Classrooms',
      'Corporate Training Rooms',
      'Retrofit Ceiling Mount Installations'
    ]
  },

  // =========================================================================
  // PRIORITY 3: PROJECTION SCREENS (WALL-MOUNTED + PORTABLE TRIPOD + MOTORIZED)
  // =========================================================================
  {
    id: 'wall-mounted-projection-screen',
    name: 'Wall-Mounted Projection Screen',
    category: 'projection-screens',
    categoryLabel: 'Projection Screens',
    subType: 'Wall-Mounted Screen',
    tagline: 'Auto-Locking Wall & Ceiling Pull-Down Matte White Screen (6×6 to 12×9 ft)',
    modelNumber: 'KAV-SCR-WALL',
    availableSizes: ['6 × 6 ft', '8 × 6 ft', '10 × 8 ft', '12 × 9 ft'],
    stockStatus: 'Ready Stock · Multiple Sizes',
    description: 'Heavy-duty octagonal white steel housing engineered for flush wall or ceiling installation in classrooms and corporate rooms. Built with a reliable slow-retract auto-locking ratchet roller allowing stops at any height interval.',
    image: '/images/real-stock/wall-screen-clean.jpg',
    fallbackImage: '/images/real-stock/tripod-screen.jpg',
    gallery: ['/images/real-stock/wall-screen-clean.jpg'],
    keyFeatures: [
      'Available Sizes: 6 × 6 ft, 8 × 6 ft, 10 × 8 ft, and 12 × 9 ft',
      'Smooth auto-locking spring mechanism holds securely at any drop level',
      'Universal dual wall/ceiling end-cap brackets for concrete or gypsum',
      '4-side black framing border maximizes perceived projector contrast'
    ],
    specs: {
      'Screen Type': 'Wall-Mounted / Ceiling Manual Pull-Down',
      'Available Sizes': '6 × 6, 8 × 6, 10 × 8, 12 × 9 ft',
      'Fabric Surface': 'Anti-Curl Matte White Fiber Screen (1.1 Gain)',
      'Viewing Angle': '160° Wide Viewing Field',
      'Casing': 'Powder-Coated White Heavy-Gauge Steel'
    },
    applications: [
      'Permanent University & School Classrooms',
      'Corporate Meeting Rooms',
      'Institutional Seminar Halls'
    ]
  },
  {
    id: 'tripod-stand-projection-screen',
    name: 'Tripod Projection Screen',
    category: 'projection-screens',
    categoryLabel: 'Projection Screens',
    subType: 'Portable Tripod / Stand Screen',
    tagline: 'Folding Heavy-Duty Tripod Stand · Matte White · 6×6 to 10×8 ft',
    modelNumber: 'KAV-SCR-TRIPOD',
    availableSizes: ['6 × 6 ft', '8 × 6 ft', '10 × 8 ft'],
    stockStatus: 'Ready Stock · Multiple Sizes',
    description: 'Portable heavy-duty Tripod Projection Screen for mobile presentations, classrooms, and seminars. Inquire for latest projection screen prices in Pakistan across Wall-Mounted, Tripod, and Motorized formats.',
    image: '/images/real-stock/tripod-screen.jpg',
    fallbackImage: '/images/products/product_15.jpg',
    gallery: ['/images/real-stock/tripod-screen.jpg', '/images/products/product_15.jpg'],
    keyFeatures: [
      'Available Sizes: 6 × 6 ft, 8 × 6 ft, and 10 × 8 ft',
      '1.1 Gain matte white fiberglass vinyl fabric with black masking borders',
      '160-degree wide viewing field for crisp multi-angle audience visibility',
      'Reinforced folding steel tripod legs with quick cam-lock height adjuster'
    ],
    specs: {
      'Screen Type': 'Portable Tripod / Floor Stand',
      'Standard Sizes': '6 × 6 ft, 8 × 6 ft, 10 × 8 ft',
      'Fabric Surface': 'Matte White with Black Lightproof Backing',
      'Viewing Angle': '160° Wide Viewing Angle',
      'Optical Gain': '1.1 Gain'
    },
    applications: [
      'Mobile Classroom & Training Lectures',
      'Off-Site Corporate Seminars',
      'Multi-Room Campus Presentations'
    ]
  },
  {
    id: 'electric-motorized-projection-screen',
    name: 'Motorized Projection Screen',
    category: 'projection-screens',
    categoryLabel: 'Projection Screens',
    subType: 'Electric Motorized Screen',
    tagline: 'Silent Tubular Motor with RF Wireless Remote & Wall Switch (Up to 13×10 ft)',
    modelNumber: 'KAV-SCR-MOTOR',
    availableSizes: ['6 × 6 ft', '8 × 6 ft', '10 × 8 ft', '12 × 9 ft', '13 × 10 ft'],
    stockStatus: 'Ready Stock · Full Size Range',
    description: 'Executive electric motorized projection screen powered by a quiet tubular motor with wireless RF remote control and wired wall control box. Covers every institutional dimension from 6 × 6 ft seminar rooms up to grand 13 × 10 ft auditorium stages.',
    image: '/images/real-stock/wall-screen-clean.jpg',
    fallbackImage: '/images/real-stock/tripod-screen.jpg',
    gallery: ['/images/real-stock/wall-screen-clean.jpg'],
    keyFeatures: [
      'Complete Size Lineup: 6 × 6, 8 × 6, 10 × 8, 12 × 9, and 13 × 10 ft',
      'Included wireless RF remote control + wired wall up/stop/down switch',
      'Whisper-quiet synchronized tubular motor with preset limit stops',
      'Seamless flame-retardant & mildew-resistant matte white surface'
    ],
    specs: {
      'Screen Type': 'Electric Motorized Ceiling / Wall Drop',
      'Available Sizes': '6 × 6, 8 × 6, 10 × 8, 12 × 9, 13 × 10 ft',
      'Control': 'RF Wireless Remote + Wired Wall Switch Box',
      'Power': '220–240V AC 50Hz'
    },
    applications: [
      'Grand Auditoriums & Convocation Halls',
      'Executive Boardrooms',
      'Council & Parliamentary Chambers'
    ]
  },

  // =========================================================================
  // PRIORITY 4: DIGITAL PODIUMS (BLACK & WHITE VARIANTS)
  // =========================================================================
  {
    id: 'black-digital-podium',
    name: 'Black Digital Podium',
    category: 'digital-podiums',
    categoryLabel: 'Digital Podiums',
    subType: 'Black Finish Variant',
    tagline: 'Sleek Black Finish · Dual Gooseneck + 2 Wireless Mics · 60W Output · 29 kg',
    modelNumber: 'KAV-DP-BLK-60W',
    availableSizes: ['Black Finish', '580 × 420 × 1100 mm'],
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Sleek Black Digital Podium with dual gooseneck microphones, 2 wireless handheld mics, 60W audio output (100W consumed), and MP3/USB/SD/AUX console (580 × 420 × 1100 mm, 29 kg). One of Pakistan’s leading digital podium dealers—contact us for latest digital podium prices in Pakistan.',
    image: '/images/real-stock/digital-podium-black.jpg',
    fallbackImage: '/images/products/product_13.jpg',
    gallery: [
      '/images/real-stock/digital-podium-black.jpg',
      '/images/products/product_13.jpg'
    ],
    keyFeatures: [
      'Dual Gooseneck Mic & Reading Lamp + 2 Wireless Handheld Microphones',
      'High-Performance 60W Audio Output (100W Total Power Consumption)',
      'Built-in MP3 / USB / SD Card / AUX Audio Control Console',
      'Dimensions: 580 × 420 × 1100 mm with Solid 29 kg Stable Build Weight',
      'Front Column Acoustic Speakers deliver crisp room speech coverage'
    ],
    specs: {
      'Variant': 'Black Digital Podium',
      'Dimensions': '580 × 420 × 1100 mm',
      'Weight': '29 kg Solid Chassis',
      'Audio Output / Power': '60W High-Performance Audio Output (100W Consumed)',
      'Microphones Included': 'Dual Gooseneck Setup + 2 Wireless Handheld Microphones',
      'Control Panel': 'Built-in MP3 / USB / SD Card / AUX Inputs & Tone Mixer',
      'Power Supply': 'AC 220–240V 50/60Hz'
    },
    applications: [
      'University Classrooms & Lecture Halls',
      'Corporate Seminar & Briefing Rooms',
      'Auditoriums & Ceremonial Halls'
    ]
  },
  {
    id: 'white-digital-podium',
    name: 'White Digital Podium',
    category: 'digital-podiums',
    categoryLabel: 'Digital Podiums',
    subType: 'White Finish Variant',
    tagline: 'Architectural White Finish · Integrated Touch / Audio Control · 580×420×1100 mm',
    modelNumber: 'KAV-DP-WHT-60W',
    availableSizes: ['White Finish', 'Interactive & Audio Editions'],
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Clean architectural White Digital Podium with dual gooseneck mics, 2 wireless handheld mics, 60W internal audio system, and MP3/USB/SD/AUX inputs. Request digital podium prices in Pakistan directly from our Islamabad showroom.',
    image: '/images/products/product_9.jpg',
    fallbackImage: '/images/products/product_10.jpg',
    gallery: [
      '/images/products/product_9.jpg',
      '/images/products/product_10.jpg',
      '/images/products/product_8.jpg'
    ],
    keyFeatures: [
      'Architectural White Finish complementing modern campuses & boardrooms',
      'Available in Audio Podium (60W / 29 kg) & Interactive Touch Monitor configurations',
      'Dual Gooseneck Mic Support + 2 Wireless Handheld Microphones',
      'Built-in MP3 / USB / SD / AUX media panel + laptop HDMI/VGA interface'
    ],
    specs: {
      'Variant': 'White Digital Podium',
      'Dimensions': '580 × 420 × 1100 mm (Audio Series) / Custom Touch Rostrum',
      'Weight': '29 kg (Audio Series)',
      'Audio System': '60W Audio Output (100W Power Consumption)',
      'Microphones': 'Dual Gooseneck + 2 Wireless Handheld Microphones',
      'Media Panel': 'MP3 / USB / SD / AUX Control Panel & Display Output'
    },
    applications: [
      'Modern Bright University Halls',
      'Medical Colleges & Hospital Auditoriums',
      'Executive Research Briefings'
    ]
  },
  {
    id: 'executive-presentation-podium-43',
    name: 'Executive 43" Digital Podium',
    category: 'digital-podiums',
    categoryLabel: 'Digital Podiums',
    subType: 'Executive Touch Podium',
    tagline: 'Large-Format 43" 4K Interactive Touch Presentation Podium (NUST / NCAI)',
    modelNumber: 'KAV-NCAI-43',
    stockStatus: 'Reference Deployment Model',
    description: 'The flagship 43-inch interactive presentation rostrum deployed by Kohinoor Audio Visual at premier national universities including the National Centre of Artificial Intelligence (NCAI) at NUST Islamabad.',
    image: '/images/products/product_8.jpg',
    fallbackImage: '/images/products/product_9.jpg',
    gallery: ['/images/products/product_8.jpg', '/images/products/product_9.jpg', '/images/products/product_10.jpg'],
    keyFeatures: [
      'Expansive 43-Inch 4K UHD 20-Point Capacitive Touch Lectern Display',
      'Customizable Front Institutional Crest / University Branding Panel',
      'Full compatibility with Windows, Linux, and macOS presentation laptops',
      'Dual-screen synchronized output to auditorium LEDs or projectors'
    ],
    specs: {
      'Display Size': '43-Inch Commercial IPS Touch Screen',
      'Resolution': '3840 × 2160 4K Ultra HD',
      'Client Reference': 'NCAI / NUST Sector H-12 Islamabad',
      'Power Rating': '100–240V AC 50/60Hz'
    },
    applications: [
      'University Research Symposiums',
      'Executive Town Halls',
      'National Conference Stages'
    ]
  },

  // =========================================================================
  // PRIORITY 5A: VIDEO CONFERENCING SYSTEMS (TENVEO TEVO-VA3000 / TEVO-VA3000E)
  // & BETERVA BE-2300 DISCUSSION SERIES
  // =========================================================================
  {
    id: 'tenveo-va3000e-conference-system',
    name: 'Tenveo Video Conference System',
    category: 'conference-systems',
    categoryLabel: 'Video Conferencing & Conference Systems',
    subType: 'All-in-One Video Conferencing',
    tagline: 'TEVO-VA3000 / TEVO-VA3000E · 10X Zoom PTZ · Speakerphone + Expansion Mics',
    modelNumber: 'TEVO-VA3000 / TEVO-VA3000E',
    brand: 'Tenveo',
    availableSizes: ['TEVO-VA3000 Group', 'TEVO-VA3000E (+2 Expansion Mics)'],
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Best video conference solution in Pakistan for boardrooms up to 25 people. Tenveo TEVO-VA3000 / VA3000E combines a 10X lossless optical zoom 1080p PTZ camera (350° pan, 90° tilt), speakerphone, hub, IR remote & optional 2 expansion mics. Contact us for Tenveo video conference price in Pakistan.',
    image: '/images/real-stock/tenveo-va3000e.jpg',
    fallbackImage: '/images/real-stock/tenveo-va3000.jpg',
    gallery: ['/images/real-stock/tenveo-va3000e.jpg', '/images/real-stock/tenveo-va3000.jpg'],
    keyFeatures: [
      '10X Lossless Optical Zoom PTZ Camera with HD 1080p @ 30fps video clarity',
      '51.3° Wide Field of View with 350° smooth pan & 90° tilt motorization',
      'Full-duplex Speakerphone + Connection Hub + IR Remote Control included',
      'Bluetooth & USB plug-and-play; TEVO-VA3000E adds 2 wired Expansion Mics',
      'Seamless compatibility with Zoom, Microsoft Teams, Cisco WebEx & Polycom (up to 25 people)'
    ],
    specs: {
      'Manufacturer / Model': 'Tenveo TEVO-VA3000 / TEVO-VA3000E Group System',
      'Camera & Zoom': '10X Lossless Optical Zoom PTZ · HD 1080p @ 30fps',
      'Field of View & Movement': '51.3° FOV · 350° Horizontal Pan · 90° Vertical Tilt',
      'Audio Architecture': 'Full-Duplex Speakerphone + Optional 2 Expansion Mics (VA3000E)',
      'Connectivity': 'USB Plug-and-Play (via Hub) & Bluetooth + IR Remote Control',
      'Room Capacity': 'Medium-to-Large Conference Rooms (Up to 25 Participants)',
      'Platform Compatibility': 'Zoom, Microsoft Teams, Cisco WebEx, Polycom, Google Meet'
    },
    applications: [
      'Corporate Boardrooms & Executive Suites',
      'Hybrid University Classrooms & Tele-Teaching',
      'Government & Diplomatic Video Conferencing'
    ]
  },
  {
    id: 'beterva-be2300-chairman-unit',
    name: 'Audio Conference Chairman Unit',
    category: 'conference-systems',
    categoryLabel: 'Video Conferencing & Conference Systems',
    subType: 'Chairman Discussion Unit',
    tagline: 'BETERVA BE-2300C · Priority Override Control & Red-Ring Condenser Mic',
    modelNumber: 'BE-2300C',
    brand: 'Beterva Audio Visual Company',
    stockStatus: 'Authorized Partner · Islamabad',
    description: 'Official BETERVA BE-2300 Audio Conference Chairman Unit with Priority Override mute button. Kohinoor AV is a leading audio conference supplier in Pakistan—contact us for audio conference price in Pakistan.',
    image: '/images/products/product_17.jpg',
    fallbackImage: '/images/products/product_11.jpg',
    gallery: ['/images/products/product_17.jpg', '/images/products/product_16.jpg', '/images/products/product_3.jpg'],
    keyFeatures: [
      'Dedicated Chairman Priority button overrides & silences active delegate units',
      'Unidirectional electret condenser microphone with red LED speaking ring',
      'Built-in high-fidelity loudspeaker automatically mutes when mic activates',
      'Independent rotary speaker/headphone volume knob + 3.5mm earphone & lapel jacks',
      'Integrated 2.1m 8-pin DIN T-shape daisy-chain cable; zero mobile RF buzz'
    ],
    specs: {
      'Manufacturer': 'Beterva Audio Visual Company',
      'Model': 'BE-2300C (Chairman Unit)',
      'Microphone Type': 'Unidirectional Condenser Gooseneck with Red Ring Indicator',
      'Priority Control': 'Instant Delegate Override Button with Chime Alert',
      'Built-in Audio': 'Auto-Muting Desk Monitor Speaker + 3.5mm Earphone Jack',
      'Power & Connection': 'DC 24V (Supplied by Central Controller via 8P-DIN Cable)'
    },
    applications: [
      'Government & Ministry Council Chambers',
      'University Senate & Syndicate Boardrooms',
      'Corporate Board of Directors Rooms'
    ]
  },
  {
    id: 'beterva-be2300-delegate-unit',
    name: 'Audio Conference Delegate Unit',
    category: 'conference-systems',
    categoryLabel: 'Video Conferencing & Conference Systems',
    subType: 'Delegate Discussion Unit',
    tagline: 'BETERVA BE-2300D · Synchronized Tabletop Conference Mic & Auto-Mute Speaker',
    modelNumber: 'BE-2300D',
    brand: 'Beterva Audio Visual Company',
    stockStatus: 'Authorized Partner · Islamabad',
    description: 'Official BETERVA BE-2300 Series Delegate Unit (BE-2300D). Engineered for structured participant engagement with green active-status LED, red gooseneck speaking ring, auto-muting internal monitor speaker, and side earphone monitoring jack.',
    image: '/images/products/product_16.jpg',
    fallbackImage: '/images/products/product_11.jpg',
    gallery: ['/images/products/product_16.jpg', '/images/products/product_17.jpg', '/images/products/product_3.jpg'],
    keyFeatures: [
      'Push-to-talk speech control with green status indicator & red gooseneck ring',
      'Built-in internal loudspeaker automatically mutes when delegate mic is live',
      'Side 3.5mm headphone & external microphone input jacks with volume knob',
      'Expandable daisy-chain topology using 8-pin DIN shielded cable',
      'High immunity to mobile phone & GSM RF electromagnetic interference'
    ],
    specs: {
      'Manufacturer': 'Beterva Audio Visual Company',
      'Model': 'BE-2300D (Delegate Unit)',
      'Microphone Type': 'Unidirectional Condenser Gooseneck',
      'Indicators': 'Red Gooseneck Working Ring + Green Desk Status LED',
      'Audio Jacks': '3.5mm Earphone Output & 3.5mm External Mic Input',
      'Cabling': '2.1m 8-Pin T-Type Daisy-Chain Connection'
    },
    applications: [
      'Parliamentary & Municipal Assembly Desks',
      'University Academic Councils',
      'International Summit Meeting Tables'
    ]
  },
  {
    id: 'beterva-be2300-central-control-unit',
    name: 'Audio Conference Central Unit',
    category: 'conference-systems',
    categoryLabel: 'Video Conferencing & Conference Systems',
    subType: 'Central Control Unit',
    tagline: 'BETERVA BE-2300M / BE-1000 · Master Processor for 60–120 Units',
    modelNumber: 'BE-2300M / BE-1000',
    brand: 'Beterva Audio Visual Company',
    stockStatus: 'Authorized Partner · Islamabad',
    description: 'The central processing and power hub for BETERVA BE-2300 audio conference installations. Supplies clean 24V DC power to connected Chairman and Delegate microphones and prevents acoustic feedback.',
    image: '/images/products/product_11.jpg',
    fallbackImage: '/images/products/product_17.jpg',
    gallery: ['/images/products/product_11.jpg', '/images/products/product_17.jpg'],
    keyFeatures: [
      'Drives up to 60 microphone units directly (expandable up to 120 units)',
      'Selectable Conference Modes: Free Speech, Limit (1–6 mics), and FIFO',
      'Built-in anti-howling acoustic feedback suppression & EQ tuning',
      '4× 8-Pin DIN trunk terminals for clean Left/Right table loop wiring',
      'Balanced XLR & unbalanced RCA Line Outputs for recording & PA mixers'
    ],
    specs: {
      'Manufacturer': 'Beterva Audio Visual Company',
      'Model': 'BE-2300 Central Controller (BE-1000 Compatible)',
      'Unit Capacity': 'Up to 60–120 Chairman/Delegate Stations',
      'Discussion Modes': 'FREE / FIFO / LIMIT (1, 2, 3, or 6 Active Mics)',
      'Outputs': 'Balanced XLR, RCA Line Out, Monitor Phone Jack',
      'Power Supply': 'AC 220–240V 50/60Hz (Supplies 24V DC to Units)'
    },
    applications: [
      'Central Rack in Executive Boardrooms',
      'Council Chamber AV Control Rooms',
      'Institutional Conference Infrastructure'
    ]
  },

  // =========================================================================
  // PRIORITY 5B: TELEPROMPTERS (STAGE MONITOR / FLOOR CAPTIONER TP27–TP100)
  // =========================================================================
  {
    id: 'stage-teleprompter-tp27-tp32',
    name: 'Stage Teleprompter (27" & 32")',
    category: 'teleprompters',
    categoryLabel: 'Teleprompters (Stage & Floor Series)',
    subType: '27" & 32" Stage Monitor Style',
    tagline: 'TP27 & TP32 · 1920×1080 Full HD · Foot Pedal, Remote & HDMI/SDI/Wireless',
    modelNumber: 'TP27 / TP32',
    brand: 'Shaoguan Huangsheng / King',
    availableSizes: ['27" (TP27)', '32" (TP32)'],
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Low-profile Stage & Floor Teleprompter (27" TP27 & 32" TP32) with 1920×1080 Full HD displays, Foot Pedal, Wireless Remote Control, and HDMI / SDI / Wireless inputs. Contact us for latest teleprompter price in Pakistan.',
    image: '/images/products/product_2.jpg',
    fallbackImage: '/images/products/product_2.jpg',
    gallery: ['/images/products/product_2.jpg'],
    keyFeatures: [
      'Models TP27 (27-inch) & TP32 (32-inch) with 1920 × 1080 Full HD panels',
      'Stage Monitor / Floor Captioner low-profile wedge cabinet blends cleanly on stage',
      'Includes Hands-Free Foot Pedal + Wireless Remote Speed Controller',
      'Supports HDMI, 3G-SDI & Wireless Presenter Script Sync'
    ],
    specs: {
      'Manufacturer': 'Shaoguan Huangsheng / King Prompter',
      'Models': 'TP27 (27") & TP32 (32")',
      'Resolution': '1920 × 1080 Full HD',
      'Enclosure Style': 'Stage Monitor / Floor Captioner Wedge',
      'Controls': 'Foot Pedal & Wireless Remote Control',
      'Video Inputs': 'HDMI, SDI & Wireless Input Support'
    },
    applications: [
      'Auditorium & Convocation Stages',
      'VIP Diplomatic Addresses',
      'Broadcast & E-Learning Sets'
    ]
  },
  {
    id: 'stage-teleprompter-tp43-tp55-tp65',
    name: 'Stage Teleprompter (43", 55" & 65")',
    category: 'teleprompters',
    categoryLabel: 'Teleprompters (Stage & Floor Series)',
    subType: '43"–65" Stage Monitor Series',
    tagline: 'TP43 / TP55 / TP65 · 1920×1080 Full HD · Stage Captioner · Foot Pedal & Remote',
    modelNumber: 'TP43 / TP55 / TP65',
    brand: 'Shaoguan Huangsheng / King',
    availableSizes: ['43" (TP43)', '55" (TP55)', '65" (TP65)'],
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Auditorium Stage Monitor & Floor Captioner teleprompters (43", 55", and 65") with 1920×1080 Full HD clarity, Foot Pedal, Remote Control, and HDMI / SDI / Wireless connectivity. Request teleprompter price in Pakistan on WhatsApp.',
    image: '/images/products/product_2.jpg',
    fallbackImage: '/images/products/product_2.jpg',
    gallery: ['/images/products/product_2.jpg'],
    keyFeatures: [
      'Models TP43 (43"), TP55 (55") & TP65 (65") 1920×1080 Full HD Panels',
      'Wide-angle Stage Monitor / Floor Captioner housing clearly readable under stage lighting',
      'Dual Control Support: Speaker Foot Pedal + Operator Remote Control',
      'Redundant HDMI, 3G-SDI & Wireless signal inputs'
    ],
    specs: {
      'Manufacturer': 'Shaoguan Huangsheng / King Prompter',
      'Models': 'TP43 (43"), TP55 (55"), TP65 (65")',
      'Resolution': '1920 × 1080 Full HD (High-Luminance Anti-Glare)',
      'Enclosure Style': 'Stage Monitor / Floor Captioner',
      'Controls': 'Foot Pedal & Remote Control Included',
      'Inputs': 'HDMI, SDI, Wireless Casting & Mirror Flip'
    },
    applications: [
      'University Convocation Auditoriums',
      'National Keynotes & Conference Stages',
      'Parliamentary & Ceremony Halls'
    ]
  },
  {
    id: 'stage-teleprompter-tp75-tp85-tp100',
    name: 'Stage Teleprompter (75", 85" & 100")',
    category: 'teleprompters',
    categoryLabel: 'Teleprompters (Stage & Floor Series)',
    subType: '75"–100" Grand Hall & Arena Series',
    tagline: 'TP75 / TP85 / TP100 · Long-Throw Full HD Stage Prompting · Foot Pedal & Remote',
    modelNumber: 'TP75 / TP85 / TP100',
    brand: 'Shaoguan Huangsheng / King',
    availableSizes: ['75" (TP75)', '85" (TP85)', '100" (TP100)'],
    stockStatus: 'Institutional Order · Islamabad',
    description: 'Large venue Stage & Floor Teleprompters (75", 85", and 100") for convention arenas and state ceremonies with 1920×1080 Full HD optical clarity, Foot Pedal, Remote Control, and HDMI / SDI / Wireless links.',
    image: '/images/products/product_2.jpg',
    fallbackImage: '/images/products/product_2.jpg',
    gallery: ['/images/products/product_2.jpg'],
    keyFeatures: [
      'Mega-Stage Models: TP75 (75"), TP85 (85") & TP100 (100")',
      'Crisp 1920 × 1080 Full HD display readable across deep arena stages',
      'Stage Monitor / Floor Captioner silhouette keeps camera lines clean',
      'Includes Foot Pedal, Wireless Remote Control & HDMI / SDI / Wireless inputs'
    ],
    specs: {
      'Manufacturer': 'Shaoguan Huangsheng / King Prompter',
      'Models': 'TP75 (75"), TP85 (85"), TP100 (100")',
      'Resolution': '1920 × 1080 Full HD',
      'Style': 'Stage Monitor / Floor Captioner',
      'Controls': 'Foot Pedal & Remote Control',
      'Inputs': 'HDMI, SDI & Wireless Input Support'
    },
    applications: [
      'Mega Convention Halls & Arenas',
      'State VIP Ceremonies',
      'National Broadcast Stage Productions'
    ]
  },

  // =========================================================================
  // SUPPORTING CATEGORY 7: AUDIO EQUIPMENT
  // =========================================================================
  {
    id: 'cmx-ea120-ea240a-amplifier',
    name: 'PA Sound System Amplifier',
    category: 'audio-equipment',
    categoryLabel: 'Audio Equipment',
    subType: 'Audio Amplifiers',
    tagline: 'CMX EA-120 / EA-240A · 120W / 240W 100V & 4–16Ω PA Amplifier',
    modelNumber: 'CMX EA-120 / EA-240A',
    brand: 'CMX Audio',
    stockStatus: 'Authorized Partner · Islamabad',
    description: 'Commercial PA sound system amplifier (120W & 240W) by CMX Audio with USB, FM, and Bluetooth. Leading sound system dealer in Islamabad, Pakistan—inquire for PA Equipment price in Pakistan and amplifier prices.',
    image: '/images/real-stock/cmx-ea-amplifier.png',
    fallbackImage: '/images/products/product_4.jpg',
    gallery: ['/images/real-stock/cmx-ea-amplifier.png'],
    keyFeatures: [
      'Available in 120W (EA-120) and 240W (EA-240A) RMS rated power models',
      'Supports 100V, 70V constant-voltage lines & 4–16Ω low-impedance speakers',
      '3 Microphone inputs (Mic 1 priority override), 2 Aux inputs & Line Out',
      'Built-in MP3 USB/SD player, FM tuner, and Bluetooth streaming',
      'LED level meters with thermal, overload, and short-circuit protection'
    ],
    specs: {
      'Partner': 'CMX Audio',
      'Model': 'EA-120 (120W) / EA-240A (240W)',
      'Speaker Outputs': '100V, 70V and 4–16 Ohms',
      'Inputs': '3× Mic Inputs, 2× Aux Inputs, EMC Priority Input',
      'Media Sources': 'USB, SD Card, FM Radio, Bluetooth',
      'Dimensions': 'Standard 2U Rackmount Chassis'
    },
    applications: [
      'Auditorium & Campus Public Address',
      'Conference Hall Wall & Ceiling Speakers',
      'Institutional Announcement Systems'
    ]
  },
  {
    id: 'cmx-wm-u200b-wireless-mic',
    name: 'Dual Wireless Microphone Kit',
    category: 'audio-equipment',
    categoryLabel: 'Audio Equipment',
    subType: 'Wireless Microphones',
    tagline: 'CMX WM-U200B · 200-Channel UHF Handheld / Lapel Mic (100m Range)',
    modelNumber: 'CMX WM-U200B',
    brand: 'CMX Audio',
    stockStatus: 'Authorized Partner · Islamabad',
    description: 'Commercial dual-channel UHF wireless microphone system offering 200 channels and up to 100m range. Contact our Islamabad office for wireless mic prices in Islamabad and full sound system packages.',
    image: '/images/products/product_5.jpg',
    fallbackImage: '/images/real-stock/cmx-ea-amplifier.png',
    gallery: ['/images/products/product_5.jpg', '/images/real-stock/cmx-ea-amplifier.png'],
    keyFeatures: [
      '200 agile UHF channels (520–930 MHz band) with IR auto-sync',
      'Dual independent balanced XLR + mixed 6.35mm jack outputs',
      'Up to 100 meters reliable line-of-sight operating range',
      'Configurable with dual handheld metal mics, lapel or headset transmitters'
    ],
    specs: {
      'Partner': 'CMX Audio',
      'Model': 'WM-U200B (SKM9000 Series also stocked)',
      'Frequency Range': 'UHF 520 – 930 MHz',
      'Operating Distance': 'Up to 100 meters',
      'Receiver Display': 'Dual Backlit LCD RF/AF Signal Meters'
    },
    applications: [
      'Auditorium Q&A & Stage Speaking',
      'University Lecture Halls',
      'Corporate Events & Town Halls'
    ]
  },
  {
    id: 'wired-conference-podium-microphones',
    name: 'Wired Podium & Conference Mic',
    category: 'audio-equipment',
    categoryLabel: 'Audio Equipment',
    subType: 'Wired Microphones',
    tagline: 'Cardioid Condenser Gooseneck & Balanced XLR Mics · Islamabad Stock',
    modelNumber: 'KAV-MIC-WIRE-PRO',
    stockStatus: 'Ready Stock · Islamabad',
    description: 'High-sensitivity wired gooseneck and vocal microphones for podiums, boardrooms, and auditoriums. Ask Kohinoor AV for latest mic prices in Islamabad and nationwide institutional supply.',
    image: '/images/products/product_3.jpg',
    fallbackImage: '/images/products/product_16.jpg',
    gallery: ['/images/products/product_3.jpg', '/images/products/product_16.jpg'],
    keyFeatures: [
      'Precision cardioid polar pickup rejects side ambient room noise',
      'Illuminated LED ring around capsule confirms live microphone status',
      'Supports 48V phantom power or DC battery operation',
      'Includes heavy anti-slip desk base & balanced XLR interconnect cable'
    ],
    specs: {
      'Transducer': 'Electret Condenser / Dynamic Cardioid',
      'Gooseneck Length': '420mm / 480mm Dual-Flexible Stem',
      'Connector': 'Balanced 3-Pin XLR Male Output',
      'Accessories': 'Foam Windscreen + XLR Audio Cable'
    },
    applications: [
      'Podiums & Rostrum Retrofits',
      'Boardroom & Council Desks',
      'Conference Halls & Studios'
    ]
  },
  {
    id: 'edifier-portable-pa-classroom-sound',
    name: 'PA Sound System & Portable Speaker',
    category: 'audio-equipment',
    categoryLabel: 'Audio Equipment',
    subType: 'Audio Accessories & PA',
    tagline: 'Rechargeable PA Trolley Speaker with Wireless Mic · Classroom Sound',
    modelNumber: 'KAV-EDIFIER-PA',
    brand: 'Edifier',
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Mobile high-output PA sound system speaker with wireless microphone, Bluetooth, and rolling wheels. Contact our Islamabad sound system dealer for PA Equipment and speaker prices in Pakistan.',
    image: '/images/products/product_4.jpg',
    fallbackImage: '/images/real-stock/cmx-ea-amplifier.png',
    gallery: ['/images/products/product_4.jpg'],
    keyFeatures: [
      'Included UHF wireless microphone with dedicated channel volume & echo',
      'Internal high-capacity battery supports cordless mobility anywhere on campus',
      'Retractable trolley handle and shock-absorbing floor wheels',
      'Bluetooth, USB MP3 playback, FM & Line Inputs'
    ],
    specs: {
      'Configuration': 'Portable Trolley Active PA Speaker',
      'Microphones': '1× Wireless Handheld Mic + Wired Mic Input',
      'Connectivity': 'Bluetooth, USB, TF Card, Aux In',
      'Portability': 'Integrated Pull Handle & Rolling Wheels'
    },
    applications: [
      'School Morning Assemblies',
      'Mobile Outdoor Training & Workshops',
      'Multi-Room Faculty Presentations'
    ]
  },

  // =========================================================================
  // SUPPORTING CATEGORY 8: PROJECTOR MOUNTING KITS
  // =========================================================================
  {
    id: 'universal-ceiling-projector-mount',
    name: 'Ceiling Projector Mount Kit',
    category: 'projector-mounting-kits',
    categoryLabel: 'Projector Mounting Kits',
    tagline: 'Universal 4-Arm Steel Ceiling Bracket · 360° Swivel & Tilt Lock',
    modelNumber: 'KAV-PMK-CEIL',
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Commercial universal ceiling projector mount made from heavy cold-rolled steel with internal cable concealment. Compatible with Casio, Mitsubishi, and Sonnoc projectors.',
    image: '/images/real-stock/projector-ceiling-mount.jpg',
    fallbackImage: '/images/real-stock/projector-ceiling-mount.jpg',
    gallery: ['/images/real-stock/projector-ceiling-mount.jpg'],
    keyFeatures: [
      'Universal 4-arm adjustable mounting spider fits Casio & Mitsubishi chassis',
      'Telescopic height extension from 17.5" to 25.5" (extended poles available)',
      '360° horizontal rotation & ±15° tilt alignment with locking knobs',
      'Internal cable routing column conceals HDMI and AC power leads',
      'Complete M4/M5/M6 bolt kit, concrete anchors & Allen wrenches included'
    ],
    specs: {
      'Load Capacity': 'Up to 25 kg (55 lbs)',
      'Material': 'Heavy-Gauge Cold-Rolled Steel Column',
      'Drop Range': '17.5" – 25.5" Standard (Extended 3ft–6ft options)',
      'Tilt / Swivel': '±15° Pitch / Roll, 360° Yaw Swivel',
      'Finish': 'Powder-Coated Matte White / Black'
    },
    applications: [
      'Concrete & False-Ceiling Classrooms',
      'Auditoriums & High-Ceiling Halls',
      'Boardroom Projection Setups'
    ]
  },
  {
    id: 'short-throw-wall-projector-mount',
    name: 'Wall Projector Mount Kit',
    category: 'projector-mounting-kits',
    categoryLabel: 'Projector Mounting Kits',
    tagline: 'Telescopic Wall Boom Arm for Interactive Boards & Short-Throw Projectors',
    modelNumber: 'KAV-PMK-WALL',
    stockStatus: 'Ready Stock · Islamabad',
    description: 'Rigid wall-mounted boom bracket engineered specifically for short-throw projectors mounted directly above whiteboards or interactive walls.',
    image: '/images/real-stock/projector-ceiling-mount.jpg',
    fallbackImage: '/images/real-stock/projector-ceiling-mount.jpg',
    gallery: ['/images/real-stock/projector-ceiling-mount.jpg'],
    keyFeatures: [
      'Telescopic horizontal wall arm extends cleanly above whiteboards',
      'Heavy steel wall gusset eliminates arm sag',
      'Fine 3-axis alignment screws keep screen edges square',
      'Concealed cable management channel with hardware included'
    ],
    specs: {
      'Mount Type': 'Heavy-Duty Wall Boom Arm',
      'Arm Extension': '750mm – 1250mm Adjustable Reach',
      'Load Capacity': 'Up to 20 kg',
      'Cable Management': 'Built-in Arm Channel Clips'
    },
    applications: [
      'Smart Classroom Whiteboards',
      'Small Seminar Rooms',
      'Concrete Wall Installations'
    ]
  },

  // =========================================================================
  // SUPPORTING SOLUTIONS (SMART CLASSROOMS & VIDEO CONFERENCING ROOMS)
  // =========================================================================
  {
    id: 'turnkey-smart-classroom-bundle',
    name: 'Smart Classroom Solution Package',
    category: 'smart-classroom-solutions',
    categoryLabel: 'Smart Classroom Solutions',
    tagline: 'Turnkey Package: Interactive LED, Digital Podium, Projector & Tenveo',
    modelNumber: 'KAV-CLASSROOM-BUNDLE',
    stockStatus: 'Turnkey Solution',
    description: 'Complete all-in-one smart classroom package engineered by Kohinoor Audio Visual. Unifies an Interactive LED Flat Panel (75" or 86"), Black or White Digital Podium (60W audio), Casio LampFree or Mitsubishi 8000 Series projection, Tenveo TEVO-VA3000E video conferencing, and nationwide installation.',
    image: '/images/client-uploads/upload_5.jpg',
    fallbackImage: '/images/products/product_6.jpg',
    gallery: [
      '/images/client-uploads/upload_5.jpg',
      '/images/real-stock/digital-podium-black.jpg',
      '/images/products/product_6.jpg'
    ],
    keyFeatures: [
      'Interactive 75" or 86" 4K Flat Panel with Dual Android & Windows OPS',
      'Black or White Digital Podium with 60W audio, gooseneck & wireless mics',
      'Tenveo TEVO-VA3000E Video Conferencing + CMX Audio reinforcement',
      'Nationwide on-site installation, cabling, faculty training & warranty'
    ],
    specs: {
      'Interactive Display': '75" or 86" 4K UHD 20-Point Touch LED',
      'Podium': 'Black or White Digital Podium (580×420×1100 mm, 60W Audio)',
      'Video Conferencing': 'Tenveo TEVO-VA3000E (10X Zoom + Speakerphone + 2 Mics)',
      'Support': 'Full Warranty, Installation & Maintenance Services'
    },
    applications: [
      'Higher Education Universities & Colleges',
      'Medical & Engineering Institutions',
      'Government Training Academies'
    ]
  }
];

export const BUSINESS_INFO = {
  name: 'Kohinoor Audio Visual Education Business System',
  shortName: 'Kohinoor Audio Visual',
  abbreviation: 'Kohinoor AV',
  establishedYear: 1978,
  yearsActive: '45+ Years',
  tagline: 'Audio Visual Equipment, Educational Equipment & Business Systems Since 1978',
  mission: 'Providing professional Audio Visual solutions for educational institutions and businesses across Pakistan with complete after-sales technical support, maintenance, installation, and warranty services.',
  afterSalesSummary: 'Dedicated technical support, preventive maintenance, professional on-site installation, and official manufacturer warranty across Pakistan.',
  address: 'United Plaza, 2nd Floor, Fazlehaq Road, Blue Area, Islamabad, Pakistan',
  phone: '+92 333 5163220',
  phoneClean: '923335163220',
  landline: '051-2347377',
  email: 'kohinoor_ibd@yahoo.co.uk',
  emailAlt: 'kohinoor_ibd@yahoo.co.uk',
  website: 'https://kohinoorav.com',
  whatsappUrl: 'https://wa.me/923335163220',
  googleMapsUrl: 'https://maps.google.com/?q=United+Plaza+Fazlehaq+Road+Blue+Area+Islamabad',
  coverageCities: [
    'Islamabad',
    'Rawalpindi',
    'Lahore',
    'Karachi',
    'Peshawar',
    'Multan',
    'Faisalabad',
    'Nationwide Pakistan'
  ],
  workingHours: 'Monday – Saturday: 9:00 AM – 6:00 PM (PKT)'
};
