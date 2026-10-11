export type EventType = "wesela" | "przyjecia";

export type PackageId = "tradycyjny" | "krolewski" | "vip";

export type AddonId =
  | "drinkbar"
  | "stol_wiejski"
  | "slodki_stol"
  | "ciezki_dym"
  | "napis_milosc";

export type Season = "letni" | "zimowy";
export type DayOfWeek = "sobota" | "piatek";

export interface PackageDefinition {
  id: PackageId;
  name: string;
  pricePerGuest: number;
  badge?: string;
  description: string;
  features: string[];
  includesStolWiejski?: boolean;
  includesSlodkiStol?: boolean;
  freeRoomsCount?: number;
  freeBridalSuite?: boolean;
}

export interface AddonDefinition {
  id: AddonId;
  name: string;
  shortName: string;
  price: number;
  description: string;
  icon: string;
}

export interface CalculatorState {
  eventType: EventType;
  guests: number;
  packageId: PackageId;
  rooms: number;
  bridalSuite: boolean;
  addons: AddonId[];
  season?: Season | "high" | "off_peak";
  dayOfWeek?: DayOfWeek | "saturday" | "friday";
}

export interface CalculationResult {
  eventType: EventType;
  guests: number;
  packageId: PackageId;
  packageName: string;
  pricePerGuest: number;
  season: Season;
  dayOfWeek: DayOfWeek;
  seasonDiscountPercent: number;
  dayDiscountPercent: number;
  totalDiscountPercent: number;
  seasonalDiscountPercent: number;
  discountAmount: number;
  seasonalDiscountAmount: number;
  baseMenuCost: number;
  menuCost: number;
  discountedMenuCost: number;
  roomsCount: number;
  effectivePaidRooms: number;
  freeRoomsCount: number;
  roomsCost: number;
  bridalSuiteRequested: boolean;
  bridalSuiteFree: boolean;
  bridalSuiteCost: number;
  lodgingCost: number;
  addonsList: Array<{
    id: AddonId;
    name: string;
    price: number;
    isIncludedInPackage: boolean;
  }>;
  addonsCost: number;
  totalCost: number;
  averageCostPerGuest: number;
}

export const PACKAGES: Record<PackageId, PackageDefinition> = {
  tradycyjny: {
    id: "tradycyjny",
    name: "Pakiet Tradycyjny",
    pricePerGuest: 260,
    badge: "Klasyczna Elegancja",
    description: "Kompletny, sprawdzony zestaw dań i napojów na udane przyjęcie.",
    features: [
      "5 dań gorących serwowanych na stół",
      "10 rodzajów zimnych przekąsek i sałatek",
      "Tradycyjne ciasta domowe i świeże owoce",
      "Stół kawowy i napoje bez ograniczeń",
    ],
    includesStolWiejski: false,
    includesSlodkiStol: false,
    freeRoomsCount: 0,
    freeBridalSuite: false,
  },
  krolewski: {
    id: "krolewski",
    name: "Pakiet Królewski",
    pricePerGuest: 320,
    badge: "Najczęściej Wybierany",
    description: "Bogate menu bankietowe z pieczonym udźcem i stołem wiejskim w cenie.",
    features: [
      "6 dań gorących (w tym uroczysty obiad)",
      "Pieczony udziec szefa kuchni płonący na sali",
      "Tradycyjny stół wiejski w cenie pakietu (wędliny kurpiowskie)",
      "12 rodzajów zimnych przekąsek i finger food",
      "Autorski deser szefa kuchni",
      "Stół kawowy, soki i napoje bez ograniczeń",
    ],
    includesStolWiejski: true,
    includesSlodkiStol: false,
    freeRoomsCount: 0,
    freeBridalSuite: false,
  },
  vip: {
    id: "vip",
    name: "Pakiet Euforia VIP",
    pricePerGuest: 380,
    badge: "All-Inclusive Premium",
    description: "Najwyższy standard — stół wiejski, słodki stół, prosecco oraz pokoje gratis.",
    features: [
      "Pełne ekskluzywne menu bankietowe (7 dań)",
      "Stół wiejski + Słodki stół rzemieślniczy w cenie",
      "Powitalny toast prosecco z truskawkami dla gości",
      "Apartament dla Nowożeńców gratis",
      "4 pokoje gościnne dla najbliższych gratis",
      "Nielimitowane napoje, soki tłoczone i kawa z ekspresu",
    ],
    includesStolWiejski: true,
    includesSlodkiStol: true,
    freeRoomsCount: 4,
    freeBridalSuite: true,
  },
};

export const ADDONS: Record<AddonId, AddonDefinition> = {
  drinkbar: {
    id: "drinkbar",
    name: "Profesjonalny Drink Bar z obsługą barmańską",
    shortName: "Drink Bar & Barmani",
    price: 2500,
    description: "2 doświadczonych barmanów, menu 10 autorskich drinków, syropy, szkło, kruszony lód i owoce.",
    icon: "🍸",
  },
  stol_wiejski: {
    id: "stol_wiejski",
    name: "Tradycyjny Stół Wiejski z wędlinami kurpiowskimi",
    shortName: "Stół Wiejski Kurpiowski",
    price: 1800,
    description: "Swojskie szynki, kiełbasy, pasztety, smalec ze skwarkami, ogórki małosolne i chleb na zakwasie.",
    icon: "🥓",
  },
  slodki_stol: {
    id: "slodki_stol",
    name: "Słodki Stół Rzemieślniczy & Fontanna Czekoladowa",
    shortName: "Słodki Stół & Fontanna",
    price: 1600,
    description: "Monoporcje, makaroniki, tartaletki, cake popsy oraz 3-poziomowa fontanna z belgijską czekoladą.",
    icon: "🧁",
  },
  ciezki_dym: {
    id: "ciezki_dym",
    name: "Ciężki dym na pierwszy taniec + fontanny iskier scenicznych",
    shortName: "Ciężki Dym & Iskry",
    price: 600,
    description: "Efekt tańca w chmurach (suchy lód) + 4 bezdymne fontanny zimnych iskier scenicznych.",
    icon: "☁️",
  },
  napis_milosc: {
    id: "napis_milosc",
    name: "Podświetlany napis LED „MIŁOŚĆ”",
    shortName: "Napis LED MIŁOŚĆ",
    price: 350,
    description: "120 cm wysokości, ciepłe żarówki retro filament — idealne tło do pamiątkowych zdjęć.",
    icon: "✨",
  },
};

export const HOTEL_ROOM_PRICE = 180;
export const BRIDAL_SUITE_PRICE = 350;
export const BRIDAL_SUITE_FREE_GUESTS_THRESHOLD = 80;

export const EVENT_CONFIG = {
  wesela: {
    title: "Wesela",
    minGuests: 50,
    maxGuests: 250,
    defaultGuests: 110,
    presets: [60, 90, 110, 140, 180, 220],
  },
  przyjecia: {
    title: "Przyjęcia Okolicznościowe / Jubileusze / Komunie",
    minGuests: 20,
    maxGuests: 150,
    defaultGuests: 40,
    presets: [30, 40, 60, 80, 100, 130],
  },
} as const;

export function calculatePrice(state: CalculatorState): CalculationResult {
  const pkg = PACKAGES[state.packageId] || PACKAGES.tradycyjny;
  const guests = Math.max(1, state.guests);

  const isWinter = state.season === "zimowy" || state.season === "off_peak";
  const season: Season = isWinter ? "zimowy" : "letni";

  const isFriday = state.dayOfWeek === "piatek" || state.dayOfWeek === "friday";
  const dayOfWeek: DayOfWeek = isFriday ? "piatek" : "sobota";

  // Season & Day menu discounts (-15% for winter/off-peak, -5% for Friday)
  const seasonDiscountPercent = isWinter ? 15 : 0;
  const dayDiscountPercent = isFriday ? 5 : 0;
  const totalDiscountPercent = seasonDiscountPercent + dayDiscountPercent;

  // 1. Menu Cost & Discount
  const baseMenuCost = guests * pkg.pricePerGuest;
  const discountAmount = Math.round(baseMenuCost * (totalDiscountPercent / 100));
  const discountedMenuCost = baseMenuCost - discountAmount;
  const menuCost = baseMenuCost; // Base menu cost preserved for display / backwards compatibility

  // 2. Lodging calculation
  const freeRoomsInPackage = pkg.freeRoomsCount || 0;
  const effectivePaidRooms = Math.max(0, state.rooms - freeRoomsInPackage);
  const roomsCost = effectivePaidRooms * HOTEL_ROOM_PRICE;

  // Bridal suite is free if:
  // - VIP package is selected
  // - Event is "wesela" AND guest count >= 80
  const bridalSuiteFree =
    pkg.freeBridalSuite === true ||
    (state.eventType === "wesela" && guests >= BRIDAL_SUITE_FREE_GUESTS_THRESHOLD);

  const bridalSuiteCost =
    state.bridalSuite && !bridalSuiteFree ? BRIDAL_SUITE_PRICE : 0;

  const lodgingCost = roomsCost + bridalSuiteCost;

  // 3. Addons calculation
  const addonsList = state.addons.map((addonId) => {
    const def = ADDONS[addonId];
    let isIncluded = false;

    if (addonId === "stol_wiejski" && pkg.includesStolWiejski) {
      isIncluded = true;
    }
    if (addonId === "slodki_stol" && pkg.includesSlodkiStol) {
      isIncluded = true;
    }

    const price = isIncluded ? 0 : def ? def.price : 0;

    return {
      id: addonId,
      name: def ? def.name : addonId,
      price,
      isIncludedInPackage: isIncluded,
    };
  });

  const addonsCost = addonsList.reduce((sum, item) => sum + item.price, 0);

  // 4. Total calculation (incorporates menu discount)
  const totalCost = discountedMenuCost + lodgingCost + addonsCost;
  const averageCostPerGuest = Math.round(totalCost / guests);

  return {
    eventType: state.eventType,
    guests,
    packageId: state.packageId,
    packageName: pkg.name,
    pricePerGuest: pkg.pricePerGuest,
    season,
    dayOfWeek,
    seasonDiscountPercent,
    dayDiscountPercent,
    totalDiscountPercent,
    seasonalDiscountPercent: totalDiscountPercent,
    discountAmount,
    seasonalDiscountAmount: discountAmount,
    baseMenuCost,
    menuCost,
    discountedMenuCost,
    roomsCount: state.rooms,
    effectivePaidRooms,
    freeRoomsCount: Math.min(state.rooms, freeRoomsInPackage),
    roomsCost,
    bridalSuiteRequested: state.bridalSuite,
    bridalSuiteFree,
    bridalSuiteCost,
    lodgingCost,
    addonsList,
    addonsCost,
    totalCost,
    averageCostPerGuest,
  };
}

export function formatPLN(amount: number): string {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateWhatsAppMessage(
  state: CalculatorState,
  result: CalculationResult
): string {
  const eventTypeName =
    state.eventType === "wesela"
      ? "Wesele"
      : "Przyjęcie okolicznościowe / Jubileusz / Komunia";

  const lines: string[] = [];

  lines.push("Dzień dobry! Zwracam się z zapytaniem o dostępność terminu w Sali Bankietowej Euforia.");
  lines.push("");
  lines.push("📋 SZCZEGÓŁY KALKULACJI:");
  lines.push(`• Uroczystość: ${eventTypeName}`);
  lines.push(`• Liczba gości: ${result.guests} osób`);
  lines.push(`• Pakiet menu: ${result.packageName} (${result.pricePerGuest} zł/os.)`);

  const seasonDesc =
    result.season === "zimowy"
      ? "❄️ Sezon Zimowy (Rabat -15% na menu)"
      : "☀️ Sezon Letni (Standard)";
  const dayDesc =
    result.dayOfWeek === "piatek"
      ? "Piątek (Rabat -5% na menu)"
      : "Sobota (Standard)";

  lines.push(`• Sezon: ${seasonDesc}`);
  lines.push(`• Dzień tygodnia: ${dayDesc}`);
  if (result.discountAmount > 0) {
    lines.push(`• Przyznany rabat terminowy: -${formatPLN(result.discountAmount)} (-${result.totalDiscountPercent}% na menu)`);
  }

  // Lodging details
  const lodgingDetails: string[] = [];
  if (state.rooms > 0) {
    if (result.freeRoomsCount > 0) {
      lodgingDetails.push(
        `${state.rooms} pokoi (${result.freeRoomsCount} gratis w pakiecie, ${result.effectivePaidRooms} × ${HOTEL_ROOM_PRICE} zł)`
      );
    } else {
      lodgingDetails.push(`${state.rooms} pokoi hotelowych (${formatPLN(result.roomsCost)})`);
    }
  }

  if (state.bridalSuite) {
    if (result.bridalSuiteFree) {
      lodgingDetails.push("Apartament dla Nowożeńców (Gratis)");
    } else {
      lodgingDetails.push(`Apartament dla Nowożeńców (+${BRIDAL_SUITE_PRICE} zł)`);
    }
  }

  if (lodgingDetails.length > 0) {
    lines.push(`• Noclegi: ${lodgingDetails.join(", ")}`);
  }

  // Addons
  if (result.addonsList.length > 0) {
    lines.push("• Wybrane dodatki:");
    result.addonsList.forEach((a) => {
      if (a.isIncludedInPackage) {
        lines.push(`   - ${a.name} (w cenie pakietu)`);
      } else {
        lines.push(`   - ${a.name} (+${formatPLN(a.price)})`);
      }
    });
  }

  lines.push("");
  lines.push(`💰 SZACUNKOWY KOSZT: ${formatPLN(result.totalCost)} brutto`);
  lines.push(`👉 Średnio ok. ${formatPLN(result.averageCostPerGuest)} / os.`);
  lines.push("");
  lines.push("Proszę o informację o dostępnych terminach i możliwość umówienia spotkania w celu obejrzenia sali.");

  return lines.join("\n");
}

export function getWhatsAppUrl(
  state: CalculatorState,
  result: CalculationResult,
  phone = "48509114524"
): string {
  const text = generateWhatsAppMessage(state, result);
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function generateContactFormMessage(
  state: CalculatorState,
  result: CalculationResult
): string {
  const eventTypeName =
    state.eventType === "wesela"
      ? "Wesele"
      : "Przyjęcie okolicznościowe";

  const parts: string[] = [];
  parts.push(`[Kalkulacja online — ${eventTypeName}]`);
  parts.push(`Goście: ${result.guests} os. | Menu: ${result.packageName} (${result.pricePerGuest} zł/os.)`);
  parts.push(`Termin: Sezon ${result.season === "zimowy" ? "Zimowy (-15%)" : "Letni"}, ${result.dayOfWeek === "piatek" ? "Piątek (-5%)" : "Sobota"}`);
  if (result.discountAmount > 0) {
    parts.push(`Rabat na menu: -${formatPLN(result.discountAmount)} (-${result.totalDiscountPercent}%)`);
  }

  if (state.rooms > 0 || state.bridalSuite) {
    const lodging = [];
    if (state.rooms > 0) lodging.push(`Pokoje: ${state.rooms} szt.`);
    if (state.bridalSuite) lodging.push(`Apartament Młodych: ${result.bridalSuiteFree ? 'Gratis' : 'Płatny'}`);
    parts.push(`Noclegi: ${lodging.join(', ')}`);
  }

  if (result.addonsList.length > 0) {
    const names = result.addonsList.map(
      (a) => `${a.name}${a.isIncludedInPackage ? " (w pakiecie)" : ""}`
    );
    parts.push(`Dodatki: ${names.join("; ")}`);
  }

  parts.push(`Szacowana kwota: ${formatPLN(result.totalCost)} (~${formatPLN(result.averageCostPerGuest)}/os.)`);
  parts.push("Wiadomość dodatkowa: Dzień dobry, prosimy o przesłanie szczegółowej oferty oraz informację o wolnych terminach.");

  return parts.join("\n");
}
