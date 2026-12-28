export const site = {
  name: "Mahmoud Elmaghraby",
  title: "Mahmoud Elmaghraby | Mobile Software Engineer",
  url: "https://elmaghraby-portfolio.vercel.app",
  role: "Mobile Software Engineer",
  email: "mahmoudelmaghraby515@gmail.com",
  linkedin: "https://www.linkedin.com/in/elmaghraby515/",
  github: "https://github.com/mahmoudelmaghraby",
  cv: "/Mahmoud-Elmaghraby-CV.pdf",
  teachingCv: "/Mahmoud-Elmaghraby-Teaching-CV.pdf",
  availability: "Open for High-Impact Projects / SaaS Consulting",
} as const;

export const about =
  "I have 4+ years of experience in cross-platform and native mobile app development, specializing in architecting secure, high-performance Flutter applications for SaaS products, ERP systems, POS solutions, and E-commerce platforms.";

export const metrics = [
  { value: "99.9%", label: "Crash-Free Rate", pulse: true },
  { value: "4+", label: "Years Mobile Architecture", pulse: false },
  { value: "SaaS / ERP / POS", label: "Scalable Systems", pulse: false },
] as const;

export const architecture = [
  {
    id: "presentation",
    name: "Presentation",
    nodes: ["Flutter UI", "Cubit/BLOC", "Framer Motion"],
  },
  {
    id: "domain",
    name: "Domain",
    nodes: ["UseCases", "Entities", "Repository Interfaces"],
  },
  {
    id: "data",
    name: "Data",
    nodes: ["Dio (REST API)", "Hive (Offline Cache)", "SignalR/WebSockets"],
  },
] as const;

export const experience = [
  {
    role: "Flutter Software Engineer",
    company: "SIT",
    period: "08/2026 - Present",
    detail:
      "Built the Ithnain diabetes care & coaching app (patient + coach) single-handedly, and contributed to GLX, Alsaifco's multi-role car-wash platform on Android, iOS & Windows Desktop POS: 4jawaly SMS, 56-type deep-linking, ZATCA reports & Arabic thermal printing.",
    current: true,
  },
  {
    role: "Flutter Software Engineer",
    company: "Sadara Investments",
    period: "02/2024 - 07/2026",
    detail: "Flutter engineering for investment products.",
    current: false,
  },
  {
    role: "Mobile Software Engineer",
    company: "IGS & Partners",
    period: "Partner projects",
    detail: "Mobile work delivered with partner teams.",
    current: false,
  },
  {
    role: "Software Engineer",
    company: "Defense Ministry",
    period: "11/2021 - 10/2023",
    detail: "Egyptian Armed Forces.",
    current: false,
  },
] as const;

export const projects = [
  {
    id: "ithnain",
    title: "Ithnain app",
    subtitle: "Diabetes care & coaching platform: patient app + coach app",
    badge: "Featured / Biggest project",
    featured: true,
    description:
      "Built the entire app single-handedly, end to end: UI, backend/API integration, and third-party services. One Flutter codebase serves both patients and their diabetes coaches, in Arabic (RTL) and English.",
    highlights: [
      "Patient app: glucose, insulin, meal and activity logging, 14/30/90-day trends, coach matching, care packages, and session booking.",
      "Coach app: patient medical files, schedules, per-patient reminders, session briefs, notes, and an active/archived chat inbox.",
      "ZEGOCLOUD video/voice calls with full-screen ringing, Firestore chat with media and voice notes, and FCM push notifications.",
      "Hands-on integration experience with PayTabs payments and Oracle OCI Object Storage over an Oracle APEX/ORDS REST backend.",
    ],
    stats: [
      { value: "43", label: "Feature modules" },
      { value: "148", label: "Screens" },
      { value: "55", label: "Cubits" },
      { value: "~280", label: "API endpoints" },
      { value: "3,079", label: "AR/EN strings" },
    ],
    tags: ["Flutter", "Clean Architecture", "Cubit", "get_it", "go_router", "Dio", "Firebase", "ZEGOCLOUD", "PayTabs", "Oracle OCI"],
    icon: "/images/ithnain-icon.png",
    images: ["/images/ithnain-1.webp", "/images/ithnain-2.webp", "/images/ithnain-3.webp", "/images/ithnain-4.webp", "/images/ithnain-5.webp", "/images/ithnain-6.webp", "/images/ithnain-7.webp", "/images/ithnain-8.webp", "/images/ithnain-9.webp"],
    appStore: null,
    playStore: "https://play.google.com/store/apps/details?id=com.sitksa.sokkari",
    iosStatus: "iOS release in progress",
  },
  {
    id: "glx",
    title: "GLX",
    subtitle:
      "3 roles in one codebase: Customers, Technicians, and Admin / Branch Managers",
    badge: "Featured · Multi-Platform POS",
    featured: true,
    description:
      "Multi-role car wash & auto-care management platform built at SIT for Alsaifco (Saudi Arabia). Contributed as a Flutter Software Engineer on the team (Aug 2026 - Present). One Flutter codebase serves System Admin & Branch Managers, Technicians/Staff, and Customers across Android, iOS, and Windows Desktop POS. 48 feature modules (22 Admin/Manager, 12 Customer, 3 Staff, 11 Shared), 126 screens, 102 routes, 63 Cubits/Blocs, and 136+ REST APIs.",
    highlights: [
      "System Admin & Branch Managers: mobile plus a standalone Windows Desktop POS (.exe) with 22 admin modules covering POS checkout, branches, tracks, employees, corporate contracts & invoices, coupons, and ZATCA reports.",
      "Technicians / Staff: live wash queue management and real-time car-wash status transitions (pending → in progress → completed), wash track assignments, live client/vehicle lookup, and gift-redemption approvals.",
      "Customers (Android & iOS): multi-vehicle booking, GPS nearest-branch discovery, flexible wash gifting, subscription packages, loyalty rewards, and auto-care store checkout.",
      "4jawaly SMS integration (backend-driven): powers phone OTP authentication and automated admin coupon SMS dispatch, with live delivery status feedback in the Admin UI.",
      "Lifecycle-safe notification deep-linking: a unit-tested NotificationRouteResolver (24 unit tests) on go_router (102 named routes) + FCM maps 56 notification types per role across foreground, background, and cold-start, with pending-payload buffering, Splash/Login race-condition guards, and on-demand API hydration before opening detail screens.",
      "Arabic RTL thermal printing & ZATCA e-invoicing: solves Arabic RTL shaping on ESC/POS thermal printers (Sunmi & USB/Bluetooth) via widget-screenshot receipt rendering with embedded ZATCA QR codes, plus ZATCA tax-reconciled financial reports (pre-tax/VAT/post-tax discount math) with Excel (Syncfusion XlsIO) and PDF exports.",
    ],
    stats: [
      { value: "48", label: "Feature modules" },
      { value: "126", label: "Screens" },
      { value: "63", label: "Cubits/Blocs" },
      { value: "136+", label: "API endpoints" },
      { value: "3", label: "Platforms" },
    ],
    tags: [
      "Flutter",
      "Clean Architecture",
      "Cubit/BLoC",
      "Windows Desktop POS",
      "4jawaly SMS",
      "Deep Linking",
      "ZATCA Reports",
      "Thermal Printing",
      "REST API",
      "AR/EN RTL",
    ],
    icon: "/images/glx-icon.png",
    images: [
      "/images/glx-1.webp",
      "/images/glx-2.webp",
      "/images/glx-3.webp",
      "/images/glx-4.webp",
      "/images/glx-5.webp",
      "/images/glx-6.webp",
    ],
    appStore: "https://apps.apple.com/sa/app/id6785399196",
    playStore: "https://play.google.com/store/apps/details?id=com.sitksa.glx_wash",
  },
  {
    id: "family-park",
    title: "Family Park app",
    description:
      "Ticketing and park-pass app for a 70-acre family park: entry tickets, packages and activity tickets, in-app payment, and a barcode pass scanned at the gate. Built the whole app from scratch, end to end, in Flutter with Clean Architecture, MVVM and Cubit.",
    images: ["/images/family-park.jpeg", "/images/family-park-2.jpg", "/images/family-park-3.jpg"],
    appStore: "https://apps.apple.com/sa/app/id6737783001",
    playStore: "https://play.google.com/store/apps/details?id=com.sadara.familypark",
  },
  {
    id: "safi-mart",
    title: "Safi Mart app",
    description:
      "Grocery delivery app: catalog, cart, checkout and order history, with the order delivered to the customer's address. Built the whole app from scratch, end to end, on the store's REST APIs with a payment gateway.",
    images: ["/images/safi-mart.jpeg", "/images/safi-mart-2.jpg"],
    appStore: "https://apps.apple.com/sa/app/id6456607778",
    playStore: "https://play.google.com/store/apps/details?id=com.sadara.safi",
  },
  {
    id: "banzinty",
    title: "Banzinty App",
    description:
      "Scan-and-pay app for a fuel-station network: pay for fuel and station-store items, find the nearest station, and collect rewards. Built the whole app from scratch, end to end, with Google Maps and live updates over WebSockets.",
    images: ["/images/banzinty-1.webp", "/images/banzinty-2.webp", "/images/banzinty-3.webp", "/images/banzinty-4.webp"],
    appStore: null,
    playStore: "https://play.google.com/store/apps/details?id=com.sadara.banzintyapps",
  },
] as const;

export const teachingCredential =
  "Judge at the Afro-Asian Forum for Innovation and Technology (AAFFIAT) for three consecutive years, including the Software Leaders category; a technical judge on the Mobile App Hackathon and Sustainability track at the 9th edition; and coach of the Nile Schools teams that took every first place in the Mobile Development track.";

export const teachingRecord = [
  "Teaching programming, Android and Flutter since 2024 to adults, university students and children.",
  "Runs Scratch and MIT App Inventor tracks for school-age students, and mentors the teams that enter the forum's competitions.",
  "Judged the Gaming and Software tracks at the February qualifiers; the students he coached went on to represent Egypt at the international finals in Aswan.",
] as const;

export const teachingCourse = {
  title: "Flutter Course in Arabic",
  url: "https://youtube.com/@mahmoudelmaghraby515",
  handle: "youtube.com/@mahmoudelmaghraby515",
  cover: "/images/flutter-course-cover.jpg",
  coverWidth: 2560,
  coverHeight: 1440,
  lessons: 149,
  summary:
    "A complete Flutter course in Arabic: 149 short lessons, free on YouTube, built for absolute beginners. One topic and one runnable example per lesson, from Dart basics to a working Flutter app.",
  tags: ["Dart", "Flutter", "BLoC", "Firebase"],
} as const;

export const mentorshipMetrics = [
  { mark: "🥇", value: "1st Place", label: "Winning Team Mentored" },
  { mark: "⭐", value: "86.67 / 100", label: "Facilitator NPS at CIC" },
  { mark: "👨‍⚖️", value: "Hackathon Judge", label: "Technical Evaluation" },
] as const;

export const mentorshipTags = ["Flutter", "BLoC", "Android Native", "Mentorship"] as const;

export const mentorshipFilters = [
  { id: "all", label: "All Photos" },
  { id: "judging", label: "Hackathon Judging" },
  { id: "wins", label: "Student Victories" },
  { id: "bootcamp", label: "Bootcamps" },
] as const;

export const mentorship = [
  {
    image: "/images/mentorship/competition-judge.jpeg",
    category: "judging",
    badge: "👨‍⚖️ Judge",
    alt: "Judging a student project at the Afro-Asian Forum",
    caption: "Evaluating innovative Flutter and mobile projects as competition judge",
    width: 2048,
    height: 1365,
  },
  {
    image: "/images/mentorship/competition-judge2.jpeg",
    category: "judging",
    badge: "👨‍⚖️ Judge",
    alt: "Hackathon judging session with student teams",
    caption: "Hackathon judging with student teams",
    width: 2048,
    height: 1365,
  },
  {
    image: "/images/mentorship/competition-judge3.jpeg",
    category: "judging",
    badge: "👨‍⚖️ Judge",
    alt: "Reviewing a student presentation during judging",
    caption: "Reviewing a student presentation",
    width: 2048,
    height: 1365,
  },
  {
    image: "/images/mentorship/competition-judge4.jpeg",
    category: "judging",
    badge: "👨‍⚖️ Judge",
    alt: "Technical evaluation at a coding competition",
    caption: "Technical evaluation at a coding competition",
    width: 1280,
    height: 853,
  },
  {
    image: "/images/mentorship/competition-judge5.jpeg",
    category: "judging",
    badge: "👨‍⚖️ Judge",
    alt: "Students presenting a project to the judging panel",
    caption: "Students presenting to the judging panel",
    width: 2048,
    height: 1365,
  },
  {
    image: "/images/mentorship/competition-judge6.jpeg",
    category: "judging",
    badge: "👨‍⚖️ Judge",
    alt: "Judging floor at the innovation forum",
    caption: "Judging floor at the innovation forum",
    width: 2048,
    height: 1365,
  },
  {
    image: "/images/mentorship/competition-judge7.jpeg",
    category: "judging",
    badge: "👨‍⚖️ Judge",
    alt: "Mentor reviewing student work during the competition",
    caption: "Mentor review during the competition",
    width: 1280,
    height: 853,
  },
  {
    image: "/images/mentorship/techno-space-win.jpeg",
    category: "wins",
    badge: "🥇 1st Place",
    alt: "Student team mentored to first place at Techno Space",
    caption: "Mentored student team securing 1st place in a programming competition",
    width: 1280,
    height: 853,
  },
  {
    image: "/images/mentorship/techno-space-win2.jpeg",
    category: "wins",
    badge: "🥇 1st Place",
    alt: "Winning student team after the programming competition",
    caption: "Winning student team after the programming competition",
    width: 2048,
    height: 1365,
  },
  {
    image: "/images/mentorship/techno-space-win3.jpeg",
    category: "wins",
    badge: "🥇 1st Place",
    alt: "Award moment for the mentored student team",
    caption: "Award moment for the mentored student team",
    width: 1280,
    height: 853,
  },
  {
    image: "/images/mentorship/cic-bootcamp.jpeg",
    category: "bootcamp",
    badge: "🎓 Instructor",
    alt: "Recognition for leading the Applied Flutter UI Development bootcamp at CIC",
    caption: "Applied Flutter UI Development bootcamp at CIC",
    width: 540,
    height: 1204,
  },
] as const;

export const navLinks = [
  { href: "#impact", label: "Impact" },
  { href: "#work", label: "Simulator" },
  { href: "#experience", label: "Path" },
  { href: "#mentorship", label: "Mentorship" },
  { href: "#architecture", label: "Architecture" },
] as const;
