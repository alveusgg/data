import { z } from "zod";

import { iucnStatusSchema } from "../iucn.ts";
import { classSchema } from "./classification.ts";

export const speciesSchema = z.object({
  name: z.string(),
  scientificName: z.string(),
  iucn: z
    .union([
      z.object({
        id: z.number(),
        assessment: z.number(),
      }),
      z.object({
        id: z.null(),
        assessment: z.null(),
      }),
    ])
    .and(
      z.object({
        status: iucnStatusSchema,
      }),
    ),
  native: z.string(),
  lifespan: z.object({
    wild: z.union([
      z.number(),
      z.object({ min: z.number(), max: z.number() }),
      z.literal("Not Applicable"),
      z.literal("Unknown"),
    ]),
    captivity: z.union([
      z.number(),
      z.object({ min: z.number(), max: z.number() }),
      z.literal("Not Applicable"),
      z.literal("Unknown"),
    ]),
  }),
  birth: z.literal(["live", "egg", "seed"]),
  class: classSchema,
});

export type Species = z.infer<typeof speciesSchema>;

const species = {
  africanGrey: {
    name: "African Grey",
    scientificName: "Psittacus erithacus",
    iucn: { id: 22724813, assessment: 154428817, status: "EN/decreasing" },
    native: "Equatorial Africa (dense forests)",
    // source "https://en.wikipedia.org/wiki/African_grey_parrot"
    lifespan: {
      wild: 23,
      captivity: 60,
      // source: https://en.wikipedia.org/wiki/African_grey_parrot
    },
    birth: "egg",
    class: "aves",
  },

  blueFrontedAmazon: {
    name: "Blue-fronted Amazon",
    scientificName: "Amazona aestiva",
    iucn: { id: 22686332, assessment: 154573813, status: "NT/decreasing" },
    native: "South America (tropical rainforests)",
    // source "https://en.wikipedia.org/wiki/Blue-fronted_amazon"
    lifespan: {
      captivity: 60,
      wild: "Unknown",
      // source: https://animaldiversity.org/accounts/Amazona_aestiva/
    },
    birth: "egg",
    class: "aves",
  },

  boaConstrictorRedTailed: {
    name: "Red-tailed Boa Constrictor",
    scientificName: "Boa constrictor constrictor",
    iucn: { id: 197462, assessment: 2486405, status: "LC/decreasing" },
    native: "South America (tropical rainforests)",
    // source: "https://en.wikipedia.org/wiki/Boa_constrictor"
    lifespan: {
      captivity: { min: 20, max: 40 },
      wild: { min: 10, max: 20 },
      // source: https://en.wikipedia.org/wiki/Boa_constrictor + https://www.nationalzoo.com.au/red-tailed-boa-constrictor + https://www.saczoo.org/red-tailed-boa
    },
    birth: "live",
    class: "reptilia",
  },

  bullfrogAfrican: {
    name: "African Bullfrog",
    scientificName: "Pyxicephalus adspersus",
    iucn: { id: 58535, assessment: 3070700, status: "LC/decreasing" },
    native: "Sub-Saharan Africa (dry savanna, freshwater lakes, marshes, etc.)",
    // source: "https://en.wikipedia.org/wiki/African_bullfrog"
    lifespan: {
      captivity: 35,
      wild: "Unknown",
      // source: https://en.wikipedia.org/wiki/African_bullfrog
    },
    birth: "egg",
    class: "amphibia",
  },

  chickenAmeraucana: {
    name: "Ameraucana Chicken",
    scientificName: "Gallus gallus domesticus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "North America (domesticated)",
    // source: "https://en.wikipedia.org/wiki/Chicken"
    lifespan: {
      captivity: 8,
      wild: "Not Applicable",
      // source: https://animal-world.com/olive-egger-chickens/
    },
    birth: "egg",
    class: "aves",
  },
  chickenBantamSilkie: {
    name: "Bantam Silkie Chicken",
    scientificName: "Gallus gallus domesticus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "China (Domesticated)",
    // source: "https://en.wikipedia.org/wiki/Silkie",
    lifespan: {
      captivity: { min: 7, max: 9 },
      wild: "Not Applicable",
      // source: https://animal-world.com/silkie-chicken/
    },
    birth: "egg",
    class: "aves",
  },
  chickenCochin: {
    name: "Cochin Chicken",
    scientificName: "Gallus gallus domesticus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "China (Domesticated)",
    // source: "https://en.wikipedia.org/wiki/Cochin_chicken"
    lifespan: {
      captivity: { min: 8, max: 10 },
      wild: "Not Applicable",
      // source: https://www.sfzoo.org/cochin-chicken/
    },
    birth: "egg",
    class: "aves",
  },
  chickenHalfBrahmaHalfSaipan: {
    name: "Half Dark Brahma, Half Saipan Chicken",
    scientificName: "Gallus gallus domesticus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "North America (domesticated)",
    // source: "https://en.wikipedia.org/wiki/Chicken"
    lifespan: {
      captivity: { min: 5, max: 8 },
      wild: "Not Applicable",
      // source: https://animal-world.com/brahma-chicken/
    },
    birth: "egg",
    class: "aves",
  },
  chickenJerseyGiant: {
    name: "Jersey Giant Chicken",
    scientificName: "Gallus gallus domesticus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "United States (Domesticated)",
    // source: "https://en.wikipedia.org/wiki/Jersey_Giant"
    lifespan: {
      captivity: { min: 6, max: 7 },
      wild: "Not Applicable",
      // source: https://animal-world.com/jersey-giant-chicken/
    },
    birth: "egg",
    class: "aves",
  },
  chickenOliveEgger: {
    name: "Olive Egger Chicken",
    scientificName: "Gallus gallus domesticus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "North America (domesticated)",
    // source: "https://en.wikipedia.org/wiki/Chicken"
    lifespan: {
      captivity: 8,
      wild: "Not Applicable",
      // source: https://animal-world.com/olive-egger-chickens/
    },
    birth: "egg",
    class: "aves",
  },

  chinchilla: {
    name: "Chinchilla",
    scientificName: "Chinchilla lanigera",
    iucn: { id: 4652, assessment: 271314552, status: "EN" },
    native: "Andes Mountains, South America (Domesticated)",
    // source: "https://en.wikipedia.org/wiki/Chinchilla"
    lifespan: {
      wild: 10,
      captivity: 20,
      // source: https://en.wikipedia.org/wiki/Chinchilla
    },
    birth: "live",
    class: "mammalia",
  },

  cockroachMadagascarHissing: {
    name: "Madagascar Hissing Cockroaches",
    scientificName: "Gromphadorhina portentosa",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Madagascar",
    // source: "https://en.wikipedia.org/wiki/Gromphadorhina_portentosa"
    lifespan: {
      captivity: 3,
      wild: "Unknown",
      // source: https://en.wikipedia.org/wiki/Madagascar_hissing_cockroach
    },
    birth: "egg",
    class: "insecta",
  },

  cowRedAngusBeef: {
    name: "Red Angus Beef Cow",
    scientificName: "Bos (primigenius) taurus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Australia, United States (domesticated)",
    // source: "https://en.wikipedia.org/wiki/Red_Angus"
    lifespan: {
      captivity: { min: 12, max: 25 },
      wild: "Not Applicable",
      // source: https://animal-world.com/red-angus-cattle-breed/
    },
    birth: "live",
    class: "mammalia",
  },

  crowAmerican: {
    name: "American Crow",
    scientificName: "Corvus brachyrhynchos",
    iucn: { id: 22705990, assessment: 131945410, status: "LC/increasing" },
    native: "North America (forests)",
    // source: "https://en.wikipedia.org/wiki/American_crow"
    lifespan: {
      wild: 7,
      captivity: 30,
      // source: https://en.wikipedia.org/wiki/American_crow
    },
    birth: "egg",
    class: "aves",
  },

  donkeyDomestic: {
    name: "Domestic Donkey",
    scientificName: "Equus africanus asinus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Worldwide (domesticated)",
    // source: "https://en.wikipedia.org/wiki/Donkey"
    lifespan: {
      captivity: 40,
      wild: "Not Applicable",
      // source: https://en.wikipedia.org/wiki/Donkey
    },
    birth: "live",
    class: "mammalia",
  },

  emu: {
    name: "Emu",
    scientificName: "Dromaius novaehollandiae",
    iucn: { id: 22678117, assessment: 131902466, status: "LC" },
    native: "Australia (savannah woodlands and sclerophyll forests)",
    // source: "https://en.wikipedia.org/wiki/Emu"
    lifespan: {
      wild: 10,
      captivity: 20,
      // source: https://en.wikipedia.org/wiki/Emu
    },
    birth: "egg",
    class: "aves",
  },

  falconPrairiePeregrine: {
    name: "Prairie/Peregrine Falcon",
    scientificName: "Falco mexicanus x Falco peregrinus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Western North America",
    // source: "https://en.wikipedia.org/wiki/Prairie_falcon"
    lifespan: {
      wild: { min: 2, max: 5 },
      captivity: "Unknown",
      // source: https://www.ndow.org/species/prairie-falcon/
    },
    birth: "egg",
    class: "aves",
  },

  foxAmericanRed: {
    name: "American Red Fox",
    scientificName: "Vulpes vulpes fulva",
    iucn: { id: 23062, assessment: 223595579, status: "LC/increasing" },
    native: "North America",
    // source: "https://en.wikipedia.org/wiki/American_red_fox"
    lifespan: {
      wild: 5,
      captivity: 15,
      // source: https://en.wikipedia.org/wiki/Red_fox
    },
    birth: "live",
    class: "mammalia",
  },

  geckoTokay: {
    name: "Tokay Gecko",
    scientificName: "Gekko gecko",
    iucn: { id: 195309, assessment: 2378260, status: "LC" },
    native: "Asia (rainforests)",
    // source: "https://en.wikipedia.org/wiki/Tokay_gecko"
    lifespan: {
      wild: "Unknown",
      captivity: 10,
      // source: https://nationalzoo.si.edu/animals/tokay-gecko
    },
    birth: "egg",
    class: "reptilia",
  },

  isopodRubberDucky: {
    name: "Rubber Ducky Isopods",
    scientificName: "Cubaris sp.",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Asia",
    // source: "https://en.wikipedia.org/wiki/Cubaris"
    lifespan: {
      captivity: { min: 2, max: 3 },
      wild: "Unknown",
      // source: https://bantam.earth/cubaris-rubber-ducky-isopods/
    },
    birth: "egg",
    class: "malacostraca",
  },

  isopodSpanishOrange: {
    name: "Spanish Orange Isopods",
    scientificName: "Porcellio scaber",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Europe",
    // source: "https://en.wikipedia.org/wiki/Porcellio_scaber"
    lifespan: {
      wild: 2,
      captivity: "Unknown",
      // source: https://en.wikipedia.org/wiki/Porcellio_scaber
    },
    birth: "egg",
    class: "malacostraca",
  },
  isopodZebra: {
    name: "Zebra Isopods",
    scientificName: "Armadillidium maculatum",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Southern France",
    // source: "https://en.wikipedia.org/wiki/Armadillidium_maculatum"
    lifespan: {
      captivity: { min: 1, max: 3 },
      wild: "Unknown",
      // source: https://bantam.earth/zebra-isopods-armadillidium-maculatum/
    },
    birth: "egg",
    class: "malacostraca",
  },

  macawBlueAndGold: {
    name: "Blue and Gold Macaw",
    scientificName: "Ara ararauna",
    iucn: { id: 22685539, assessment: 131917270, status: "LC/decreasing" },
    native: "South America (tropical rainforests)",
    // source: "https://en.wikipedia.org/wiki/Blue-and-yellow_macaw"
    lifespan: {
      wild: 50,
      captivity: 70,
      // source: https://animaldiversity.org/accounts/Ara_ararauna/#lifespan_longevity
    },
    birth: "egg",
    class: "aves",
  },
  macawCatalina: {
    name: "Catalina Macaw",
    scientificName: "Ara ararauna x Ara macao",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Usually bred in captivity",
    // source: "https://en.wikipedia.org/wiki/Catalina_macaw"
    lifespan: {
      captivity: 70,
      wild: { min: 40, max: 50 },
      // source: https://animaldiversity.org/accounts/Ara_macao/#lifespan_longevity
    },
    birth: "egg",
    class: "aves",
  },

  marmosetBlackTufted: {
    name: "Black Tufted Marmoset",
    scientificName: "Callithrix penicillata",
    iucn: { id: 41519, assessment: 191705321, status: "LC/decreasing" },
    native: "Brazil (Neo-tropical gallery forests)",
    // source: "https://en.wikipedia.org/wiki/Black-tufted_marmoset"
    lifespan: {
      wild: 7,
      captivity: "Unknown",
      // source: https://animalia.bio/black-tufted-marmoset
    },
    birth: "live",
    class: "mammalia",
  },
  marmosetCommon: {
    name: "Common Marmoset",
    scientificName: "Callithrix jacchus",
    iucn: { id: 41518, assessment: 191705043, status: "LC/decreasing" },
    native: "Brazil",
    // source: "https://en.wikipedia.org/wiki/Common_marmoset"
    lifespan: {
      wild: { min: 5, max: 7 },
      captivity: "Unknown",
      // source: https://pmc.ncbi.nlm.nih.gov/articles/PMC3775658/
    },
    birth: "live",
    class: "mammalia",
  },

  millipedeSmokeyGhost: {
    name: "Smokey Ghost Millipede",
    scientificName: "Narceus gordanus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Eastern United States",
    // source: "https://en.wikipedia.org/wiki/Narceus_gordanus"
    lifespan: {
      captivity: 11,
      wild: "Unknown",
      // source: https://www.whatsthatbug.com/how-to-care-for-a-millipede/
    },
    birth: "egg",
    class: "diplopoda",
  },

  monitorBlackThroated: {
    name: "Black-throated Monitor",
    scientificName: "Varanus albigularis microstictus",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "East Africa (savannas, forests)",
    // source: "https://en.wikipedia.org/wiki/Black-throated_monitor"
    lifespan: {
      captivity: "Unknown",
      wild: "Unknown",
    },
    birth: "egg",
    class: "reptilia",
  },

  pythonBall: {
    name: "Ball Python",
    scientificName: "Python regius",
    iucn: { id: 177562, assessment: 220378972, status: "NT/decreasing" },
    native:
      "West Sub Saharan Africa (grasslands, savannas, sparsely wooded areas)",
    // source: "https://en.wikipedia.org/wiki/Ball_python"
    lifespan: {
      captivity: { min: 15, max: 30 },
      wild: "Unknown",
      // source: https://en.wikipedia.org/wiki/Ball_python
    },
    birth: "egg",
    class: "reptilia",
  },

  pythonCoastalCarpet: {
    name: "Coastal Carpet Python",
    scientificName: "Morelia spilota mcdowelli",
    iucn: { id: 62232, assessment: 21649539, status: "LC/decreasing" },
    native: "Australia (suburban area, rainforests, forests, etc.)",
    // source: "https://en.wikipedia.org/wiki/Carpet_python"
    lifespan: {
      captivity: 30,
      wild: "Unknown",
      // source: https://en.wikipedia.org/wiki/Morelia_spilota
    },
    birth: "egg",
    class: "reptilia",
  },

  ratDomestic: {
    name: "Domestic Rat",
    scientificName: "Rattus norvegicus f. domestica",
    iucn: { id: 19353, assessment: 286459858, status: "LC" },
    native: "Worldwide (Domesticated)",
    // source: "https://en.wikipedia.org/wiki/Fancy_rat"
    lifespan: {
      captivity: { min: 2, max: 3 },
      wild: "Not Applicable",
      // source: https://en.wikipedia.org/wiki/Fancy_rat
    },
    birth: "live",
    class: "mammalia",
  },

  scorpionEmperor: {
    name: "Emperor Scorpion",
    scientificName: "Pandinus imperator",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Africa (rainforests, savannas)",
    // source: "https://en.wikipedia.org/wiki/Pandinus_imperator"
    lifespan: {
      wild: { min: 6, max: 8 },
      captivity: "Unknown",
      // source: https://en.wikipedia.org/wiki/Emperor_scorpion
    },
    birth: "live",
    class: "arachnida",
  },

  serval: {
    name: "Serval",
    scientificName: "Leptailurus serval",
    iucn: { id: 11638, assessment: 156536762, status: "LC" },
    native: "Africa (savannas, grasslands, wetlands)",
    // source: "https://en.wikipedia.org/wiki/Serval"
    lifespan: {
      captivity: 20,
      wild: 10,
      // source: https://en.wikipedia.org/wiki/Serval
    },
    birth: "live",
    class: "mammalia",
  },

  skinkBlueTongued: {
    name: "Blue-tongued Skink",
    scientificName: "Tiliqua scincoides intermedia",
    iucn: { id: 109481538, assessment: 109481555, status: "LC" },
    native: "Australia",
    // source: "https://en.wikipedia.org/wiki/Blue-tongued_skink"
    lifespan: {
      captivity: 20,
      wild: "Unknown",
      // source: https://en.wikipedia.org/wiki/Blue-tongued_skink
    },
    birth: "live",
    class: "reptilia",
  },

  tortoiseSulcata: {
    name: "Sulcata Tortoise",
    scientificName: "Centrochelys sulcata",
    iucn: { id: 163423, assessment: 1006958, status: "EN/decreasing" },
    native: "Sahara Desert and the Sahel (shrubland, grassland)",
    // source: "https://en.wikipedia.org/wiki/African_spurred_tortoise"
    lifespan: {
      wild: 75,
      captivity: 100,
      // source: https://en.wikipedia.org/wiki/African_spurred_tortoise
    },
    birth: "egg",
    class: "reptilia",
  },

  turtleFlyRiver: {
    name: "Fly River Turtle",
    scientificName: "Carettochelys insculpta",
    iucn: { id: 3898, assessment: 2884984, status: "EN/decreasing" },
    native:
      "Northern Australia and Southern New Guinea (rivers, freshwater wetlands)",
    // source: "https://en.wikipedia.org/wiki/Pig-nosed_turtle"
    lifespan: {
      wild: "Unknown",
      captivity: 30,
      // source: https://nationalzoo.si.edu/animals/fly-river-turtle
    },
    birth: "egg",
    class: "reptilia",
  },

  vinegaroon: {
    name: "Vinegaroon",
    scientificName: "Mastigoproctus tohono",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Tropical and subtropical areas, excluding Europe and Australia",
    // source: "https://en.wikipedia.org/wiki/Vinegaroon"
    lifespan: {
      wild: 8,
      captivity: "Unknown",
      // source: https://en.wikipedia.org/wiki/Uropygi
    },
    birth: "live",
    class: "arachnida",
  },

  wolfHybrid: {
    name: "Wolf Hybrid",
    scientificName: "Canis lupus x Canis familiaris",
    iucn: { id: 3746, assessment: 226161232, status: "LC" },
    native:
      "Eurasia and North America (forests, inland wetlands, shrublands, grasslands (including Arctic tundra), pastures, deserts, and rocky peaks on mountains)",
    // source: "https://en.wikipedia.org/wiki/Wolf"
    lifespan: {
      wild: "Not Applicable",
      captivity: { min: 12, max: 14 },
      // source: https://wolf.org/wolf-info/basic-wolf-info/wolves-and-humans/wolf-dog-hybrids/
    },
    birth: "live",
    class: "mammalia",
  },

  tarantulaMexicanRedRump: {
    name: "Mexican Red Rump Tarantula",
    scientificName: "Tliltocatl vagans",
    iucn: { id: 66082199, assessment: 148729363, status: "LC/decreasing" },
    native: "Yucatán Peninsula (dry scrublands, forest edges)",
    // source: "https://en.wikipedia.org/wiki/Tliltocatl_vagans"
    lifespan: {
      captivity: { min: 5, max: 25 },
      wild: "Unknown",
      // source: https://www.thetarantulacollective.com/caresheets/tliltocatl-vagans
    },
    birth: "egg",
    class: "arachnida",
  },
  tarantulaHonduranCurlyHair: {
    name: "Honduran Curly-Hair Tarantula",
    scientificName: "Tliltocatl albopilosus",
    iucn: { id: 66081213, assessment: 148680192, status: "LC/decreasing" },
    native: "Central America (rainforests)",
    // source: "https://en.wikipedia.org/wiki/Tliltocatl_albopilosus"
    lifespan: {
      captivity: { min: 5, max: 25 },
      wild: "Unknown",
      // source: https://www.thetarantulacollective.com/caresheets/tliltocatl-albopilosus
    },
    birth: "egg",
    class: "arachnida",
  },

  plantVeitchPitcher: {
    name: "Veitch's Pitcher-Plant",
    scientificName: "Nepenthes veitchii",
    iucn: { id: 39709, assessment: 143965852, status: "LC" },
    native: "Borneo (lowland rain forests)",
    // source: "https://en.wikipedia.org/wiki/Nepenthes_veitchii"
    lifespan: {
      wild: "Unknown",
      captivity: "Unknown",
    },
    birth: "seed",
    class: "plantae",
  },
  plantForkLeavedSundew: {
    name: "Fork-Leaved Sundew",
    scientificName: "Drosera binata var. dichotoma",
    iucn: { id: 66437287, assessment: 143975087, status: "LC" },
    native: "Australia, New Zealand, and Tasmania",
    // source: "https://en.wikipedia.org/wiki/Drosera_binata"
    lifespan: {
      wild: "Unknown",
      captivity: "Unknown",
    },
    birth: "seed",
    class: "plantae",
  },
  plantMexicanButterwort: {
    name: "Mexican Butterwort",
    scientificName: "Pinguicula 'John Rizzi'",
    iucn: { id: null, assessment: null, status: "NE" },
    native: "Mexico",
    // source: "https://en.wikipedia.org/wiki/Pinguicula_moranensis"
    lifespan: {
      wild: "Unknown",
      captivity: "Unknown",
    },
    birth: "seed",
    class: "plantae",
  },
  plantCorpseFlower: {
    name: "Corpse Flower",
    scientificName: "Amorphophallus titanum",
    iucn: { id: 118042834, assessment: 118043213, status: "EN/decreasing" },
    native: "Sumatra, Indonesia",
    // source: "https://en.wikipedia.org/wiki/Amorphophallus_titanum"
    lifespan: {
      wild: "Unknown",
      captivity: "Unknown",
    },
    birth: "seed",
    class: "plantae",
  },
  plantVenusFlytrap: {
    name: "Venus Flytrap",
    scientificName: "Dionaea muscipula",
    iucn: { id: 39636, assessment: 10253384, status: "VU" },
    native: "North and South Carolina (subtropical wetlands)",
    // source: "https://en.wikipedia.org/wiki/Venus_flytrap"
    lifespan: {
      wild: "Unknown",
      captivity: "Unknown",
    },
    birth: "seed",
    class: "plantae",
  },
  plantFlaskPitcher: {
    name: "Flask-Shaped Pitcher-Plant",
    scientificName: "Nepenthes ampullaria",
    iucn: { id: 39640, assessment: 143958546, status: "LC" },
    native: "Borneo (lowland rain forests)",
    // source: "https://en.wikipedia.org/wiki/Nepenthes_ampullaria"
    lifespan: {
      wild: "Unknown",
      captivity: "Unknown",
    },
    birth: "seed",
    class: "plantae",
  },
} as const satisfies Record<string, Species>;

export type SpeciesKey = keyof typeof species;

export const isSpeciesKey = (str: string): str is SpeciesKey =>
  Object.keys(species).includes(str);

export const speciesKeySchema = z.custom<SpeciesKey>(
  (value) => typeof value === "string" && isSpeciesKey(value),
  `must be a valid species key (${Object.keys(species).join(", ")})`,
);

export const getSpecies = (key: SpeciesKey): Species => species[key];
