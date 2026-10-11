// Standalone ESM test runner for calculator logic
import {
  calculatePrice,
  generateWhatsAppMessage,
  getWhatsAppUrl,
  generateContactFormMessage,
  PACKAGES,
  ADDONS,
  HOTEL_ROOM_PRICE,
  BRIDAL_SUITE_PRICE,
} from "../src/lib/calculator.ts";

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    passed++;
    console.log(`  ✓ ${message}`);
  } else {
    failed++;
    console.error(`  ✗ FAIL: ${message}`);
  }
}

console.log("=== Running Event Calculator Test Suite ===");

// 1. Menu Calculations
console.log("\n[1] Testing Menu Pricing Calculations:");
const resTrad = calculatePrice({
  eventType: "wesela",
  guests: 100,
  packageId: "tradycyjny",
  rooms: 0,
  bridalSuite: false,
  addons: [],
});
assert(resTrad.menuCost === 26000, "Tradycyjny 100 guests = 26 000 PLN");
assert(resTrad.totalCost === 26000, "Total cost matches menu cost when no addons/rooms");

const resKrol = calculatePrice({
  eventType: "wesela",
  guests: 100,
  packageId: "krolewski",
  rooms: 0,
  bridalSuite: false,
  addons: [],
});
assert(resKrol.menuCost === 32000, "Królewski 100 guests = 32 000 PLN");

const resVip = calculatePrice({
  eventType: "wesela",
  guests: 100,
  packageId: "vip",
  rooms: 0,
  bridalSuite: false,
  addons: [],
});
assert(resVip.menuCost === 38000, "VIP 100 guests = 38 000 PLN");

// 2. Lodging Logic
console.log("\n[2] Testing Lodging & Bridal Suite Logic:");
const resWeddingLarge = calculatePrice({
  eventType: "wesela",
  guests: 110,
  packageId: "tradycyjny",
  rooms: 3,
  bridalSuite: true,
  addons: [],
});
assert(resWeddingLarge.bridalSuiteFree === true, "Bridal suite FREE for weddings with >= 80 guests");
assert(resWeddingLarge.bridalSuiteCost === 0, "Bridal suite cost is 0 PLN");
assert(resWeddingLarge.roomsCost === 3 * 180, "3 hotel rooms = 540 PLN");

const resWeddingSmall = calculatePrice({
  eventType: "wesela",
  guests: 60,
  packageId: "tradycyjny",
  rooms: 2,
  bridalSuite: true,
  addons: [],
});
assert(resWeddingSmall.bridalSuiteFree === false, "Bridal suite not free for < 80 guests");
assert(resWeddingSmall.bridalSuiteCost === 350, "Bridal suite costs 350 PLN for < 80 guests");
assert(resWeddingSmall.lodgingCost === 2 * 180 + 350, "Lodging cost = 360 + 350 = 710 PLN");

const resVipLodging = calculatePrice({
  eventType: "wesela",
  guests: 50,
  packageId: "vip",
  rooms: 6,
  bridalSuite: true,
  addons: [],
});
assert(resVipLodging.bridalSuiteFree === true, "VIP tier has free bridal suite");
assert(resVipLodging.freeRoomsCount === 4, "VIP tier gives 4 free rooms");
assert(resVipLodging.effectivePaidRooms === 2, "6 rooms in VIP -> 2 paid rooms");
assert(resVipLodging.roomsCost === 2 * 180, "2 paid rooms = 360 PLN");

// 3. Addon Package Inclusions
console.log("\n[3] Testing Addon Inclusions & Tiers:");
const resKrolAddons = calculatePrice({
  eventType: "wesela",
  guests: 100,
  packageId: "krolewski",
  rooms: 0,
  bridalSuite: false,
  addons: ["stol_wiejski", "slodki_stol", "drinkbar"],
});
assert(resKrolAddons.addonsCost === 0 + 1600 + 2500, "Królewski includes Stół Wiejski (0 PLN), charged for Słodki Stół & Drink Bar");

const resVipAddons = calculatePrice({
  eventType: "wesela",
  guests: 100,
  packageId: "vip",
  rooms: 0,
  bridalSuite: false,
  addons: ["stol_wiejski", "slodki_stol", "ciezki_dym", "napis_milosc"],
});
assert(resVipAddons.addonsCost === 0 + 0 + 600 + 350, "VIP includes both Stół Wiejski & Słodki Stół (0 PLN)");

// 4. WhatsApp & Contact Form
console.log("\n[4] Testing WhatsApp & Form Formatting:");
const waMsg = generateWhatsAppMessage(resWeddingLarge, resWeddingLarge);
const waUrl = getWhatsAppUrl(resWeddingLarge, resWeddingLarge);
assert(waMsg.includes("Uroczystość: Wesele"), "WhatsApp message contains Event Type");
assert(waMsg.includes("110 osób"), "WhatsApp message contains guest count");
assert(waUrl.startsWith("https://wa.me/48509114524?text="), "WhatsApp URL is valid");

const formMsg = generateContactFormMessage(resWeddingLarge, resWeddingLarge);
assert(formMsg.includes("[Kalkulacja online — Wesele]"), "Form message starts with header tag");
assert(formMsg.includes("Goście: 110 os."), "Form message includes guest count");

// 5. Seasonal & Day-of-Week Discounts
console.log("\n[5] Testing Seasonal & Day Discounts:");
const resWinter = calculatePrice({
  eventType: "wesela",
  guests: 100,
  packageId: "krolewski",
  rooms: 0,
  bridalSuite: false,
  addons: [],
  season: "zimowy",
  dayOfWeek: "sobota",
});
assert(resWinter.seasonDiscountPercent === 15, "Winter season provides 15% discount");
assert(resWinter.discountAmount === 4800, "15% of 32 000 PLN is 4 800 PLN discount");
assert(resWinter.discountedMenuCost === 27200, "Discounted menu is 27 200 PLN");
assert(resWinter.totalCost === 27200, "Total cost incorporates winter discount");

const resFriday = calculatePrice({
  eventType: "wesela",
  guests: 100,
  packageId: "krolewski",
  rooms: 0,
  bridalSuite: false,
  addons: [],
  season: "letni",
  dayOfWeek: "piatek",
});
assert(resFriday.dayDiscountPercent === 5, "Friday provides 5% discount");
assert(resFriday.discountAmount === 1600, "5% of 32 000 PLN is 1 600 PLN discount");
assert(resFriday.totalCost === 30400, "Total cost reflects Friday discount");

const resWinterFriday = calculatePrice({
  eventType: "wesela",
  guests: 110,
  packageId: "krolewski",
  rooms: 2,
  bridalSuite: true,
  addons: ["drinkbar", "ciezki_dym"],
  season: "zimowy",
  dayOfWeek: "piatek",
});
// 110 * 320 = 35 200 PLN base menu. 15% + 5% = 20% discount = 7 040 PLN.
// Discounted menu = 28 160 PLN.
// Rooms: 2 * 180 = 360 PLN. Suite free >= 80 guests.
// Addons: 2500 + 600 = 3100 PLN.
// Total = 28 160 + 360 + 3100 = 31 620 PLN.
// Average = 31 620 / 110 = 287 PLN/os.
assert(resWinterFriday.totalDiscountPercent === 20, "Combined discount is 20%");
assert(resWinterFriday.discountAmount === 7040, "20% of 35 200 PLN is 7 040 PLN discount");
assert(resWinterFriday.totalCost === 31620, "Total cost with combined discount is 31 620 PLN");
assert(resWinterFriday.averageCostPerGuest === 287, "Average cost per guest is 287 PLN");

const waMsgWinter = generateWhatsAppMessage(resWinterFriday, resWinterFriday);
assert(waMsgWinter.includes("Sezon: ❄️ Sezon Zimowy (Rabat -15% na menu)"), "WhatsApp message shows winter season");
assert(waMsgWinter.includes("Dzień tygodnia: Piątek (Rabat -5% na menu)"), "WhatsApp message shows Friday discount");
assert(waMsgWinter.includes("Przyznany rabat terminowy:"), "WhatsApp message shows applied discount row");

console.log(`\n=== Results: ${passed} PASSED, ${failed} FAILED ===\n`);
if (failed > 0) process.exit(1);
