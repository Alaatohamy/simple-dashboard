import type { Employee, Product } from "@/types"

export const EMPLOYEES: Employee[] = [
  { id: 1, name: "Sarah Johnson", email: "sarah.johnson@company.com", department: "Engineering", role: "Senior Engineer", status: "active", salary: 120000, joinDate: "2021-03-15", location: "New York" },
  { id: 2, name: "Ahmed Al-Rashid", email: "ahmed.rashid@company.com", department: "Design", role: "UI/UX Lead", status: "active", salary: 95000, joinDate: "2020-07-01", location: "Dubai" },
  { id: 3, name: "Maria Garcia", email: "maria.garcia@company.com", department: "Marketing", role: "Marketing Manager", status: "active", salary: 85000, joinDate: "2019-11-20", location: "Madrid" },
  { id: 4, name: "James Chen", email: "james.chen@company.com", department: "Engineering", role: "Backend Developer", status: "on_leave", salary: 110000, joinDate: "2022-01-10", location: "San Francisco" },
  { id: 5, name: "Fatima Al-Hassan", email: "fatima.hassan@company.com", department: "HR", role: "HR Specialist", status: "active", salary: 72000, joinDate: "2021-06-14", location: "Riyadh" },
  { id: 6, name: "Daniel Schmidt", email: "daniel.schmidt@company.com", department: "Finance", role: "Financial Analyst", status: "active", salary: 88000, joinDate: "2020-04-03", location: "Berlin" },
  { id: 7, name: "Priya Patel", email: "priya.patel@company.com", department: "Engineering", role: "DevOps Engineer", status: "active", salary: 115000, joinDate: "2021-09-22", location: "London" },
  { id: 8, name: "Omar Khalid", email: "omar.khalid@company.com", department: "Sales", role: "Sales Director", status: "inactive", salary: 105000, joinDate: "2018-12-01", location: "Cairo" },
  { id: 9, name: "Emma Wilson", email: "emma.wilson@company.com", department: "Design", role: "Graphic Designer", status: "active", salary: 78000, joinDate: "2022-03-08", location: "Toronto" },
  { id: 10, name: "Lucas Moreau", email: "lucas.moreau@company.com", department: "Engineering", role: "Frontend Developer", status: "active", salary: 98000, joinDate: "2021-11-15", location: "Paris" },
  { id: 11, name: "Nour Mansour", email: "nour.mansour@company.com", department: "Marketing", role: "Content Strategist", status: "active", salary: 68000, joinDate: "2023-01-02", location: "Beirut" },
  { id: 12, name: "Carlos Rivera", email: "carlos.rivera@company.com", department: "Operations", role: "Operations Manager", status: "active", salary: 92000, joinDate: "2019-08-19", location: "Mexico City" },
  { id: 13, name: "Sophie Dubois", email: "sophie.dubois@company.com", department: "Finance", role: "CFO", status: "active", salary: 180000, joinDate: "2017-05-23", location: "Lyon" },
  { id: 14, name: "Ravi Kumar", email: "ravi.kumar@company.com", department: "Engineering", role: "ML Engineer", status: "active", salary: 130000, joinDate: "2022-06-01", location: "Bangalore" },
  { id: 15, name: "Isabella Rossi", email: "isabella.rossi@company.com", department: "Sales", role: "Account Executive", status: "on_leave", salary: 82000, joinDate: "2020-10-14", location: "Milan" },
  { id: 16, name: "Yusuf Al-Amri", email: "yusuf.amri@company.com", department: "HR", role: "Talent Acquisition", status: "active", salary: 74000, joinDate: "2021-02-28", location: "Muscat" },
  { id: 17, name: "Anna Kowalski", email: "anna.kowalski@company.com", department: "Engineering", role: "QA Engineer", status: "active", salary: 87000, joinDate: "2020-09-07", location: "Warsaw" },
  { id: 18, name: "Tariq Benali", email: "tariq.benali@company.com", department: "Design", role: "Product Designer", status: "inactive", salary: 90000, joinDate: "2021-04-12", location: "Casablanca" },
  { id: 19, name: "Jessica Kim", email: "jessica.kim@company.com", department: "Marketing", role: "SEO Specialist", status: "active", salary: 71000, joinDate: "2022-08-16", location: "Seoul" },
  { id: 20, name: "Michael Brown", email: "michael.brown@company.com", department: "Operations", role: "Supply Chain Analyst", status: "active", salary: 79000, joinDate: "2021-07-30", location: "Chicago" },
  { id: 21, name: "Layla Al-Sayed", email: "layla.sayed@company.com", department: "Finance", role: "Accountant", status: "active", salary: 66000, joinDate: "2023-03-01", location: "Kuwait City" },
  { id: 22, name: "Hiroshi Tanaka", email: "hiroshi.tanaka@company.com", department: "Engineering", role: "Cloud Architect", status: "active", salary: 145000, joinDate: "2019-01-15", location: "Tokyo" },
  { id: 23, name: "Amira Haddad", email: "amira.haddad@company.com", department: "Sales", role: "Sales Manager", status: "active", salary: 98000, joinDate: "2020-05-18", location: "Algiers" },
  { id: 24, name: "Tom Bradley", email: "tom.bradley@company.com", department: "HR", role: "HR Director", status: "active", salary: 115000, joinDate: "2018-03-09", location: "Sydney" },
  { id: 25, name: "Valentina Cruz", email: "valentina.cruz@company.com", department: "Design", role: "Brand Designer", status: "on_leave", salary: 83000, joinDate: "2021-12-06", location: "Buenos Aires" },
];

export const PRODUCTS: Product[] = [
  {
    id: 1, name: "Wireless Noise-Cancelling Headphones", category: "Electronics", brand: "SoundWave", status: "in_stock",
    price: 299.99, rating: 4.7, reviewCount: 2341, createdAt: "2023-01-10",
    description: "Premium wireless headphones with 30-hour battery life and industry-leading noise cancellation. Perfect for travel and work-from-home environments.",
    variants: [
      { id: 1, sku: "SWH-BLK-OS", color: "Black", size: "One Size", stock: 120, price: 299.99 },
      { id: 2, sku: "SWH-WHT-OS", color: "White", size: "One Size", stock: 85, price: 299.99 },
      { id: 3, sku: "SWH-NVY-OS", color: "Navy Blue", size: "One Size", stock: 60, price: 319.99 },
    ]
  },
  {
    id: 2, name: "Ergonomic Mesh Office Chair", category: "Furniture", brand: "ComfortPlus", status: "in_stock",
    price: 549.00, rating: 4.5, reviewCount: 876, createdAt: "2022-11-05",
    description: "Fully adjustable ergonomic chair with lumbar support, breathable mesh back, and 4D armrests. Built for long work sessions.",
    variants: [
      { id: 4, sku: "CPC-BLK-SM", color: "Black", size: "Small", stock: 30, price: 549.00 },
      { id: 5, sku: "CPC-BLK-MD", color: "Black", size: "Medium", stock: 55, price: 549.00 },
      { id: 6, sku: "CPC-BLK-LG", color: "Black", size: "Large", stock: 40, price: 579.00 },
      { id: 7, sku: "CPC-GRY-MD", color: "Gray", size: "Medium", stock: 20, price: 549.00 },
    ]
  },
  {
    id: 3, name: "Mechanical Keyboard Pro", category: "Electronics", brand: "KeyMaster", status: "in_stock",
    price: 189.99, rating: 4.8, reviewCount: 3102, createdAt: "2023-03-22",
    description: "Full-size mechanical keyboard with hot-swappable switches, RGB backlighting, and aluminum chassis.",
    variants: [
      { id: 8, sku: "KMP-RED-TKL", color: "Red Switch", size: "TKL", stock: 200, price: 169.99 },
      { id: 9, sku: "KMP-BLU-TKL", color: "Blue Switch", size: "TKL", stock: 180, price: 169.99 },
      { id: 10, sku: "KMP-BRN-FULL", color: "Brown Switch", size: "Full", stock: 150, price: 189.99 },
    ]
  },
  {
    id: 4, name: "4K Ultra-Wide Monitor 34\"", category: "Electronics", brand: "VisionPro", status: "in_stock",
    price: 899.00, rating: 4.6, reviewCount: 512, createdAt: "2023-05-14",
    description: "34-inch curved ultra-wide monitor with 4K resolution, 144Hz refresh rate, and USB-C connectivity.",
    variants: [
      { id: 11, sku: "VP-34-BLK", color: "Black", size: "34 inch", stock: 45, price: 899.00 },
      { id: 12, sku: "VP-34-SLV", color: "Silver", size: "34 inch", stock: 20, price: 929.00 },
    ]
  },
  {
    id: 5, name: "Standing Desk Electric", category: "Furniture", brand: "DeskRise", status: "in_stock",
    price: 799.00, rating: 4.4, reviewCount: 341, createdAt: "2022-08-30",
    description: "Electric height-adjustable standing desk with memory presets, cable management, and solid bamboo top.",
    variants: [
      { id: 13, sku: "DR-48-BAM", color: "Bamboo", size: "48 inch", stock: 25, price: 799.00 },
      { id: 14, sku: "DR-60-BAM", color: "Bamboo", size: "60 inch", stock: 18, price: 899.00 },
      { id: 15, sku: "DR-60-BLK", color: "Black Oak", size: "60 inch", stock: 15, price: 919.00 },
    ]
  },
  {
    id: 6, name: "USB-C Docking Station", category: "Electronics", brand: "ConnectHub", status: "in_stock",
    price: 149.99, rating: 4.3, reviewCount: 1240, createdAt: "2023-02-11",
    description: "12-in-1 USB-C hub with dual 4K HDMI, Ethernet, 100W PD, SD card slots and multiple USB ports.",
    variants: [
      { id: 16, sku: "CH-12IN1-SLV", color: "Silver", size: "One Size", stock: 300, price: 149.99 },
      { id: 17, sku: "CH-12IN1-BLK", color: "Space Gray", size: "One Size", stock: 275, price: 149.99 },
    ]
  },
  {
    id: 7, name: "Portable SSD 2TB", category: "Storage", brand: "SwiftDrive", status: "in_stock",
    price: 219.99, rating: 4.9, reviewCount: 4521, createdAt: "2023-06-01",
    description: "Pocket-sized SSD with 2000MB/s transfer speeds, shock resistance, and USB-C 3.2 Gen 2 interface.",
    variants: [
      { id: 18, sku: "SD-1TB-BLU", color: "Blue", size: "1TB", stock: 500, price: 129.99 },
      { id: 19, sku: "SD-2TB-BLU", color: "Blue", size: "2TB", stock: 350, price: 219.99 },
      { id: 20, sku: "SD-4TB-BLU", color: "Blue", size: "4TB", stock: 120, price: 389.99 },
    ]
  },
  {
    id: 8, name: "Wireless Charging Pad Pro", category: "Electronics", brand: "ChargeUp", status: "out_of_stock",
    price: 59.99, rating: 4.1, reviewCount: 892, createdAt: "2023-04-17",
    description: "15W fast wireless charging pad compatible with all Qi-enabled devices. Includes smart LED indicator.",
    variants: [
      { id: 21, sku: "CU-WCP-BLK", color: "Black", size: "One Size", stock: 0, price: 59.99 },
      { id: 22, sku: "CU-WCP-WHT", color: "White", size: "One Size", stock: 0, price: 59.99 },
    ]
  },
  {
    id: 9, name: "Webcam 4K Streaming", category: "Electronics", brand: "ClearView", status: "in_stock",
    price: 199.99, rating: 4.6, reviewCount: 1567, createdAt: "2022-10-25",
    description: "Professional 4K webcam with auto-framing, noise-cancelling dual microphones, and HDR support.",
    variants: [
      { id: 23, sku: "CV-4K-BLK", color: "Black", size: "One Size", stock: 90, price: 199.99 },
    ]
  },
  {
    id: 10, name: "Smart LED Desk Lamp", category: "Lighting", brand: "LumiDesk", status: "in_stock",
    price: 89.99, rating: 4.5, reviewCount: 2103, createdAt: "2023-07-08",
    description: "Adjustable color temperature and brightness smart LED lamp with USB-A charging port and touch controls.",
    variants: [
      { id: 24, sku: "LD-SL-WHT", color: "White", size: "Standard", stock: 250, price: 89.99 },
      { id: 25, sku: "LD-SL-BLK", color: "Black", size: "Standard", stock: 200, price: 89.99 },
    ]
  },
  {
    id: 11, name: "Noise-Cancelling Earbuds", category: "Electronics", brand: "SoundWave", status: "in_stock",
    price: 179.99, rating: 4.4, reviewCount: 3341, createdAt: "2023-08-01",
    description: "True wireless earbuds with 8hr battery, ANC, transparency mode, and IPX5 water resistance.",
    variants: [
      { id: 26, sku: "SWE-WHT-OS", color: "White", size: "One Size", stock: 400, price: 179.99 },
      { id: 27, sku: "SWE-BLK-OS", color: "Black", size: "One Size", stock: 380, price: 179.99 },
      { id: 28, sku: "SWE-SAG-OS", color: "Sage Green", size: "One Size", stock: 150, price: 179.99 },
    ]
  },
  {
    id: 12, name: "Laptop Stand Aluminum", category: "Furniture", brand: "RiseUp", status: "discontinued",
    price: 69.99, rating: 4.2, reviewCount: 1876, createdAt: "2021-05-12",
    description: "Adjustable aluminum laptop stand with 6 height levels, heat dissipation vents, and foldable design.",
    variants: [
      { id: 29, sku: "RU-LS-SLV", color: "Silver", size: "One Size", stock: 0, price: 69.99 },
    ]
  },
  {
    id: 13, name: "Bluetooth Speaker XL", category: "Electronics", brand: "BassLine", status: "in_stock",
    price: 129.99, rating: 4.7, reviewCount: 981, createdAt: "2023-09-15",
    description: "Portable 360° speaker with 20-hour battery, IPX7 waterproofing, and dual passive radiators.",
    variants: [
      { id: 30, sku: "BL-XL-BLK", color: "Black", size: "XL", stock: 75, price: 129.99 },
      { id: 31, sku: "BL-XL-RED", color: "Red", size: "XL", stock: 40, price: 129.99 },
      { id: 32, sku: "BL-XL-GRN", color: "Forest Green", size: "XL", stock: 50, price: 139.99 },
    ]
  },
  {
    id: 14, name: "Smart Home Hub", category: "Smart Home", brand: "ConnectHome", status: "in_stock",
    price: 99.99, rating: 4.0, reviewCount: 654, createdAt: "2023-10-01",
    description: "Central hub for managing all smart home devices with voice control, automation routines, and local processing.",
    variants: [
      { id: 33, sku: "CH-HUB-WHT", color: "White", size: "One Size", stock: 110, price: 99.99 },
    ]
  },
  {
    id: 15, name: "Drawing Tablet Pro", category: "Electronics", brand: "ArtBoard", status: "out_of_stock",
    price: 449.99, rating: 4.8, reviewCount: 732, createdAt: "2022-12-20",
    description: "Professional drawing tablet with 8192 pressure levels, tilt recognition, and 16 express keys.",
    variants: [
      { id: 34, sku: "AB-DT-MD", color: "Black", size: "Medium (13\")", stock: 0, price: 449.99 },
      { id: 35, sku: "AB-DT-LG", color: "Black", size: "Large (15.6\")", stock: 0, price: 549.99 },
    ]
  },
];
