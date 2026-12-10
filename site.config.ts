import type { SiteConfig } from "#shared/seo";

// Project #21 · Home, Building & Farm · local: http://localhost:4204
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Agriculture Tools",
  tagline: "Free Agriculture Tools tools that run in your browser",
  description: "Agriculture Tools for farmers, dairy and poultry owners: Crop fertilizer calculator, Wheat/rice yield estimator, Irrigation water calculator, Tube well solar size calculator, Livestock feed calculator, Milk yield and profit calculator, Poultry farm profit calculator, Mandi rate tracker, Land lease (theka) calculator, Pesticide mix calculator, Goat/sheep Qurbani weight estimator, Tractor fuel cost calculator, Kitchen garden planner, Fish farm stocking calculator, Seed rate calculator, Animal pregnancy due date, Agri weather planner, Crop calendar for Pakistan, Farm loan installment calculator, Greenhouse cost estimator. Free tools that run in your browser — your files never leave your device.",
  url: "https://toolvanta-farmcalc.netlify.app",
  theme: { accent: "#89ea7b" },
  tools: [
    { slug: "", name: "Crop fertilizer calculator", description: "Crop fertilizer calculator — Urea/DAP per acre. Free, private and works in your browser; nothing is uploaded." },
    { slug: "wheat-rice-yield-estimator", name: "Wheat/rice yield estimator", description: "Wheat/rice yield estimator — Per acre. Free, private and works in your browser; nothing is uploaded." },
    { slug: "irrigation-water-calculator", name: "Irrigation water calculator", description: "Irrigation water calculator — Hours per acre. Free, private and works in your browser; nothing is uploaded." },
    { slug: "tube-well-solar-size-calculator", name: "Tube well solar size calculator", description: "Tube well solar size calculator — Pump and panels. Free, private and works in your browser; nothing is uploaded." },
    { slug: "livestock-feed-calculator", name: "Livestock feed calculator", description: "Livestock feed calculator — Per animal per day. Free, private and works in your browser; nothing is uploaded." },
    { slug: "milk-yield-and-profit-calculator", name: "Milk yield and profit calculator", description: "Milk yield and profit calculator — Dairy farm. Free, private and works in your browser; nothing is uploaded." },
    { slug: "poultry-farm-profit-calculator", name: "Poultry farm profit calculator", description: "Poultry farm profit calculator — Broiler batch profit. Free, private and works in your browser; nothing is uploaded." },
    { slug: "mandi-rate-tracker", name: "Mandi rate tracker", description: "Mandi rate tracker — Crop prices by city. Free, private and works in your browser; nothing is uploaded." },
    { slug: "land-lease-theka-calculator", name: "Land lease (theka) calculator", description: "Land lease (theka) calculator — Yearly rent per acre. Free, private and works in your browser; nothing is uploaded." },
    { slug: "pesticide-mix-calculator", name: "Pesticide mix calculator", description: "Pesticide mix calculator — Per tank. Free, private and works in your browser; nothing is uploaded." },
    { slug: "goat-sheep-qurbani-weight-estimator", name: "Goat/sheep Qurbani weight estimator", description: "Goat/sheep Qurbani weight estimator — By measurements. Free, private and works in your browser; nothing is uploaded." },
    { slug: "tractor-fuel-cost-calculator", name: "Tractor fuel cost calculator", description: "Tractor fuel cost calculator — Per acre. Free, private and works in your browser; nothing is uploaded." },
    { slug: "kitchen-garden-planner", name: "Kitchen garden planner", description: "Kitchen garden planner — What to grow by month. Free, private and works in your browser; nothing is uploaded." },
    { slug: "fish-farm-stocking-calculator", name: "Fish farm stocking calculator", description: "Fish farm stocking calculator — Fish per pond size. Free, private and works in your browser; nothing is uploaded." },
    { slug: "seed-rate-calculator", name: "Seed rate calculator", description: "Seed rate calculator — Seed per acre. Free, private and works in your browser; nothing is uploaded." },
    { slug: "animal-pregnancy-due-date", name: "Animal pregnancy due date", description: "Animal pregnancy due date — Cow, buffalo, goat. Free, private and works in your browser; nothing is uploaded." },
    { slug: "agri-weather-planner", name: "Agri weather planner", description: "Agri weather planner — When to spray or irrigate. Free, private and works in your browser; nothing is uploaded." },
    { slug: "crop-calendar-for-pakistan", name: "Crop calendar for Pakistan", description: "Crop calendar for Pakistan — Sowing and harvest dates. Free, private and works in your browser; nothing is uploaded." },
    { slug: "farm-loan-installment-calculator", name: "Farm loan installment calculator", description: "Farm loan installment calculator — Kissan loans. Free, private and works in your browser; nothing is uploaded." },
    { slug: "greenhouse-cost-estimator", name: "Greenhouse cost estimator", description: "Greenhouse cost estimator — Tunnel farming. Free, private and works in your browser; nothing is uploaded." },
  ],
};
