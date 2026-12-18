"""Mappings from workbook labels (lower case, squashed) to stable codes."""

from __future__ import annotations

from typing import Final

SPECIES: Final[dict[str, str]] = {
    "mänd": "pine",
    "männik": "pine",
    "kuusk": "spruce",
    "kuusik": "spruce",
    "kask": "birch",
    "kaasik": "birch",
    "haab": "aspen",
    "haavik": "aspen",
    "sanglepp": "black_alder",
    "sanglepik": "black_alder",
    "hall lepp": "grey_alder",
    "hall-lepik": "grey_alder",
    "teised": "other",
    "kokku": "total",
}

# Title of an age-class block in sheets 31-32 -> species code.
AGE_BLOCK_SPECIES: Final[dict[str, str]] = {
    "kokku": "total",
    "männikute": "pine",
    "kuusikute": "spruce",
    "kaasikute": "birch",
    "haavikute": "aspen",
    "sanglepikute": "black_alder",
    "halllepikute": "grey_alder",
    "teiste puuliikide": "other",
}

AGE_CLASSES: Final[dict[str, str]] = {
    "lage ala": "open_area",
    "selguseta ala": "unclassified_area",
    "…10": "0-10",
    "11…20": "11-20",
    "21…30": "21-30",
    "31…40": "31-40",
    "41…50": "41-50",
    "51…60": "51-60",
    "61…70": "61-70",
    "71…80": "71-80",
    "81…90": "81-90",
    "91…100": "91-100",
    "101…110": "101-110",
    "111…120": "111-120",
    "121…130": "121-130",
    "131…140": "131-140",
    "141…": "141+",
}

# Tables 13 and 15 also carry a "Kokku" row: all age classes together.
AGE_CLASSES_WITH_TOTAL: Final[dict[str, str]] = {**AGE_CLASSES, "kokku": "total"}

# The published workbook labels the 81-90 column "81…100". The columns either side
# are 71…80 and 91…100, so the label is a typo; the parser corrects it and says so.
AGE_CLASS_TYPOS: Final[dict[str, str]] = {"81…100": "81…90"}

LAND_CATEGORIES: Final[dict[str, str]] = {
    "metsamaa": "forest_land",
    "sealhulgas: metsaga": "forest_land_stocked",
    "metsata": "forest_land_unstocked",
    "põõsastik": "shrubland",
    "põllumajandusmaa": "agricultural_land",
    "sealhulgas: haritav maa": "arable_land",
    "looduslik rohumaa": "natural_grassland",
    "soo": "mire",
    "siseveed": "inland_water",
    "muud veekogud": "other_water",
    "asustusala": "settlement",
    "teed": "roads",
    "trassid": "utility_corridors",
    "karjäärid": "quarries",
    "muud maad": "other_land",
    "kokku": "total",
}

MGMT_CATEGORIES: Final[dict[str, str]] = {
    "mittemajandatavad metsad": "non_managed",
    "majandus piiranguga metsad": "restricted",
    "majandusmetsad": "commercial",
    "majandatavad metsad": "managed",
    "kokku": "all",
}

HARVEST_GROUPS: Final[dict[str, str]] = {
    "hooldusraie": "tending",
    "uuendusraie": "regeneration",
    "muud raied": "other",
    "raied kokku": "total",
}

HARVEST_TYPES: Final[dict[str, str]] = {
    "valgustusraie": "cleaning",
    "harvendusraie": "thinning",
    "sanitaarraie": "sanitary",
    "lageraie": "clear_cut",
    "aegjärkne raie": "shelterwood",
    "valikraie": "selective",
    "muud raied": "other",
    "kokku": "subtotal",
}

OWNER_HEADERS: Final[dict[str, str]] = {
    "riigimetskonnad": "rmk",
    "teisedvaldajad": "other",
}

COUNTIES: Final[dict[str, str]] = {
    "harju maakond": "harju",
    "hiiu maakond": "hiiu",
    "ida-viru maakond": "ida_viru",
    "jõgeva maakond": "jogeva",
    "järva maakond": "jarva",
    "lääne maakond": "laane",
    "lääne-viru maakond": "laane_viru",
    "põlva maakond": "polva",
    "pärnu maakond": "parnu",
    "rapla maakond": "rapla",
    "saare maakond": "saare",
    "tartu maakond": "tartu",
    "valga maakond": "valga",
    "viljandi maakond": "viljandi",
    "võru maakond": "voru",
    "kokku": "total",
}

NATURALNESS: Final[dict[str, str]] = {
    "primaarne": "primary",
    "sh. loodusmets": "natural_forest",
    "muudetud looduslik": "modified_natural",
    "pool-looduslik": "semi_natural",
    "istandused": "plantations",
    "kokku": "total",
}

SITE_CLASSES: Final[dict[str, str]] = {
    "1a": "1A",
    "1": "1",
    "2": "2",
    "3": "3",
    "4": "4",
    "5": "5",
    "5a-5b": "5A-5B",
    "kokku": "total",
}

DEV_CLASSES: Final[dict[str, str]] = {
    "lage ala": "open_area",
    "selguseta ala": "unclassified_area",
    "noorendik": "young_stand",
    "latimets": "pole_stand",
    "keskealine": "middle_aged",
    "valmiv mets": "maturing",
    "küps mets": "mature",
    "kokku": "total",
    "keskmine": "total",
}

# Sheet 19: tree species at finer resolution than the seven dominant-species groups.
TREE_SPECIES: Final[dict[str, str]] = {
    "mänd": "pine",
    "kuusk": "spruce",
    "lehis": "larch",
    "tamm": "oak",
    "saar": "ash",
    "vaher": "maple",
    "jalakas": "elm",
    "künnapuu": "wych_elm",
    "pärn": "lime",
    "kask": "birch",
    "haab": "aspen",
    "sanglepp": "black_alder",
    "hall lepp": "grey_alder",
    "remmelgas": "goat_willow",
    "toomingas": "bird_cherry",
    "pihlakas": "rowan",
    "pappel": "poplar",
    "õunapuu": "apple",
    "teised lehtpuud": "other_broadleaves",
}

# Sheet 18 group headings (forest type groups, "metsatüübi rühmad").
FOREST_TYPE_GROUPS: Final[dict[str, str]] = {
    "loometsad": "alvar",
    "nõmme-metsad": "heath",
    "palumetsad": "dry_boreal",
    "laane-metsad": "boreonemoral",
    "salumetsad": "nemoral",
    "sooviku-metsad": "fen_edge",
    "rabastuvad metsad": "paludifying",
    "kõdusoo-metsad": "drained_mire",
    "soometsad": "mire",
    "puistangud": "spoil_heaps",
}

DEADWOOD_TYPES: Final[dict[str, str]] = {
    "dry_standing": "dry_standing",
    "downed": "downed",
    "total": "total",
}

OWNERS_BY_HEADER: Final[dict[str, str]] = {
    "riigimetskonnad": "rmk",
    "teisedvaldajad": "other",
}
