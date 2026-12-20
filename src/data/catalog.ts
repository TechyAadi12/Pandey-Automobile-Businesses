export const BRANDS = [
  {
    name: "Hero",
    models: ["Splendor Plus", "HF Deluxe", "Passion Pro", "Glamour", "Xtreme 160R", "Xtreme 200S", "Pleasure+"],
  },
  {
    name: "Honda",
    models: ["Activa 6G", "Activa 125", "Shine 125", "SP 125", "Unicorn 160", "Dio 110", "Dio 125", "Hornet 2.0"],
  },
  {
    name: "Bajaj",
    models: ["Pulsar 150", "Pulsar 125", "Pulsar NS200", "Pulsar NS160", "Platina 100", "Platina 110", "CT 100", "CT 110X", "Avenger 160", "Avenger 220"],
  },
  {
    name: "TVS",
    models: ["Apache RTR 160 4V", "Apache RTR 180", "Apache RTR 200", "Jupiter 110", "Jupiter 125", "Raider 125", "XL 100 Heavy Duty"],
  },
  {
    name: "Yamaha",
    models: ["FZ-S", "FZ Fi", "MT-15 V2", "YZF R15 V3", "YZF R15 V4", "RayZR 125 Fi", "Aerox 155"],
  },
  {
    name: "Royal Enfield",
    models: ["Classic 350", "Bullet 350 UCE", "Bullet 350 J-Series", "Hunter 350", "Meteor 350"],
  },
  {
    name: "Suzuki",
    models: ["Access 125", "Burgman Street", "Gixxer 150", "Gixxer SF", "Avenis 125"],
  },
] as const;

export const PART_CATEGORIES = [
  { name: "Engine & Clutch", items: "Clutch plates, piston and ring kits, valves, timing chains, crankshaft bearings", range: "₹180–₹2,400", icon: "engine", image: "/images/parts/engine-clutch.png", imageAlt: "Two-wheeler engine, piston, clutch and cylinder parts" },
  { name: "Brakes & Drive Train", items: "Rolon/Diamond chain sprocket kits, disc pads, brake shoes, rotors, oil seals, cables", range: "₹120–₹1,800", icon: "brakes", image: "/images/parts/brakes-drive-train.png", imageAlt: "Motorcycle brake pads, discs, chain and sprocket components" },
  { name: "Electricals & Battery", items: "Exide/Amaron batteries, NGK/Bosch spark plugs, ignition coils, CDI, wiring, LED headlamps, horns", range: "₹40–₹1,950", icon: "battery", image: "/images/parts/electricals-battery.png", imageAlt: "Motorcycle batteries, spark plugs and electrical components" },
  { name: "Body, Suspension & Tyres", items: "Gabriel/Endurance shockers, fork seals, MRF/CEAT/TVS Eurogrip tyres, tubes, mirrors, visors", range: "₹90–₹2,600", icon: "tyres", image: "/images/parts/body-suspension-tyres.png", imageAlt: "Motorcycle tyre, suspension, wheel and body components" },
  { name: "Filters, Belts & Fasteners", items: "Air/oil filters, Bando/Gates CVT belts, rollers, bolts, bushes, chain lubricants", range: "₹60–₹950", icon: "filters", image: "/images/parts/filters-belts-fasteners.png", imageAlt: "Motor oil, air filter, scooter belt and spark plug" },
  { name: "Oils, Lubricants & Care", items: "Motul, Castrol and HP 4T engine oils, scooter oils, fork oil, DOT 4 brake fluid", range: "₹320–₹950", icon: "oils", image: "/images/parts/oils-lubricants-care.png", imageAlt: "Motorcycle engine oils, brake fluid and chain lubricant" },
] as const;
