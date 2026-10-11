import {
  calculatePrice,
  generateWhatsAppMessage,
  getWhatsAppUrl,
  generateContactFormMessage,
  PACKAGES,
  ADDONS,
  HOTEL_ROOM_PRICE,
  BRIDAL_SUITE_PRICE,
  CalculatorState,
} from "../../lib/calculator";

describe("Event Price Calculator - Pure Calculation Tests", () => {
  // ── TEST 1: Basic Menu Calculations ──
  test("calculates menu cost accurately for all three tiers", () => {
    // 1. Tradycyjny: 100 guests * 260 zł = 26 000 zł
    const resTradycyjny = calculatePrice({
      eventType: "wesela",
      guests: 100,
      packageId: "tradycyjny",
      rooms: 0,
      bridalSuite: false,
      addons: [],
    });
    expect(resTradycyjny.menuCost).toBe(26000);
    expect(resTradycyjny.totalCost).toBe(26000);
    expect(resTradycyjny.averageCostPerGuest).toBe(260);

    // 2. Królewski: 100 guests * 320 zł = 32 000 zł
    const resKrolewski = calculatePrice({
      eventType: "wesela",
      guests: 100,
      packageId: "krolewski",
      rooms: 0,
      bridalSuite: false,
      addons: [],
    });
    expect(resKrolewski.menuCost).toBe(32000);
    expect(resKrolewski.totalCost).toBe(32000);
    expect(resKrolewski.averageCostPerGuest).toBe(320);

    // 3. Euforia VIP: 100 guests * 380 zł = 38 000 zł
    const resVip = calculatePrice({
      eventType: "wesela",
      guests: 100,
      packageId: "vip",
      rooms: 0,
      bridalSuite: false,
      addons: [],
    });
    expect(resVip.menuCost).toBe(38000);
    expect(resVip.totalCost).toBe(38000);
    expect(resVip.averageCostPerGuest).toBe(380);
  });

  // ── TEST 2: Lodging & Bridal Suite Logic ──
  test("calculates hotel rooms and bridal suite correctly across tiers and guest counts", () => {
    // Wesela >= 80 guests -> Bridal suite is FREE
    const resWeddingLarge = calculatePrice({
      eventType: "wesela",
      guests: 110,
      packageId: "tradycyjny",
      rooms: 3,
      bridalSuite: true,
      addons: [],
    });
    expect(resWeddingLarge.bridalSuiteFree).toBe(true);
    expect(resWeddingLarge.bridalSuiteCost).toBe(0);
    expect(resWeddingLarge.roomsCost).toBe(3 * HOTEL_ROOM_PRICE); // 540 zł
    expect(resWeddingLarge.lodgingCost).toBe(540);

    // Wesela < 80 guests -> Bridal suite costs 350 zł (if not VIP)
    const resWeddingSmall = calculatePrice({
      eventType: "wesela",
      guests: 60,
      packageId: "tradycyjny",
      rooms: 2,
      bridalSuite: true,
      addons: [],
    });
    expect(resWeddingSmall.bridalSuiteFree).toBe(false);
    expect(resWeddingSmall.bridalSuiteCost).toBe(BRIDAL_SUITE_PRICE); // 350 zł
    expect(resWeddingSmall.roomsCost).toBe(2 * HOTEL_ROOM_PRICE); // 360 zł
    expect(resWeddingSmall.lodgingCost).toBe(360 + 350); // 710 zł

    // VIP tier: 4 rooms are FREE, bridal suite is FREE regardless of guests
    const resVipLodging = calculatePrice({
      eventType: "wesela",
      guests: 50,
      packageId: "vip",
      rooms: 6, // 4 free, 2 paid
      bridalSuite: true,
      addons: [],
    });
    expect(resVipLodging.bridalSuiteFree).toBe(true);
    expect(resVipLodging.bridalSuiteCost).toBe(0);
    expect(resVipLodging.effectivePaidRooms).toBe(2);
    expect(resVipLodging.freeRoomsCount).toBe(4);
    expect(resVipLodging.roomsCost).toBe(2 * HOTEL_ROOM_PRICE); // 360 zł
    expect(resVipLodging.lodgingCost).toBe(360);

    // VIP tier: <= 4 rooms -> 0 zł rooms cost
    const resVipSmallRooms = calculatePrice({
      eventType: "przyjecia",
      guests: 40,
      packageId: "vip",
      rooms: 3,
      bridalSuite: true,
      addons: [],
    });
    expect(resVipSmallRooms.effectivePaidRooms).toBe(0);
    expect(resVipSmallRooms.roomsCost).toBe(0);
    expect(resVipSmallRooms.lodgingCost).toBe(0);
  });

  // ── TEST 3: Package-Included Addons Logic ──
  test("handles addon pricing and package inclusions correctly", () => {
    // Tradycyjny: Stół wiejski (+1800 zł) and Słodki stół (+1600 zł) are paid
    const resTradycyjnyAddons = calculatePrice({
      eventType: "wesela",
      guests: 100,
      packageId: "tradycyjny",
      rooms: 0,
      bridalSuite: false,
      addons: ["stol_wiejski", "slodki_stol", "drinkbar"],
    });
    expect(resTradycyjnyAddons.addonsCost).toBe(1800 + 1600 + 2500); // 5900 zł
    const stolInTrad = resTradycyjnyAddons.addonsList.find(
      (a) => a.id === "stol_wiejski"
    );
    expect(stolInTrad?.isIncludedInPackage).toBe(false);
    expect(stolInTrad?.price).toBe(1800);

    // Królewski: Stół wiejski is INCLUDED (0 zł), Słodki stół is paid (+1600 zł)
    const resKrolewskiAddons = calculatePrice({
      eventType: "wesela",
      guests: 100,
      packageId: "krolewski",
      rooms: 0,
      bridalSuite: false,
      addons: ["stol_wiejski", "slodki_stol", "ciezki_dym"],
    });
    expect(resKrolewskiAddons.addonsCost).toBe(0 + 1600 + 600); // 2200 zł
    const stolInKrol = resKrolewskiAddons.addonsList.find(
      (a) => a.id === "stol_wiejski"
    );
    expect(stolInKrol?.isIncludedInPackage).toBe(true);
    expect(stolInKrol?.price).toBe(0);

    // VIP: Both Stół wiejski and Słodki stół are INCLUDED (0 zł)
    const resVipAddons = calculatePrice({
      eventType: "wesela",
      guests: 100,
      packageId: "vip",
      rooms: 0,
      bridalSuite: false,
      addons: ["stol_wiejski", "slodki_stol", "napis_milosc"],
    });
    expect(resVipAddons.addonsCost).toBe(0 + 0 + 350); // 350 zł
    const slodkiInVip = resVipAddons.addonsList.find(
      (a) => a.id === "slodki_stol"
    );
    expect(slodkiInVip?.isIncludedInPackage).toBe(true);
    expect(slodkiInVip?.price).toBe(0);
  });

  // ── TEST 4: Full End-to-End Comprehensive Scenario ──
  test("computes total amount and average cost for realistic 110-guest wedding scenario", () => {
    // 110 guests, Królewski (320 zł/os.), 4 rooms (180 zł each), Bridal suite (gratis),
    // Addons: drinkbar (2500 zł), stol_wiejski (0 zł - in package), ciezki_dym (600 zł), napis_milosc (350 zł)
    const state: CalculatorState = {
      eventType: "wesela",
      guests: 110,
      packageId: "krolewski",
      rooms: 4,
      bridalSuite: true,
      addons: ["drinkbar", "stol_wiejski", "ciezki_dym", "napis_milosc"],
    };

    const res = calculatePrice(state);

    const expectedMenu = 110 * 320; // 35 200 zł
    const expectedLodging = 4 * 180 + 0; // 720 zł
    const expectedAddons = 2500 + 0 + 600 + 350; // 3 450 zł
    const expectedTotal = expectedMenu + expectedLodging + expectedAddons; // 39 370 zł
    const expectedAverage = Math.round(expectedTotal / 110); // 358 zł/os.

    expect(res.menuCost).toBe(expectedMenu);
    expect(res.lodgingCost).toBe(expectedLodging);
    expect(res.addonsCost).toBe(expectedAddons);
    expect(res.totalCost).toBe(expectedTotal);
    expect(res.averageCostPerGuest).toBe(expectedAverage);
  });

  // ── TEST 5: WhatsApp Message and URL Generator ──
  test("generates properly formatted WhatsApp message and URL", () => {
    const state: CalculatorState = {
      eventType: "wesela",
      guests: 110,
      packageId: "vip",
      rooms: 5,
      bridalSuite: true,
      addons: ["drinkbar", "stol_wiejski"],
    };

    const res = calculatePrice(state);
    const msg = generateWhatsAppMessage(state, res);
    const url = getWhatsAppUrl(state, res);

    expect(msg).toContain("Dzień dobry!");
    expect(msg).toContain("Uroczystość: Wesele");
    expect(msg).toContain("110 osób");
    expect(msg).toContain("Pakiet Euforia VIP");
    expect(msg).toContain("Apartament dla Nowożeńców (Gratis)");
    expect(msg).toContain("4 gratis w pakiecie");
    expect(url).toMatch(/^https:\/\/wa\.me\/48509114524\?text=/);
    expect(url).toContain(encodeURIComponent("Pakiet Euforia VIP"));
  });

  // ── TEST 6: Contact Form Message Formatter ──
  test("generates cleanly structured contact form message", () => {
    const state: CalculatorState = {
      eventType: "przyjecia",
      guests: 40,
      packageId: "tradycyjny",
      rooms: 2,
      bridalSuite: false,
      addons: ["slodki_stol"],
    };

    const res = calculatePrice(state);
    const formMsg = generateContactFormMessage(state, res);

    expect(formMsg).toContain("[Kalkulacja online — Przyjęcie okolicznościowe]");
    expect(formMsg).toContain("Goście: 40 os.");
    expect(formMsg).toContain("Pakiet Tradycyjny");
    expect(formMsg).toContain("Pokoje: 2 szt.");
    expect(formMsg).toContain("Słodki Stół Rzemieślniczy");
  });

  // ── TEST 7: Boundary and Edge Cases ──
  test("handles zero rooms, zero addons and single guest boundary without errors", () => {
    const edgeState: CalculatorState = {
      eventType: "przyjecia",
      guests: 1,
      packageId: "tradycyjny",
      rooms: 0,
      bridalSuite: false,
      addons: [],
    };

    const res = calculatePrice(edgeState);
    expect(res.menuCost).toBe(260);
    expect(res.lodgingCost).toBe(0);
    expect(res.addonsCost).toBe(0);
    expect(res.totalCost).toBe(260);
    expect(res.averageCostPerGuest).toBe(260);
  });

  // ── TEST 8: Season and Day of Week Menu Discounts ──
  test("calculates seasonal (-15%) and day-of-week (-5%) discounts correctly", () => {
    const winterFridayState: CalculatorState = {
      eventType: "wesela",
      guests: 110,
      packageId: "krolewski",
      rooms: 2,
      bridalSuite: true,
      addons: ["drinkbar", "ciezki_dym"],
      season: "zimowy",
      dayOfWeek: "piatek",
    };

    const res = calculatePrice(winterFridayState);
    // Base menu: 110 * 320 = 35 200 zł
    expect(res.baseMenuCost).toBe(35200);
    expect(res.seasonDiscountPercent).toBe(15);
    expect(res.dayDiscountPercent).toBe(5);
    expect(res.totalDiscountPercent).toBe(20);
    // 20% of 35 200 = 7 040 zł
    expect(res.discountAmount).toBe(7040);
    expect(res.discountedMenuCost).toBe(28160);
    // Lodging: 2 * 180 = 360 zł, bridal suite gratis (110 >= 80)
    expect(res.lodgingCost).toBe(360);
    // Addons: drinkbar (2500) + ciezki_dym (600) = 3100 zł
    expect(res.addonsCost).toBe(3100);
    // Total: 28 160 + 360 + 3100 = 31 620 zł
    expect(res.totalCost).toBe(31620);
    expect(res.averageCostPerGuest).toBe(287);

    const waMsg = generateWhatsAppMessage(winterFridayState, res);
    expect(waMsg).toContain("❄️ Sezon Zimowy (Rabat -15% na menu)");
    expect(waMsg).toContain("Piątek (Rabat -5% na menu)");
    expect(waMsg).toContain("Przyznany rabat terminowy:");
  });
});

