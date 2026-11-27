// config.js
import sabyshopPreview from './sabyshop-preview.png';

const PORTFOLIO_CONFIG = {
  profile: {
    name: "Korb Sameth",
    title: "Telegram Bot & Frontend Developer",
    email: "korbsameth@gmail.com",
    phone: "0972089305",
    githubProfile: "https://github.com/korbsameth", // Replace with your actual GitHub profile if different
    telegramBot: "https://t.me/Sabyshop_bot",
    location: "Sangkat Chrouy Changvar, Khan Chrouy Changvar, Phnom Penh, Cambodia",
    education: "Norton University — Year 3, Software Development",
    aboutMe: "I am a passionate developer specializing in building intelligent automation workflows using Telegram Bots and crafting modern, interactive, and responsive web user interfaces. With 1 year of experience in Telegram bots and 5 months in frontend development, I focus on writing clean, efficient, and user-centric code.",
    experience: {
      telegramBot: "1 Year",
      frontend: "5 Months",
      digitalMarketing: "6 Months",
      fullStackSpring: "4 Months",
      databaseAnalysis: "3 Months",
      sqlPostgres: "6 Months"
    },
    experienceStats: [
      { id: "exp-bot", label: "Telegram Bot Experience", value: "1 Year", icon: "ri-telegram-fill", glow: "glow-indigo" },
      { id: "exp-frontend", label: "Frontend Web Experience", value: "5 Months", icon: "ri-code-s-slash-line", glow: "glow-violet" },
      { id: "exp-marketing", label: "Digital Marketing", value: "6 Months", icon: "ri-megaphone-line", glow: "glow-indigo" },
      { id: "exp-postgres", label: "SQL & PostgreSQL", value: "6 Months", icon: "ri-database-2-line", glow: "glow-violet" },
      { id: "exp-spring", label: "Full-Stack Spring Developer", value: "4 Months", icon: "ri-leaf-line", glow: "glow-indigo" },
      { id: "exp-db-analysis", label: "Database Analysis", value: "3 Months", icon: "ri-bar-chart-grouped-line", glow: "glow-violet" }
    ]
  },
  skills: {
    frontend: ["HTML5", "CSS3 / Flexbox / Grid", "JavaScript (ES6+)", "Responsive Design", "Modern UI/UX Principles"],
    backendAndBot: [
      "Python",
      "Telegram Bot API",
      "Asyncio / Multiprocessing",
      "Java",
      "Spring Boot",
      { name: "Full-Stack Spring Developer", exp: "4 Months" },
      "Maven"
    ],
    databaseAndAnalysis: [
      { name: "SQL & PostgreSQL", exp: "6 Months" },
      { name: "Database Analysis", exp: "3 Months" },
      "SQLite / aiosqlite",
      "SQL Server",
      "pgAdmin",
      "JSON Data Modeling"
    ],
    tools: [
      "Video Editing",
      "Animation & Motion Graphics",
      { name: "Digital Marketing", exp: "6 Months" },
      "Git & GitHub",
      "REST APIs",
      "Bakong KHQR Payments"
    ]
  },
  projects: [
    {
      id: "sabyshop-com",
      featured: true,
      badge: "Live Platform",
      title: "Saby Shop — Automated Digital Marketplace",
      description: "A live full-stack digital products marketplace (sabyshop.com) for game keys, subscriptions, accounts, and gift cards. Features 15–25 second instant automated delivery, ABA Bank KHQR payment verification, multi-seller onboarding, order tracking, and integrated SAKU AI support.",
      image: sabyshopPreview,
      tags: ["React", "Vite", "Spring Boot", "ABA Bank KHQR", "SAKU AI", "Cloudflare Pages"],
      links: {
        live: "https://sabyshop.com"
      }
    },
    {
      id: "saby-shop-bot",
      title: "Saby Shop Telegram Bot",
      description: "An advanced, full-featured e-commerce Telegram bot. It features a complete admin panel for managing stock, bulk importing accounts (email:password), setting per-category discounts, and integrating Bakong KHQR for seamless local payment checkouts. Users can easily view products and retrieve their purchase history via the 'My Orders' panel.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60", // Premium dynamic abstract image
      tags: ["Python", "Telegram API", "aiosqlite", "Bakong KHQR"],
      links: {
        live: "https://t.me/Sabyshop_bot",
        github: "https://github.com/korbsameth/saby-shop-bot" // Replace with your actual repo link
      }
    },
    {
      id: "saby-shop-web",
      title: "Saby Shop Frontend",
      description: "A clean and responsive e-commerce web storefront that connects with the shop ecosystem. It features an interactive product catalog, intuitive cart management, and user-friendly checkout and purchase success flows with smooth CSS animations.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60", // Premium business storefront mockup image
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
      links: {
        live: "#", // Live link if available, or placeholder
        github: "https://github.com/korbsameth/sabyshop-frontend" // Replace with your actual repo link
      }
    }
  ]
};
export default PORTFOLIO_CONFIG;
