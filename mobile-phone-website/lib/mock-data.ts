import type { Phone, Brand, BlogPost } from "./types"

export const brands: Brand[] = [
  {
    id: "apple",
    name: "Apple",
    logo: "/apple-logo.png",
    description: "Premium smartphones with iOS ecosystem",
    phoneCount: 50,
    established: "1976",
    headquarters: "Cupertino, CA",
  },
  {
    id: "samsung",
    name: "Samsung",
    logo: "/samsung-logo.png",
    description: "Innovative Android devices with cutting-edge technology",
    phoneCount: 18,
    established: "1938",
    headquarters: "Seoul, South Korea",
  },
  {
    id: "google",
    name: "Google",
    logo: "/google-logo.png",
    description: "Pure Android experience with AI-powered features",
    phoneCount: 8,
    established: "1998",
    headquarters: "Mountain View, CA",
  },
  {
    id: "oneplus",
    name: "OnePlus",
    logo: "/oneplus-logo.jpg",
    description: "Never Settle - Premium performance at competitive prices",
    phoneCount: 10,
    established: "2013",
    headquarters: "Shenzhen, China",
  },
  {
    id: "xiaomi",
    name: "Xiaomi",
    logo: "/xiaomi-logo.jpg",
    description: "Innovation for everyone - High-quality smartphones at affordable prices",
    phoneCount: 25,
    established: "2010",
    headquarters: "Beijing, China",
  },
  {
    id: "huawei",
    name: "Huawei",
    logo: "/huawei-logo.jpg",
    description: "Leading technology innovation with premium smartphones",
    phoneCount: 20,
    established: "1987",
    headquarters: "Shenzhen, China",
  },
  {
    id: "honor",
    name: "Honor",
    logo: "/honor-logo.jpg",
    description: "For the brave - Stylish smartphones for young consumers",
    phoneCount: 15,
    established: "2013",
    headquarters: "Shenzhen, China",
  },
  {
    id: "oppo",
    name: "Oppo",
    logo: "/oppo-logo.jpg",
    description: "Camera-focused smartphones with elegant design",
    phoneCount: 18,
    established: "2004",
    headquarters: "Dongguan, China",
  },
  {
    id: "vivo",
    name: "Vivo",
    logo: "/vivo-logo.jpg",
    description: "Perfect selfie smartphones with innovative camera technology",
    phoneCount: 16,
    established: "2009",
    headquarters: "Dongguan, China",
  },
  {
    id: "nokia",
    name: "Nokia",
    logo: "/nokia-logo.jpg",
    description: "Connecting people - Reliable smartphones with pure Android",
    phoneCount: 12,
    established: "1865",
    headquarters: "Espoo, Finland",
  },
  {
    id: "asus",
    name: "Asus",
    logo: "/asus-logo.jpg",
    description: "Gaming-focused smartphones with powerful performance",
    phoneCount: 8,
    established: "1989",
    headquarters: "Taipei, Taiwan",
  },
  {
    id: "motorola",
    name: "Motorola",
    logo: "/motorola-logo.jpg",
    description: "Hello Moto - Classic brand with modern innovation",
    phoneCount: 14,
    established: "1928",
    headquarters: "Chicago, IL",
  },
  {
    id: "infinix",
    name: "Infinix",
    logo: "/infinix-logo.jpg",
    description: "The future is now - Trendy smartphones for young users",
    phoneCount: 12,
    established: "2013",
    headquarters: "Hong Kong",
  },
  {
    id: "realme",
    name: "Realme",
    logo: "/realme-logo.jpg",
    description: "Dare to leap - Performance-focused affordable smartphones",
    phoneCount: 20,
    established: "2018",
    headquarters: "Shenzhen, China",
  },
  {
    id: "symphony",
    name: "Symphony",
    logo: "/symphony-logo.jpg",
    description: "Local innovation - Affordable smartphones for emerging markets",
    phoneCount: 10,
    established: "2008",
    headquarters: "Dhaka, Bangladesh",
  },
  {
    id: "redmi",
    name: "Redmi",
    logo: "/placeholder-logo.png",
    description: "Value-focused phones spanning A, Note, K and other series",
    phoneCount: 100,
    established: "2013",
    headquarters: "Beijing, China",
  },
  {
    id: "poco",
    name: "POCO",
    logo: "/placeholder-logo.png",
    description: "Performance-oriented sub-brand with F, X, M, C lines",
    phoneCount: 60,
    established: "2018",
    headquarters: "Beijing, China",
  },
]

/* duplicate brands block removed
  {
    id: "samsung",
    name: "Samsung",
    logo: "/samsung-logo.png",
    description: "Innovative Android devices with cutting-edge technology",
    phoneCount: 18,
    established: "1938",
    headquarters: "Seoul, South Korea",
  },
  {
    id: "google",
    name: "Google",
    logo: "/google-logo.png",
    description: "Pure Android experience with AI-powered features",
    phoneCount: 8,
    established: "1998",
    headquarters: "Mountain View, CA",
  },
  {
    id: "oneplus",
    name: "OnePlus",
    logo: "/oneplus-logo.jpg",
    description: "Never Settle - Premium performance at competitive prices",
    phoneCount: 10,
    established: "2013",
    headquarters: "Shenzhen, China",
  },
  {
    id: "xiaomi",
    name: "Xiaomi",
    logo: "/xiaomi-logo.jpg",
    description: "Innovation for everyone - High-quality smartphones at affordable prices",
    phoneCount: 25,
    established: "2010",
    headquarters: "Beijing, China",
  },
  {
    id: "huawei",
    name: "Huawei",
    logo: "/huawei-logo.jpg",
    description: "Leading technology innovation with premium smartphones",
    phoneCount: 20,
    established: "1987",
    headquarters: "Shenzhen, China",
  },
  {
    id: "honor",
    name: "Honor",
    logo: "/honor-logo.jpg",
    description: "For the brave - Stylish smartphones for young consumers",
    phoneCount: 15,
    established: "2013",
    headquarters: "Shenzhen, China",
  },
  {
    id: "oppo",
    name: "Oppo",
    logo: "/oppo-logo.jpg",
    description: "Camera-focused smartphones with elegant design",
    phoneCount: 18,
    established: "2004",
    headquarters: "Dongguan, China",
  },
  {
    id: "vivo",
    name: "Vivo",
    logo: "/vivo-logo.jpg",
    description: "Perfect selfie smartphones with innovative camera technology",
    phoneCount: 16,
    established: "2009",
    headquarters: "Dongguan, China",
  },
  {
    id: "nokia",
    name: "Nokia",
    logo: "/nokia-logo.jpg",
    description: "Connecting people - Reliable smartphones with pure Android",
    phoneCount: 12,
    established: "1865",
    headquarters: "Espoo, Finland",
  },
  {
    id: "asus",
    name: "Asus",
    logo: "/asus-logo.jpg",
    description: "Gaming-focused smartphones with powerful performance",
    phoneCount: 8,
    established: "1989",
    headquarters: "Taipei, Taiwan",
  },
  {
    id: "motorola",
    name: "Motorola",
    logo: "/motorola-logo.jpg",
    description: "Hello Moto - Classic brand with modern innovation",
    phoneCount: 14,
    established: "1928",
    headquarters: "Chicago, IL",
  },
  {
    id: "infinix",
    name: "Infinix",
    logo: "/infinix-logo.jpg",
    description: "The future is now - Trendy smartphones for young users",
    phoneCount: 12,
    established: "2013",
    headquarters: "Hong Kong",
  },
  {
    id: "realme",
    name: "Realme",
    logo: "/realme-logo.jpg",
    description: "Dare to leap - Performance-focused affordable smartphones",
    phoneCount: 20,
    established: "2018",
    headquarters: "Shenzhen, China",
  },
  {
    id: "symphony",
    name: "Symphony",
    logo: "/symphony-logo.jpg",
    description: "Local innovation - Affordable smartphones for emerging markets",
    phoneCount: 10,
    established: "2008",
    headquarters: "Dhaka, Bangladesh",
  },
}
*/

export const phones: Phone[] = [
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    brand: "Apple",
    price: 999,
    originalPrice: 1099,
    image: "/iphone-15-pro-titanium.jpg",
    images: ["/iphone-15-pro-front-view.jpg", "/iphone-15-pro-back-view.jpg", "/iphone-15-pro-side-view.jpg"],
    specifications: {
      display: {
        size: '6.1"',
        resolution: "2556 × 1179",
        type: "Super Retina XDR OLED",
        refreshRate: "120Hz ProMotion",
      },
      processor: {
        chipset: "A17 Pro",
        cpu: "6-core CPU",
        gpu: "6-core GPU",
      },
      memory: {
        ram: ["8GB"],
        storage: ["128GB", "256GB", "512GB", "1TB"],
      },
      camera: {
        rear: "48MP Main + 12MP Ultra Wide + 12MP Telephoto",
        front: "12MP TrueDepth",
        features: ["Night mode", "Portrait mode", "4K video", "Action mode"],
      },
      battery: {
        capacity: "3274mAh",
        charging: "20W wired, 15W MagSafe",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 6E",
        bluetooth: "5.3",
        nfc: true,
      },
      design: {
        dimensions: "146.6 × 70.6 × 8.25mm",
        weight: "187g",
        colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
        material: "Titanium frame, Ceramic Shield front",
      },
      os: "iOS 17",
    },
    features: ["Dynamic Island", "Face ID", "MagSafe", "Water resistant IP68"],
    pros: ["Premium titanium build", "Excellent cameras", "Long software support"],
    cons: ["Expensive", "No USB-C to Lightning adapter included"],
    rating: 4.6,
    reviewCount: 1247,
    releaseDate: "2023-09-22",
    availability: "available",
    category: "flagship",
  },
  {
    id: "galaxy-s24-ultra",
    name: "Galaxy S24 Ultra",
    brand: "Samsung",
    price: 1199,
    image: "/samsung-galaxy-s24-ultra.png",
    images: ["/galaxy-s24-ultra-front.jpg", "/galaxy-s24-ultra-back.jpg", "/galaxy-s24-ultra-with-s-pen.jpg"],
    specifications: {
      display: {
        size: '6.8"',
        resolution: "3120 × 1440",
        type: "Dynamic AMOLED 2X",
        refreshRate: "120Hz adaptive",
      },
      processor: {
        chipset: "Snapdragon 8 Gen 3",
        cpu: "Octa-core",
        gpu: "Adreno 750",
      },
      memory: {
        ram: ["12GB"],
        storage: ["256GB", "512GB", "1TB"],
      },
      camera: {
        rear: "200MP Main + 50MP Periscope + 10MP Telephoto + 12MP Ultra Wide",
        front: "12MP",
        features: ["100x Space Zoom", "Night mode", "8K video", "Expert RAW"],
      },
      battery: {
        capacity: "5000mAh",
        charging: "45W wired, 15W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 7",
        bluetooth: "5.3",
        nfc: true,
      },
      design: {
        dimensions: "162.3 × 79.0 × 8.6mm",
        weight: "232g",
        colors: ["Titanium Black", "Titanium Gray", "Titanium Violet", "Titanium Yellow"],
        material: "Titanium frame, Gorilla Glass Victus 2",
      },
      os: "Android 14 with One UI 6.1",
    },
    features: ["S Pen included", "AI features", "DeX mode", "Water resistant IP68"],
    pros: ["Incredible zoom capabilities", "S Pen functionality", "Large battery"],
    cons: ["Very expensive", "Heavy device", "Complex camera app"],
    rating: 4.5,
    reviewCount: 892,
    releaseDate: "2024-01-24",
    availability: "available",
    category: "flagship",
  },
  {
    id: "pixel-8-pro",
    name: "Pixel 8 Pro",
    brand: "Google",
    price: 899,
    originalPrice: 999,
    image: "/google-pixel-8-pro.png",
    images: ["/placeholder-08o0u.png", "/placeholder-pxk1z.png", "/pixel-8-pro-colors.jpg"],
    specifications: {
      display: {
        size: '6.7"',
        resolution: "2992 × 1344",
        type: "LTPO OLED",
        refreshRate: "120Hz adaptive",
      },
      processor: {
        chipset: "Google Tensor G3",
        cpu: "Octa-core",
        gpu: "Mali-G715 MC10",
      },
      memory: {
        ram: ["12GB"],
        storage: ["128GB", "256GB", "512GB", "1TB"],
      },
      camera: {
        rear: "50MP Main + 48MP Ultra Wide + 48MP Telephoto",
        front: "10.5MP",
        features: ["Magic Eraser", "Night Sight", "Astrophotography", "Real Tone"],
      },
      battery: {
        capacity: "5050mAh",
        charging: "30W wired, 23W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 7",
        bluetooth: "5.3",
        nfc: true,
      },
      design: {
        dimensions: "162.6 × 76.5 × 8.8mm",
        weight: "213g",
        colors: ["Obsidian", "Porcelain", "Bay"],
        material: "Aluminum frame, Gorilla Glass Victus 2",
      },
      os: "Android 14",
    },
    features: ["Pure Android", "AI-powered features", "Call Screen", "Hold for Me"],
    pros: ["Excellent computational photography", "Clean Android experience", "Regular updates"],
    cons: ["Average battery life", "Limited availability", "Tensor chip heating"],
    rating: 4.4,
    reviewCount: 634,
    releaseDate: "2023-10-12",
    availability: "available",
    category: "flagship",
  },
  {
    id: "xiaomi-14-ultra",
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    price: 799,
    image: "/xiaomi-14-ultra.jpg",
    images: ["/xiaomi-14-ultra-front.jpg", "/xiaomi-14-ultra-back.jpg", "/xiaomi-14-ultra-camera.jpg"],
    specifications: {
      display: {
        size: '6.73"',
        resolution: "3200 × 1440",
        type: "LTPO AMOLED",
        refreshRate: "120Hz",
      },
      processor: {
        chipset: "Snapdragon 8 Gen 3",
        cpu: "Octa-core",
        gpu: "Adreno 750",
      },
      memory: {
        ram: ["12GB", "16GB"],
        storage: ["256GB", "512GB", "1TB"],
      },
      camera: {
        rear: "50MP Main + 50MP Ultra Wide + 50MP Periscope + 50MP Telephoto",
        front: "32MP",
        features: ["Leica optics", "Night mode", "8K video", "Pro mode"],
      },
      battery: {
        capacity: "5300mAh",
        charging: "90W wired, 80W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 7",
        bluetooth: "5.4",
        nfc: true,
      },
      design: {
        dimensions: "161.4 × 75.3 × 9.2mm",
        weight: "224g",
        colors: ["Black", "White", "Green"],
        material: "Aluminum frame, Gorilla Glass Victus",
      },
      os: "Android 14 with HyperOS",
    },
    features: ["Leica camera system", "Fast charging", "Premium build", "IP68 rating"],
    pros: ["Excellent camera quality", "Fast charging", "Premium design"],
    cons: ["Heavy device", "MIUI learning curve", "Price increase"],
    rating: 4.5,
    reviewCount: 456,
    releaseDate: "2024-02-25",
    availability: "available",
    category: "flagship",
  },
  {
    id: "huawei-p60-pro",
    name: "Huawei P60 Pro",
    brand: "Huawei",
    price: 899,
    image: "/huawei-p60-pro.jpg",
    images: ["/huawei-p60-pro-front.jpg", "/huawei-p60-pro-back.jpg", "/huawei-p60-pro-colors.jpg"],
    specifications: {
      display: {
        size: '6.67"',
        resolution: "2700 × 1220",
        type: "LTPO OLED",
        refreshRate: "120Hz",
      },
      processor: {
        chipset: "Snapdragon 8+ Gen 1",
        cpu: "Octa-core",
        gpu: "Adreno 730",
      },
      memory: {
        ram: ["8GB", "12GB"],
        storage: ["256GB", "512GB"],
      },
      camera: {
        rear: "48MP Main + 13MP Ultra Wide + 48MP Telephoto",
        front: "13MP + 3D ToF",
        features: ["Leica optics", "Night mode", "4K video", "AI photography"],
      },
      battery: {
        capacity: "4815mAh",
        charging: "88W wired, 50W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 6",
        bluetooth: "5.2",
        nfc: true,
      },
      design: {
        dimensions: "161.0 × 74.5 × 8.3mm",
        weight: "200g",
        colors: ["Black", "White", "Green", "Purple"],
        material: "Aluminum frame, Curved glass",
      },
      os: "HarmonyOS 3.1",
    },
    features: ["Leica camera", "HarmonyOS", "Fast charging", "Premium design"],
    pros: ["Excellent camera system", "Beautiful design", "Fast charging"],
    cons: ["No Google services", "Limited app ecosystem", "Availability issues"],
    rating: 4.3,
    reviewCount: 234,
    releaseDate: "2023-03-23",
    availability: "available",
    category: "flagship",
  },
  {
    id: "honor-magic-6-pro",
    name: "Honor Magic 6 Pro",
    brand: "Honor",
    price: 699,
    image: "/honor-magic-6-pro.jpg",
    images: ["/honor-magic-6-pro-front.jpg", "/honor-magic-6-pro-back.jpg", "/honor-magic-6-pro-side.jpg"],
    specifications: {
      display: {
        size: '6.8"',
        resolution: "2800 × 1280",
        type: "LTPO OLED",
        refreshRate: "120Hz",
      },
      processor: {
        chipset: "Snapdragon 8 Gen 3",
        cpu: "Octa-core",
        gpu: "Adreno 750",
      },
      memory: {
        ram: ["12GB", "16GB"],
        storage: ["256GB", "512GB", "1TB"],
      },
      camera: {
        rear: "50MP Main + 50MP Ultra Wide + 180MP Periscope",
        front: "50MP + 3D ToF",
        features: ["AI photography", "Night mode", "8K video", "Portrait mode"],
      },
      battery: {
        capacity: "5600mAh",
        charging: "80W wired, 66W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 7",
        bluetooth: "5.3",
        nfc: true,
      },
      design: {
        dimensions: "162.5 × 75.8 × 8.9mm",
        weight: "225g",
        colors: ["Black", "Green", "Purple"],
        material: "Aluminum frame, Curved glass",
      },
      os: "Android 14 with MagicOS 8.0",
    },
    features: ["Large battery", "Fast charging", "AI features", "Premium build"],
    pros: ["Excellent battery life", "Fast performance", "Good cameras"],
    cons: ["Heavy device", "Software optimization", "Brand recognition"],
    rating: 4.2,
    reviewCount: 189,
    releaseDate: "2024-01-11",
    availability: "available",
    category: "flagship",
  },
  {
    id: "oppo-find-x7-ultra",
    name: "Oppo Find X7 Ultra",
    brand: "Oppo",
    price: 849,
    image: "/oppo-find-x7-ultra.jpg",
    images: ["/oppo-find-x7-ultra-front.jpg", "/oppo-find-x7-ultra-back.jpg", "/oppo-find-x7-ultra-camera.jpg"],
    specifications: {
      display: {
        size: '6.82"',
        resolution: "3168 × 1440",
        type: "LTPO AMOLED",
        refreshRate: "120Hz",
      },
      processor: {
        chipset: "Snapdragon 8 Gen 3",
        cpu: "Octa-core",
        gpu: "Adreno 750",
      },
      memory: {
        ram: ["12GB", "16GB"],
        storage: ["256GB", "512GB"],
      },
      camera: {
        rear: "50MP Main + 50MP Ultra Wide + 50MP Periscope + 50MP Telephoto",
        front: "32MP",
        features: ["Hasselblad optics", "Night mode", "4K video", "Portrait mode"],
      },
      battery: {
        capacity: "5400mAh",
        charging: "100W wired, 50W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 7",
        bluetooth: "5.4",
        nfc: true,
      },
      design: {
        dimensions: "164.3 × 76.2 × 9.5mm",
        weight: "221g",
        colors: ["Black", "Brown", "Blue"],
        material: "Aluminum frame, Curved glass",
      },
      os: "Android 14 with ColorOS 14",
    },
    features: ["Hasselblad cameras", "Fast charging", "Premium design", "Large display"],
    pros: ["Excellent camera system", "Fast charging", "Beautiful design"],
    cons: ["Heavy device", "Software bloatware", "Price premium"],
    rating: 4.4,
    reviewCount: 312,
    releaseDate: "2024-01-08",
    availability: "available",
    category: "flagship",
  },
  {
    id: "vivo-x100-pro",
    name: "Vivo X100 Pro",
    brand: "Vivo",
    price: 749,
    image: "/vivo-x100-pro.jpg",
    images: ["/vivo-x100-pro-front.jpg", "/vivo-x100-pro-back.jpg", "/vivo-x100-pro-colors.jpg"],
    specifications: {
      display: {
        size: '6.78"',
        resolution: "2800 × 1260",
        type: "LTPO AMOLED",
        refreshRate: "120Hz",
      },
      processor: {
        chipset: "MediaTek Dimensity 9300",
        cpu: "Octa-core",
        gpu: "Immortalis-G720 MC12",
      },
      memory: {
        ram: ["12GB", "16GB"],
        storage: ["256GB", "512GB", "1TB"],
      },
      camera: {
        rear: "50MP Main + 50MP Ultra Wide + 50MP Periscope",
        front: "32MP",
        features: ["Zeiss optics", "Night mode", "4K video", "Portrait mode"],
      },
      battery: {
        capacity: "5400mAh",
        charging: "100W wired, 50W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 7",
        bluetooth: "5.4",
        nfc: true,
      },
      design: {
        dimensions: "164.1 × 75.2 × 8.9mm",
        weight: "225g",
        colors: ["Black", "White", "Blue"],
        material: "Aluminum frame, Curved glass",
      },
      os: "Android 14 with OriginOS 4",
    },
    features: ["Zeiss cameras", "Fast charging", "Large battery", "Premium build"],
    pros: ["Excellent selfie camera", "Fast charging", "Good performance"],
    cons: ["Heavy device", "Software learning curve", "Limited availability"],
    rating: 4.3,
    reviewCount: 267,
    releaseDate: "2023-11-13",
    availability: "available",
    category: "flagship",
  },
  {
    id: "nokia-x30-5g",
    name: "Nokia X30 5G",
    brand: "Nokia",
    price: 449,
    image: "/nokia-x30-5g.jpg",
    images: ["/nokia-x30-front.jpg", "/nokia-x30-back.jpg", "/nokia-x30-colors.jpg"],
    specifications: {
      display: {
        size: '6.43"',
        resolution: "2400 × 1080",
        type: "AMOLED",
        refreshRate: "90Hz",
      },
      processor: {
        chipset: "Snapdragon 695 5G",
        cpu: "Octa-core",
        gpu: "Adreno 619",
      },
      memory: {
        ram: ["6GB", "8GB"],
        storage: ["128GB", "256GB"],
      },
      camera: {
        rear: "50MP Main + 13MP Ultra Wide",
        front: "16MP",
        features: ["Night mode", "Portrait mode", "4K video", "AI photography"],
      },
      battery: {
        capacity: "4200mAh",
        charging: "33W wired, 15W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 6",
        bluetooth: "5.1",
        nfc: true,
      },
      design: {
        dimensions: "158.9 × 73.9 × 8.0mm",
        weight: "185g",
        colors: ["Ice White", "Cloudy Blue"],
        material: "Recycled aluminum frame, Gorilla Glass Victus",
      },
      os: "Android 12 (upgradable to Android 14)",
    },
    features: ["Pure Android", "Sustainable materials", "Clean design", "Regular updates"],
    pros: ["Clean Android experience", "Sustainable build", "Good cameras"],
    cons: ["Mid-range performance", "Limited availability", "Average battery"],
    rating: 4.1,
    reviewCount: 156,
    releaseDate: "2022-09-01",
    availability: "available",
    category: "mid-range",
  },
  {
    id: "asus-rog-phone-8-pro",
    name: "Asus ROG Phone 8 Pro",
    brand: "Asus",
    price: 1199,
    image: "/asus-rog-phone-8-pro.jpg",
    images: ["/asus-rog-phone-8-front.jpg", "/asus-rog-phone-8-back.jpg", "/asus-rog-phone-8-gaming.jpg"],
    specifications: {
      display: {
        size: '6.78"',
        resolution: "2448 × 1080",
        type: "AMOLED",
        refreshRate: "165Hz",
      },
      processor: {
        chipset: "Snapdragon 8 Gen 3",
        cpu: "Octa-core",
        gpu: "Adreno 750",
      },
      memory: {
        ram: ["12GB", "16GB", "24GB"],
        storage: ["256GB", "512GB", "1TB"],
      },
      camera: {
        rear: "50MP Main + 13MP Ultra Wide + 5MP Macro",
        front: "32MP",
        features: ["Night mode", "Pro mode", "4K video", "Gaming mode"],
      },
      battery: {
        capacity: "6000mAh",
        charging: "65W wired, 15W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 7",
        bluetooth: "5.4",
        nfc: true,
      },
      design: {
        dimensions: "173.0 × 77.0 × 10.3mm",
        weight: "225g",
        colors: ["Phantom Black", "Storm White"],
        material: "Aluminum frame, Gorilla Glass Victus 2",
      },
      os: "Android 14 with ROG UI",
    },
    features: ["Gaming-focused", "AirTriggers", "RGB lighting", "Cooling system"],
    pros: ["Excellent gaming performance", "Large battery", "High refresh rate"],
    cons: ["Gaming-centric design", "Heavy device", "Niche market"],
    rating: 4.6,
    reviewCount: 89,
    releaseDate: "2024-01-09",
    availability: "available",
    category: "gaming",
  },
  {
    id: "motorola-edge-50-ultra",
    name: "Motorola Edge 50 Ultra",
    brand: "Motorola",
    price: 599,
    image: "/motorola-edge-50-ultra.jpg",
    images: ["/motorola-edge-50-front.jpg", "/motorola-edge-50-back.jpg", "/motorola-edge-50-colors.jpg"],
    specifications: {
      display: {
        size: '6.7"',
        resolution: "2712 × 1220",
        type: "pOLED",
        refreshRate: "144Hz",
      },
      processor: {
        chipset: "Snapdragon 8s Gen 3",
        cpu: "Octa-core",
        gpu: "Adreno 735",
      },
      memory: {
        ram: ["12GB", "16GB"],
        storage: ["256GB", "512GB", "1TB"],
      },
      camera: {
        rear: "50MP Main + 50MP Ultra Wide + 64MP Telephoto",
        front: "50MP",
        features: ["Night mode", "Portrait mode", "4K video", "AI photography"],
      },
      battery: {
        capacity: "4500mAh",
        charging: "125W wired, 50W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 7",
        bluetooth: "5.4",
        nfc: true,
      },
      design: {
        dimensions: "161.1 × 72.4 × 8.6mm",
        weight: "197g",
        colors: ["Forest Grey", "Peach Fuzz", "Nordic Wood"],
        material: "Aluminum frame, Curved glass",
      },
      os: "Android 14 with My UX",
    },
    features: ["Fast charging", "High refresh rate", "Premium materials", "Clean Android"],
    pros: ["Very fast charging", "Good cameras", "Premium design"],
    cons: ["Average battery life", "Software updates", "Brand recognition"],
    rating: 4.2,
    reviewCount: 178,
    releaseDate: "2024-04-16",
    availability: "available",
    category: "flagship",
  },
  {
    id: "infinix-zero-30-5g",
    name: "Infinix Zero 30 5G",
    brand: "Infinix",
    price: 299,
    image: "/infinix-zero-30-5g.jpg",
    images: ["/infinix-zero-30-front.jpg", "/infinix-zero-30-back.jpg", "/infinix-zero-30-colors.jpg"],
    specifications: {
      display: {
        size: '6.78"',
        resolution: "2400 × 1080",
        type: "AMOLED",
        refreshRate: "144Hz",
      },
      processor: {
        chipset: "MediaTek Dimensity 8020",
        cpu: "Octa-core",
        gpu: "Mali-G77 MC9",
      },
      memory: {
        ram: ["8GB", "12GB"],
        storage: ["256GB", "512GB"],
      },
      camera: {
        rear: "108MP Main + 13MP Ultra Wide + 2MP Depth",
        front: "50MP",
        features: ["Night mode", "Portrait mode", "4K video", "AI photography"],
      },
      battery: {
        capacity: "5000mAh",
        charging: "68W wired",
        wireless: false,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 6",
        bluetooth: "5.3",
        nfc: true,
      },
      design: {
        dimensions: "164.4 × 74.5 × 7.9mm",
        weight: "182g",
        colors: ["Golden Hour", "Peach Pink", "Misty Green"],
        material: "Plastic frame, Curved glass",
      },
      os: "Android 13 with XOS 13",
    },
    features: ["Affordable 5G", "High refresh rate", "Good cameras", "Fast charging"],
    pros: ["Great value for money", "Good performance", "Attractive design"],
    cons: ["Plastic build", "Software optimization", "Limited availability"],
    rating: 4.0,
    reviewCount: 234,
    releaseDate: "2023-09-14",
    availability: "available",
    category: "mid-range",
  },
  {
    id: "realme-gt-5-pro",
    name: "Realme GT 5 Pro",
    brand: "Realme",
    price: 549,
    image: "/realme-gt-5-pro.jpg",
    images: ["/realme-gt-5-front.jpg", "/realme-gt-5-back.jpg", "/realme-gt-5-colors.jpg"],
    specifications: {
      display: {
        size: '6.78"',
        resolution: "2780 × 1264",
        type: "LTPO AMOLED",
        refreshRate: "144Hz",
      },
      processor: {
        chipset: "Snapdragon 8 Gen 3",
        cpu: "Octa-core",
        gpu: "Adreno 750",
      },
      memory: {
        ram: ["12GB", "16GB"],
        storage: ["256GB", "512GB", "1TB"],
      },
      camera: {
        rear: "50MP Main + 8MP Ultra Wide + 50MP Periscope",
        front: "32MP",
        features: ["Night mode", "Portrait mode", "4K video", "Pro mode"],
      },
      battery: {
        capacity: "5400mAh",
        charging: "100W wired, 50W wireless",
        wireless: true,
      },
      connectivity: {
        network: ["5G", "4G LTE"],
        wifi: "Wi-Fi 7",
        bluetooth: "5.4",
        nfc: true,
      },
      design: {
        dimensions: "161.7 × 75.1 × 9.2mm",
        weight: "218g",
        colors: ["Desert Gold", "Glacier White", "Knight Black"],
        material: "Aluminum frame, Curved glass",
      },
      os: "Android 14 with Realme UI 5.0",
    },
    features: ["Fast charging", "High performance", "Good cameras", "Premium build"],
    pros: ["Excellent performance", "Fast charging", "Good value"],
    cons: ["Heavy device", "Software bloatware", "Camera consistency"],
    rating: 4.3,
    reviewCount: 445,
    releaseDate: "2023-12-07",
    availability: "available",
    category: "flagship",
  },
  {
    id: "symphony-z60",
    name: "Symphony Z60",
    brand: "Symphony",
    price: 199,
    image: "/symphony-z60.jpg",
    images: ["/symphony-z60-front.jpg", "/symphony-z60-back.jpg", "/symphony-z60-colors.jpg"],
    specifications: {
      display: {
        size: '6.52"',
        resolution: "1600 × 720",
        type: "IPS LCD",
        refreshRate: "60Hz",
      },
      processor: {
        chipset: "UNISOC Tiger T606",
        cpu: "Octa-core",
        gpu: "Mali-G57 MP1",
      },
      memory: {
        ram: ["4GB", "6GB"],
        storage: ["64GB", "128GB"],
      },
      camera: {
        rear: "48MP Main + 2MP Depth",
        front: "8MP",
        features: ["Night mode", "Portrait mode", "HDR", "AI photography"],
      },
      battery: {
        capacity: "4000mAh",
        charging: "18W wired",
        wireless: false,
      },
      connectivity: {
        network: ["4G LTE"],
        wifi: "Wi-Fi 5",
        bluetooth: "5.0",
        nfc: false,
      },
      design: {
        dimensions: "164.2 × 75.6 × 8.8mm",
        weight: "190g",
        colors: ["Black", "Blue", "Gold"],
        material: "Plastic frame and back",
      },
      os: "Android 12",
    },
    features: ["Affordable price", "Local support", "Dual SIM", "Expandable storage"],
    pros: ["Very affordable", "Local brand support", "Decent cameras"],
    cons: ["Basic performance", "Plastic build", "Limited features"],
    rating: 3.8,
    reviewCount: 89,
    releaseDate: "2023-06-15",
    availability: "available",
    category: "budget",
  },
]

// Auto-generated iPhone models from 2007–2025 (placeholder specs)
// Keeps dataset concise and avoids duplicating already-present models (e.g., iPhone 15 Pro)
const iphoneModelNames: { name: string; release?: string; availability?: "available" | "coming-soon" | "discontinued"; category?: Phone["category"] }[] = [
  { name: "iPhone (1st generation)", release: "2007-06-29", availability: "discontinued" },
  { name: "iPhone 3G", release: "2008-07-11", availability: "discontinued" },
  { name: "iPhone 3GS", release: "2009-06-19", availability: "discontinued" },
  { name: "iPhone 4", release: "2010-06-24", availability: "discontinued" },
  { name: "iPhone 4s", release: "2011-10-14", availability: "discontinued" },
  { name: "iPhone 5", release: "2012-09-21", availability: "discontinued" },
  { name: "iPhone 5c", release: "2013-09-20", availability: "discontinued", category: "mid-range" },
  { name: "iPhone 5s", release: "2013-09-20", availability: "discontinued" },
  { name: "iPhone 6", release: "2014-09-19", availability: "discontinued" },
  { name: "iPhone 6 Plus", release: "2014-09-19", availability: "discontinued" },
  { name: "iPhone 6s", release: "2015-09-25", availability: "discontinued" },
  { name: "iPhone 6s Plus", release: "2015-09-25", availability: "discontinued" },
  { name: "iPhone SE (1st generation)", release: "2016-03-31", availability: "discontinued", category: "mid-range" },
  { name: "iPhone 7", release: "2016-09-16", availability: "discontinued" },
  { name: "iPhone 7 Plus", release: "2016-09-16", availability: "discontinued" },
  { name: "iPhone 8", release: "2017-09-22", availability: "discontinued" },
  { name: "iPhone 8 Plus", release: "2017-09-22", availability: "discontinued" },
  { name: "iPhone X", release: "2017-11-03", availability: "discontinued" },
  { name: "iPhone XR", release: "2018-10-26", availability: "discontinued", category: "mid-range" },
  { name: "iPhone XS", release: "2018-09-21", availability: "discontinued" },
  { name: "iPhone XS Max", release: "2018-09-21", availability: "discontinued" },
  { name: "iPhone 11", release: "2019-09-20", availability: "discontinued" },
  { name: "iPhone 11 Pro", release: "2019-09-20", availability: "discontinued" },
  { name: "iPhone 11 Pro Max", release: "2019-09-20", availability: "discontinued" },
  { name: "iPhone SE (2nd generation)", release: "2020-04-24", availability: "discontinued", category: "mid-range" },
  { name: "iPhone 12 mini", release: "2020-11-13", availability: "discontinued", category: "mid-range" },
  { name: "iPhone 12", release: "2020-10-23", availability: "discontinued" },
  { name: "iPhone 12 Pro", release: "2020-10-23", availability: "discontinued" },
  { name: "iPhone 12 Pro Max", release: "2020-11-13", availability: "discontinued" },
  { name: "iPhone 13 mini", release: "2021-09-24", availability: "discontinued", category: "mid-range" },
  { name: "iPhone 13", release: "2021-09-24", availability: "discontinued" },
  { name: "iPhone 13 Pro", release: "2021-09-24", availability: "discontinued" },
  { name: "iPhone 13 Pro Max", release: "2021-09-24", availability: "discontinued" },
  { name: "iPhone SE (3rd generation)", release: "2022-03-18", availability: "available", category: "mid-range" },
  { name: "iPhone 14", release: "2022-09-16", availability: "available" },
  { name: "iPhone 14 Plus", release: "2022-10-07", availability: "available" },
  { name: "iPhone 14 Pro", release: "2022-09-16", availability: "available" },
  { name: "iPhone 14 Pro Max", release: "2022-09-16", availability: "available" },
  { name: "iPhone 15", release: "2023-09-22", availability: "available" },
  { name: "iPhone 15 Plus", release: "2023-09-22", availability: "available" },
  { name: "iPhone 15 Pro", release: "2023-09-22", availability: "available" },
  { name: "iPhone 15 Pro Max", release: "2023-09-22", availability: "available" },
  { name: "iPhone 16", release: "2024-09-20", availability: "coming-soon" },
  { name: "iPhone 16 Plus", release: "2024-09-20", availability: "coming-soon" },
  { name: "iPhone 16 Pro", release: "2024-09-20", availability: "coming-soon" },
  { name: "iPhone 16 Pro Max", release: "2024-09-20", availability: "coming-soon" },
]

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

const existingIds = new Set(phones.map((p) => p.id))
const iphoneGenerated: Phone[] = iphoneModelNames
  .map((m) => {
    const id = slugify(m.name)
    return {
      id,
      name: m.name,
      brand: "Apple",
      price: 1,
      image: "/placeholder.jpg",
      images: ["/placeholder.jpg"],
      specifications: {
        display: { size: "—", resolution: "—", type: "—", refreshRate: "—" },
        processor: { chipset: "—", cpu: "—", gpu: "—" },
        memory: { ram: ["—"], storage: ["—"] },
        camera: { rear: "—", front: "—", features: [] },
        battery: { capacity: "—", charging: "—", wireless: false },
        connectivity: { network: [], wifi: "—", bluetooth: "—", nfc: false },
        design: { dimensions: "—", weight: "—", colors: [], material: "—" },
        os: "iOS",
      },
      features: [],
      pros: [],
      cons: [],
      rating: 0,
      reviewCount: 0,
      releaseDate: m.release || "—",
      availability: m.availability || "discontinued",
      category: m.category || "flagship",
    } as Phone
  })
  .filter((p) => !existingIds.has(p.id))

// Extend the dataset used across the app
phones.push(...iphoneGenerated)

// -----------------------------
// Xiaomi / Redmi / POCO auto-generated lists (placeholder specs)
// -----------------------------
const yearToAvailability = (year: number, expected = false): Phone["availability"] => {
  if (expected) return "coming-soon"
  return year <= 2021 ? "discontinued" : "available"
}
const deriveCategory = (name: string, brand: string): Phone["category"] => {
  if (brand === "POCO") {
    if (/^POCO F/i.test(name)) return "flagship"
    if (/^POCO X/i.test(name)) return "gaming"
    if (/^POCO M/i.test(name)) return "mid-range"
    if (/^POCO C/i.test(name)) return "budget"
  }
  if (/Ultra/i.test(name)) return "camera"
  if (/Lite|SE|Note|Prime|Explorer|mini|Mini/i.test(name)) return "mid-range"
  if (/Pro Max\b|\bPro\b/i.test(name)) return "flagship"
  return "flagship"
}
const makeGenPhone = (
  brand: string,
  modelName: string,
  releaseYear: number | null,
  opts?: { expected?: boolean; releaseDateExact?: string; category?: Phone["category"] },
): Phone => {
  const name = modelName.trim()
  const id = slugify(name)
  return {
    id,
    name,
    brand,
    price: 1,
    image: "/placeholder.jpg",
    images: ["/placeholder.jpg"],
    specifications: {
      display: { size: "—", resolution: "—", type: "—", refreshRate: "—" },
      processor: { chipset: "—", cpu: "—", gpu: "—" },
      memory: { ram: ["—"], storage: ["—"] },
      camera: { rear: "—", front: "—", features: [] },
      battery: { capacity: "—", charging: "—", wireless: false },
      connectivity: { network: [], wifi: "—", bluetooth: "—", nfc: false },
      design: { dimensions: "—", weight: "—", colors: [], material: "—" },
      os: brand === "Apple" ? "iOS" : "Android",
    },
    features: [],
    pros: [],
    cons: [],
    rating: 0,
    reviewCount: 0,
    releaseDate: opts?.releaseDateExact || (releaseYear ? `${releaseYear}-01-01` : "—"),
    availability: yearToAvailability(releaseYear || 1900, !!opts?.expected),
    category: opts?.category || deriveCategory(name, brand),
  }
}

const existingIdsX = new Set(phones.map((p) => p.id))

// Xiaomi Mi / Xiaomi series
const xiaomiLines = [
  "Mi 1 (2011)",
  "Mi 2 / Mi 2S (2012)",
  "Mi 3 (2013)",
  "Mi 4 (2014)",
  "Mi 4i (2015)",
  "Mi 5 (2016)",
  "Mi 5s / Mi 5s Plus (2016)",
  "Mi 6 (2017)",
  "Mi 8 / Mi 8 Pro / Mi 8 Explorer Edition (2018)",
  "Mi 9 / Mi 9 SE / Mi 9T / Mi 9T Pro (2019)",
  "Mi 10 / Mi 10 Pro / Mi 10 Lite / Mi 10T / Mi 10T Pro (2020)",
  "Mi 11 / Mi 11 Pro / Mi 11 Ultra / Mi 11i / Mi 11X / Mi 11X Pro (2021)",
  "Xiaomi 12 / Xiaomi 12 Pro / Xiaomi 12X / Xiaomi 12 Lite / Xiaomi 12S / Xiaomi 12S Pro / Xiaomi 12S Ultra (2022)",
  "Xiaomi 13 / Xiaomi 13 Pro / Xiaomi 13 Lite / Xiaomi 13T / Xiaomi 13T Pro (2023)",
  "Xiaomi 14 / Xiaomi 14 Pro / Xiaomi 14 Ultra / Xiaomi 14T / Xiaomi 14T Pro (2024)",
  "Xiaomi 15 / Xiaomi 15 Pro / Xiaomi 15 Ultra / Xiaomi 15T / Xiaomi 15T Pro (2025)",
  "Xiaomi 16 (Expected in September 2025)",
  "Xiaomi 16 Pro (Expected in September 2025)",
  "Xiaomi 16 Ultra (Expected in September 2025)",
  "Xiaomi 16T (Expected in September 2025)",
  "Xiaomi 16T Pro (Expected in September 2025)",
]
const xiaomiGenerated: Phone[] = xiaomiLines
  .flatMap((line) => {
    const expected = /Expected/i.test(line)
    const yearMatch = line.match(/(20\d{2})/)
    const year = yearMatch ? parseInt(yearMatch[1], 10) : null
    const namesPart = line.replace(/\(.*\)/, "").trim()
    const names = namesPart.split("/").map((s) => s.trim())
    return names.map((n) => makeGenPhone("Xiaomi", n, year, { expected }))
  })
  .filter((p) => !existingIdsX.has(p.id))

// Redmi base series
const redmiLines = [
  "Redmi 1 (2013)",
  "Redmi 1S (2014)",
  "Redmi 2 / Redmi 2 Prime (2015)",
  "Redmi 3 / Redmi 3S / Redmi 3X (2016)",
  "Redmi 4 / Redmi 4A / Redmi 4 Prime (2017)",
  "Redmi 5 / Redmi 5A / Redmi 5 Plus (2018)",
  "Redmi 6 / Redmi 6A / Redmi 6 Pro (2018)",
  "Redmi 7 / Redmi 7A / Redmi 7 Pro (2019)",
  "Redmi 8 / Redmi 8A / Redmi 8A Pro (2019)",
  "Redmi 9 / Redmi 9A / Redmi 9C / Redmi 9 Prime (2020)",
  "Redmi 10 / Redmi 10 Prime / Redmi 10C (2021)",
  "Redmi 11 / Redmi 11A (2022)",
  "Redmi 12 / Redmi 12C (2023)",
  "Redmi 13 / Redmi 13C / Redmi 13R (2024)",
  "Redmi 14 / Redmi 14C / Redmi 14A (2025)",
]
const redmiGeneratedBase: Phone[] = redmiLines
  .flatMap((line) => {
    const yearMatch = line.match(/(20\d{2})/)
    const year = yearMatch ? parseInt(yearMatch[1], 10) : null
    const names = line.replace(/\(.*\)/, "").trim().split("/").map((s) => s.trim())
    return names.map((n) => makeGenPhone("Redmi", n, year))
  })
  .filter((p) => !existingIdsX.has(p.id))

// Redmi Note series
const redmiNoteLines = [
  "Redmi Note (2014)",
  "Redmi Note 2 / Redmi Note 2 Prime (2015)",
  "Redmi Note 3 / Redmi Note 3 Pro (2016)",
  "Redmi Note 4 / Redmi Note 4X (2017)",
  "Redmi Note 5 / Redmi Note 5 Pro (2018)",
  "Redmi Note 6 Pro (2018)",
  "Redmi Note 7 / Redmi Note 7 Pro (2019)",
  "Redmi Note 8 / Redmi Note 8 Pro (2019)",
  "Redmi Note 9 / Redmi Note 9 Pro / Redmi Note 9 Pro Max (2020)",
  "Redmi Note 10 / Redmi Note 10S / Redmi Note 10 Pro / Redmi Note 10 Pro Max (2021)",
  "Redmi Note 11 / Redmi Note 11S / Redmi Note 11 Pro / Redmi Note 11 Pro+ (2022)",
  "Redmi Note 12 / Redmi Note 12 Pro / Redmi Note 12 Pro+ / Redmi Note 12 Turbo (2023)",
  "Redmi Note 13 / Redmi Note 13 Pro / Redmi Note 13 Pro+ / Redmi Note 13 SE (2024)",
  "Redmi Note 14 / Redmi Note 14 Pro / Redmi Note 14 Pro+ / Redmi Note 14 SE (2025)",
]
const redmiNoteGenerated: Phone[] = redmiNoteLines
  .flatMap((line) => {
    const yearMatch = line.match(/(20\d{2})/)
    const year = yearMatch ? parseInt(yearMatch[1], 10) : null
    const names = line.replace(/\(.*\)/, "").trim().split("/").map((s) => s.trim())
    return names.map((n) => makeGenPhone("Redmi", n, year))
  })
  .filter((p) => !existingIdsX.has(p.id))

// Specific Redmi Note 14 SE 5G (India, Aug 7, 2025)
const redmiNote14SE5G = makeGenPhone("Redmi", "Redmi Note 14 SE 5G", 2025, { releaseDateExact: "2025-08-07" })

// Redmi K series
const redmiKLines = [
  "Redmi K20 / Redmi K20 Pro (2019)",
  "Redmi K30 / Redmi K30 Pro / Redmi K30S Ultra (2020)",
  "Redmi K40 / Redmi K40 Pro / Redmi K40 Pro+ / Redmi K40 Gaming (2021)",
  "Redmi K50 / Redmi K50 Pro / Redmi K50 Gaming (2022)",
  "Redmi K60 / Redmi K60 Pro / Redmi K60E (2023)",
  "Redmi K70 / Redmi K70 Pro / Redmi K70 Ultra (2024)",
  "Redmi K80 / Redmi K80 Pro (2025)",
]
const redmiKGenerated: Phone[] = redmiKLines
  .flatMap((line) => {
    const yearMatch = line.match(/(20\d{2})/)
    const year = yearMatch ? parseInt(yearMatch[1], 10) : null
    const names = line.replace(/\(.*\)/, "").trim().split("/").map((s) => s.trim())
    return names.map((n) => makeGenPhone("Redmi", n, year))
  })
  .filter((p) => !existingIdsX.has(p.id))

// Redmi A series
const redmiALines = [
  "Redmi A1 (2022)",
  "Redmi A2 / Redmi A2+ (2023)",
  "Redmi A3 / Redmi A3+ (2024)",
  "Redmi A4 (2025)",
]
const redmiAGenerated: Phone[] = redmiALines
  .flatMap((line) => {
    const year = parseInt(line.match(/(20\d{2})/)?.[1] || "0", 10)
    const names = line.replace(/\(.*\)/, "").trim().split("/").map((s) => s.trim())
    return names.map((n) => makeGenPhone("Redmi", n, year))
  })
  .filter((p) => !existingIdsX.has(p.id))

// Other Redmi lines (Turbo, X, Pro, Plus, S)
const redmiOtherLines = [
  "Redmi Note 12 Turbo (2023)",
  "Redmi Note 11X (2021)",
  "Redmi Pro (2016)",
  "Redmi Pro 2 (2020)",
  "Redmi 9 Power (2020)",
  "Redmi 10 Prime (2021)",
  "Redmi 9S (2020)",
  "Redmi 10S (2021)",
]
const redmiOtherGenerated: Phone[] = redmiOtherLines
  .map((line) => {
    const year = parseInt(line.match(/(20\d{2})/)?.[1] || "0", 10)
    const name = line.replace(/\(.*\)/, "").trim()
    return makeGenPhone("Redmi", name, year)
  })
  .filter((p) => !existingIdsX.has(p.id))

// POCO series
const pocoLines = [
  "POCO F1 (2018)",
  "POCO F2 Pro (2020)",
  "POCO X2 (2020)",
  "POCO X3 (2020)",
  "POCO X3 NFC (2020)",
  "POCO X3 Pro (2021)",
  "POCO F3 (2021)",
  "POCO F3 GT (2021)",
  "POCO X4 Pro 5G (2022)",
  "POCO X4 GT (2022)",
  "POCO M4 Pro 5G (2021)",
  "POCO M4 Pro (2022)",
  "POCO M5 (2022)",
  "POCO M6 Pro 5G (2023)",
  "POCO M6 Plus 5G (2023)",
  "POCO M7 (2024)",
  "POCO M7 Pro 5G (2024)",
  "POCO M7 Plus 5G (2024)",
  "POCO F6 (2024)",
  "POCO F6 Pro (2024)",
  "POCO F6 Ultra (2024)",
  "POCO F7 (2025)",
  "POCO F7 Pro (2025)",
  "POCO F7 Ultra (2025)",
  "POCO X6 (2024)",
  "POCO X6 Pro (2024)",
  "POCO X6 Neo 5G (2024)",
  "POCO X7 (2025)",
  "POCO X7 Pro (2025)",
  "POCO X7 Pro Iron Man Edition (2025)",
  "POCO C31 (2020)",
  "POCO C3 (2020)",
  "POCO C50 (2022)",
  "POCO C51 (2022)",
  "POCO C55 (2023)",
  "POCO C61 (2024)",
  "POCO C65 (2024)",
  "POCO C71 (2025)",
  "POCO C75 (2025)",
  "POCO C85 (2025)",
]
const pocoGenerated: Phone[] = pocoLines
  .map((line) => {
    const year = parseInt(line.match(/(20\d{2})/)?.[1] || "0", 10)
    const name = line.replace(/\(.*\)/, "").trim()
    const category = name.startsWith("POCO F")
      ? "flagship"
      : name.startsWith("POCO X")
      ? "gaming"
      : name.startsWith("POCO M")
      ? "mid-range"
      : name.startsWith("POCO C")
      ? "budget"
      : deriveCategory(name, "POCO")
    return makeGenPhone("POCO", name, year, { category })
  })
  .filter((p) => !existingIdsX.has(p.id))

phones.push(
  ...xiaomiGenerated,
  ...redmiGeneratedBase,
  ...redmiNoteGenerated,
  ...(existingIdsX.has(redmiNote14SE5G.id) ? [] : [redmiNote14SE5G]),
  ...redmiKGenerated,
  ...redmiAGenerated,
  ...redmiOtherGenerated,
  ...pocoGenerated,
)

// Manual specification overrides for selected models (more accurate than placeholders)
const phoneOverrides: Partial<Record<string, Partial<Phone>>> = {
  "redmi-note-14-se-5g": {
    brand: "Redmi",
    name: "Redmi Note 14 SE 5G",
    price: 179, // ~₹14,999 converted to USD for consistency
    image: "/placeholder.jpg",
    images: ["/placeholder.jpg"],
    specifications: {
      display: { size: '6.67"', resolution: "2400 × 1080", type: "AMOLED", refreshRate: "120Hz" },
      processor: { chipset: "—", cpu: "—", gpu: "—" },
      memory: { ram: ["6GB", "8GB"], storage: ["128GB", "256GB"] },
      camera: { rear: "50MP Main + 2MP Depth", front: "13MP", features: ["AI mode", "Night mode", "HDR"] },
      battery: { capacity: "5000mAh", charging: "33W wired", wireless: false },
      connectivity: { network: ["5G", "4G LTE"], wifi: "Wi‑Fi 6", bluetooth: "5.2", nfc: false },
      design: { dimensions: "—", weight: "—", colors: ["Black", "Blue", "Green"], material: "—" },
      os: "Android 15",
    },
    features: ["AMOLED display", "50MP camera", "Android 15", "IP64"],
    pros: ["Affordable 5G", "AMOLED screen", "Latest Android"],
    cons: ["Basic secondary cameras", "No wireless charging"],
    rating: 0,
    reviewCount: 0,
    releaseDate: "2025-08-07",
    availability: "available",
    category: "mid-range",
  },
  "xiaomi-14": {
    brand: "Xiaomi",
    name: "Xiaomi 14",
    price: 799,
    specifications: {
      display: { size: '6.36"', resolution: "2670 × 1200", type: "LTPO AMOLED", refreshRate: "120Hz" },
      processor: { chipset: "Snapdragon 8 Gen 3", cpu: "Octa-core", gpu: "Adreno 750" },
      memory: { ram: ["8GB", "12GB"], storage: ["256GB", "512GB", "1TB"] },
      camera: { rear: "50MP Main + 50MP Ultra Wide + 50MP Telephoto", front: "32MP", features: ["Leica optics", "OIS", "4K video"] },
      battery: { capacity: "4610mAh", charging: "90W wired, 50W wireless", wireless: true },
      connectivity: { network: ["5G", "4G LTE"], wifi: "Wi‑Fi 7", bluetooth: "5.4", nfc: true },
      design: { dimensions: "152.8 × 71.5 × 8.2mm", weight: "193g", colors: ["Black", "Green", "White"], material: "Glass/Aluminum" },
      os: "Android 14 with HyperOS",
    },
    features: ["Leica camera", "120Hz LTPO", "Wi‑Fi 7"],
    pros: ["Excellent cameras", "Bright display", "Strong performance"],
    cons: ["No microSD", "Premium price"],
    rating: 0,
    reviewCount: 0,
    releaseDate: "2023-11-01",
    availability: "available",
    category: "flagship",
  },
}

// Apply overrides by id
for (let i = 0; i < phones.length; i++) {
  const override = phoneOverrides[phones[i].id]
  if (override) {
    phones[i] = {
      ...phones[i],
      ...override,
      specifications: {
        ...phones[i].specifications,
        ...override.specifications,
        display: { ...phones[i].specifications.display, ...override.specifications?.display },
        processor: { ...phones[i].specifications.processor, ...override.specifications?.processor },
        memory: { ...phones[i].specifications.memory, ...override.specifications?.memory },
        camera: { ...phones[i].specifications.camera, ...override.specifications?.camera },
        battery: { ...phones[i].specifications.battery, ...override.specifications?.battery },
        connectivity: { ...phones[i].specifications.connectivity, ...override.specifications?.connectivity },
        design: { ...phones[i].specifications.design, ...override.specifications?.design },
      },
    }
  }
}

export const blogPosts: BlogPost[] = [
  {
    id: "iphone-15-review",
    title: "iPhone 15 Pro Review: The Titanium Revolution",
    excerpt: "Apple's latest flagship brings titanium build quality and USB-C to the iPhone lineup.",
    content: "Full review content here...",
    image: "/iphone-15-pro-review-hero.jpg",
    author: "Sarah Johnson",
    publishedAt: "2023-09-25",
    category: "review",
    tags: ["iPhone", "Apple", "Flagship"],
    readTime: 8,
  },
  {
    id: "android-vs-ios-2024",
    title: "Android vs iOS in 2024: Which is Better?",
    excerpt: "A comprehensive comparison of the two major mobile operating systems.",
    content: "Comparison content here...",
    image: "/android-vs-ios-comparison.jpg",
    author: "Mike Chen",
    publishedAt: "2024-01-15",
    category: "comparison",
    tags: ["Android", "iOS", "Comparison"],
    readTime: 12,
  },
]
